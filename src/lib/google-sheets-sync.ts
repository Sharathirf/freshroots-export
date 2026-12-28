import { createHmac, createSign } from 'node:crypto';
import { loadIntegrationSettings } from './integration-settings';
import { parseServiceAccountJson } from './push';

export type MasterSheetTab = 'Users' | 'Customers' | 'Orders' | 'B2B RFQs' | 'Products' | 'Mandi Rates';

const DEFAULT_MASTER_SHEET_ID = '1vNnrqgjQXaYyLAdx6C35wUZAV5oDfFnf4CJiIAe2FaU';

export function getMasterSheetExportKey(): string {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || 'freshroots-master-export-key';
  return createHmac('sha256', secret).update('google-master-sheet-sync').digest('hex').substring(0, 16);
}

export async function getGoogleSheetsWebhookUrl(): Promise<string> {
  const settings = await loadIntegrationSettings();
  return (settings.get('GOOGLE_SHEETS_WEBHOOK_URL') || process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim();
}

export async function getMasterSpreadsheetId(): Promise<string> {
  const settings = await loadIntegrationSettings();
  const url =
    settings.get('GOOGLE_MASTER_SHEET_URL') ||
    process.env.GOOGLE_MASTER_SHEET_URL ||
    `https://docs.google.com/spreadsheets/d/${DEFAULT_MASTER_SHEET_ID}/edit`;
  const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match?.[1] || DEFAULT_MASTER_SHEET_ID;
}

async function getSheetsAccessToken(): Promise<string | null> {
  const settings = await loadIntegrationSettings();
  const rawJson =
    settings.get('GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON') ||
    process.env.GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON ||
    settings.get('FIREBASE_SERVICE_ACCOUNT_JSON') ||
    process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

  if (!rawJson) return null;

  try {
    const sa = parseServiceAccountJson(rawJson);
    const clientEmail = typeof sa.client_email === 'string' ? sa.client_email : '';
    const privateKey = typeof sa.private_key === 'string' ? sa.private_key.replace(/\\n/g, '\n') : '';
    if (!clientEmail || !privateKey) return null;
    const now = Math.floor(Date.now() / 1000);
    const b64 = (obj: unknown) => Buffer.from(JSON.stringify(obj)).toString('base64url');
    const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
      iss: clientEmail,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })}`;
    const signature = createSign('RSA-SHA256').update(unsigned).sign(privateKey, 'base64url');
    const res = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: `${unsigned}.${signature}`,
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.access_token === 'string' ? data.access_token : null;
  } catch {
    return null;
  }
}

async function pushRowViaSheetsApi(
  tab: MasterSheetTab,
  keyColumn: string,
  keyValue: string,
  row: Record<string, string | number | boolean | null | undefined>
): Promise<{ pushed: boolean; reason?: string }> {
  const token = await getSheetsAccessToken();
  if (!token) return { pushed: false, reason: 'no_service_account_token' };

  const spreadsheetId = await getMasterSpreadsheetId();
  const quotedTab = `'${tab.replace(/'/g, "''")}'`;
  const baseApi = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values`;
  const headers = Object.keys(row);
  if (headers.length === 0) return { pushed: false, reason: 'empty_row' };

  const readRes = await fetch(`${baseApi}/${encodeURIComponent(`${quotedTab}!A1:Z1000`)}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(4500),
  });
  if (!readRes.ok) {
    return { pushed: false, reason: `sheets_api_http_${readRes.status}` };
  }

  const readJson = await readRes.json();
  const values: string[][] = Array.isArray(readJson.values) ? readJson.values : [];
  let existingHeaders = values[0] || [];
  if (existingHeaders.length === 0) {
    existingHeaders = headers;
    await fetch(`${baseApi}/${encodeURIComponent(`${quotedTab}!A1`)}?valueInputOption=USER_ENTERED`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ values: [existingHeaders] }),
      signal: AbortSignal.timeout(4500),
    });
  }

  const rowValues = existingHeaders.map((col) => {
    const val = row[col];
    return val === undefined || val === null ? '' : String(val);
  });

  const keyIdx = keyColumn ? existingHeaders.indexOf(keyColumn) : -1;
  let matchRowNumber = -1;
  if (keyIdx !== -1 && keyValue) {
    for (let i = 1; i < values.length; i++) {
      if (String(values[i]?.[keyIdx] ?? '').trim() === keyValue.trim()) {
        matchRowNumber = i + 1;
        break;
      }
    }
  }

  if (matchRowNumber > 1) {
    const updateRes = await fetch(
      `${baseApi}/${encodeURIComponent(`${quotedTab}!A${matchRowNumber}`)}?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ values: [rowValues] }),
        signal: AbortSignal.timeout(4500),
      }
    );
    return updateRes.ok ? { pushed: true } : { pushed: false, reason: `sheets_api_put_${updateRes.status}` };
  }

  const appendRes = await fetch(
    `${baseApi}/${encodeURIComponent(`${quotedTab}!A1`)}:append?valueInputOption=USER_ENTERED`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ values: [rowValues] }),
      signal: AbortSignal.timeout(4500),
    }
  );
  return appendRes.ok ? { pushed: true } : { pushed: false, reason: `sheets_api_append_${appendRes.status}` };
}

/**
 * Pushes a live row update to Google Sheets via Apps Script webhook or Google Sheets API v4 (Service Account).
 * Never throws so primary user flows (auth, profile, checkout, RFQ) cannot fail if Google Sheets is slow or unconfigured.
 */
export async function pushMasterSheetRow(
  tab: MasterSheetTab,
  keyColumn: string,
  keyValue: string,
  row: Record<string, string | number | boolean | null | undefined>
): Promise<{ pushed: boolean; reason?: string }> {
  try {
    const webhookUrl = await getGoogleSheetsWebhookUrl();
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'upsert',
          tab,
          keyColumn,
          keyValue,
          key: getMasterSheetExportKey(),
          row,
          timestamp: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(4500),
      });

      if (res.ok) {
        return { pushed: true };
      }
      console.warn(`[GoogleSheetsSync] Webhook returned ${res.status} for tab ${tab}`);
    }

    return await pushRowViaSheetsApi(tab, keyColumn, keyValue, row);
  } catch (err: any) {
    console.warn(`[GoogleSheetsSync] Non-blocking sync warning for tab ${tab}:`, err?.message || err);
    return { pushed: false, reason: err?.message || 'network_error' };
  }
}

export function formatUserSheetRow(u: {
  id?: string;
  full_name?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  auth_provider?: string | null;
  email_verified?: boolean | null;
  role?: string | null;
  created_at?: string | Date | null;
  updated_at?: string | Date | null;
}) {
  return {
    'User ID': u.id || '',
    'Full Name': u.full_name || '',
    'Phone': u.phone || '',
    'Email': u.email || '',
    'Address': u.address || '',
    'City': u.city || '',
    'State': u.state || '',
    'PIN Code': u.pincode || '',
    'Auth Provider': u.auth_provider || 'phone',
    'Email Verified': u.email_verified ? 'Yes' : 'No',
    'Role': u.role || 'retail_customer',
    'Signed Up At': u.created_at ? new Date(u.created_at).toISOString() : new Date().toISOString(),
    'Last Active At': u.updated_at ? new Date(u.updated_at).toISOString() : new Date().toISOString(),
  };
}

export function formatCustomerSheetRow(c: {
  customer_code: string;
  name: string;
  company_name?: string | null;
  phone: string;
  email?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  customer_type?: string | null;
  created_at?: string | Date | null;
}) {
  return {
    'Customer Code': c.customer_code,
    'Name': c.name,
    'Company': c.company_name || '',
    'Phone': c.phone,
    'Email': c.email || '',
    'City': c.city || '',
    'State': c.state || '',
    'PIN Code': c.pincode || '',
    'Segment': c.customer_type || 'retail',
    'Member Since': c.created_at ? new Date(c.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
  };
}
