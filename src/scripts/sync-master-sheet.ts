import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { NextRequest } from 'next/server';

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' && text[i + 1] === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

async function main() {
  loadEnvLocal();

  const { query, default: pool } = await import('../lib/db');
  const { upsertCustomerRecord } = await import('../lib/customer-sync');
  const { GET } = await import('../app/api/admin/master-sheet/route');
  const { getMasterSheetExportKey, getMasterSpreadsheetId } = await import('../lib/google-sheets-sync');

  // 1. Ensure all users & RFQs are synced into `customers`
  const users = await query<any>('SELECT * FROM users ORDER BY created_at ASC');
  for (const u of users) {
    await upsertCustomerRecord({
      userId: u.id,
      name: u.full_name,
      phone: u.phone,
      email: u.email,
      address: u.address,
      city: u.city,
      state: u.state,
      pincode: u.pincode,
      acquisitionSource: 'website',
    });
  }

  const rfqs = await query<any>('SELECT * FROM wholesale_quotations ORDER BY created_at ASC');
  for (const r of rfqs) {
    await upsertCustomerRecord({
      name: r.contact_person,
      phone: r.contact_phone,
      email: r.contact_email,
      companyName: r.company_name,
      address: r.delivery_address,
      city: r.destination_city,
      pincode: r.destination_pincode,
      customerType: 'wholesale',
      acquisitionSource: 'website',
    });
  }

  // 2. Pull all 6 live CSV datasets from /api/admin/master-sheet
  const key = getMasterSheetExportKey();
  const spreadsheetId = await getMasterSpreadsheetId();
  const tabs = [
    { dataset: 'customers', tab: 'Customers', range: 'Customers!A1' },
    { dataset: 'users', tab: 'Users', range: 'Users!A1' },
    { dataset: 'orders', tab: 'Orders', range: 'Orders!A1' },
    { dataset: 'rfqs', tab: 'B2B RFQs', range: "'B2B RFQs'!A1" },
    { dataset: 'products', tab: 'Products', range: 'Products!A1' },
    { dataset: 'mandi', tab: 'Mandi Rates', range: "'Mandi Rates'!A1" },
  ];

  const batch: Array<{ op: 'clear' | 'write'; range: string; data?: string[][] }> = [];
  const counts: Record<string, number> = {};

  for (const item of tabs) {
    const res = await GET(
      new NextRequest(`http://localhost:3000/api/admin/master-sheet?dataset=${item.dataset}&format=csv&key=${key}`)
    );
    const csv = await res.text();
    const data = parseCsv(csv);
    counts[item.tab] = Math.max(0, data.length - 1);
    batch.push({ op: 'clear', range: item.range.replace('!A1', '!A1:Z1000') });
    batch.push({ op: 'write', range: item.range, data });
  }

  const tmpFile = path.join(os.tmpdir(), `freshroots-sheet-sync-${Date.now()}.json`);
  fs.writeFileSync(tmpFile, JSON.stringify(batch, null, 2));

  try {
    // Must invoke bare `gsheets` so Antigravity's plugin auth wrapper applies when connected.
    const out = execFileSync('gsheets', ['mutate', 'batch', spreadsheetId, '-f', tmpFile], { encoding: 'utf8' });
    console.log(out.trim());
    console.log('Synced Master Sheet counts:', JSON.stringify(counts));
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
    await pool.end();
  }
}

main().catch((err) => {
  console.error('Master Sheet sync failed:', err);
  process.exit(1);
});
