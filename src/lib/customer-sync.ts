import type { PoolClient } from 'pg';
import pool, { query } from './db';
import { normalizePhoneNumber } from './crm-constants';

export interface CustomerSyncInput {
  userId?: string | null;
  unverifiedContact?: boolean;
  name?: string | null;
  phone?: string | null;
  email?: string | null;
  companyName?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  customerType?: 'retail' | 'wholesale' | 'export' | 'business';
  acquisitionSource?: string;
}

export interface SyncedCustomerRecord {
  id: string;
  customer_code: string;
  customer_type: string;
  name: string;
  company_name: string | null;
  phone: string;
  email: string | null;
  shipping_address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  created_at: string;
}

function cleanStr(val?: string | null): string | null {
  if (!val) return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Upserts a normalized customer profile into the centralized `customers` CRM table.
 * Requires a valid 10-digit Indian phone number because `customers.phone` is NOT NULL.
 */
export async function upsertCustomerRecord(
  input: CustomerSyncInput,
  client?: PoolClient
): Promise<{ customerId: string; created: boolean; customer: SyncedCustomerRecord } | null> {
  const cleanPhone = normalizePhoneNumber(input.phone);
  if (!cleanPhone || cleanPhone.length !== 10) {
    return null;
  }

  const runQuery = async <T = any>(sql: string, params: any[]): Promise<T[]> => {
    if (client) {
      const res = await client.query(sql, params);
      return res.rows;
    }
    return query<T>(sql, params);
  };

  const incomingName = cleanStr(input.name);
  const safeName = incomingName && incomingName !== 'Customer' ? incomingName : null;
  const cleanEmail = cleanStr(input.email)?.toLowerCase() || null;
  const cleanCompany = cleanStr(input.companyName);
  const cleanAddress = cleanStr(input.address);
  const cleanCity = cleanStr(input.city);
  const cleanState = cleanStr(input.state);
  const cleanPincode = cleanStr(input.pincode);
  const incomingType = input.customerType || 'retail';
  const source = cleanStr(input.acquisitionSource) || 'website';

  // Link to `users.id` when available
  let linkedUserId = cleanStr(input.userId);
  if (!linkedUserId && !input.unverifiedContact) {
    const userRows = await runQuery<{ id: string }>(
      `SELECT id FROM users WHERE phone = $1 LIMIT 1`,
      [cleanPhone]
    );
    if (userRows.length > 0) {
      linkedUserId = userRows[0].id;
    }
  }

  const existing = await runQuery<{ id: string; customer_type: string; name: string }>(
    `SELECT id, customer_type, name FROM customers WHERE phone = $1 AND merged_into IS NULL LIMIT 1`,
    [cleanPhone]
  );

  // A phone number entered without authentication must not modify an existing profile.
  if (existing.length > 0 && input.unverifiedContact) return null;

  if (existing.length > 0) {
    const current = existing[0];
    const nextType =
      current.customer_type === 'retail' && (incomingType === 'wholesale' || incomingType === 'export')
        ? incomingType
        : current.customer_type;

    const updated = await runQuery<SyncedCustomerRecord>(
      `UPDATE customers
       SET name = CASE
             WHEN $1::text IS NOT NULL AND ($1::text != 'Customer' OR name IS NULL OR name = 'Customer')
             THEN $1::text
             ELSE name
           END,
           company_name = COALESCE($2, company_name),
           email = COALESCE($3, email),
           shipping_address = COALESCE($4, shipping_address),
           city = COALESCE($5, city),
           state = COALESCE($6, state),
           pincode = COALESCE($7, pincode),
           customer_type = $8,
           user_id = COALESCE($9, user_id),
           updated_at = NOW()
       WHERE id = $10
       RETURNING id, customer_code, customer_type, name, company_name, phone, email,
                 shipping_address, city, state, pincode, created_at`,
      [
        safeName,
        cleanCompany,
        cleanEmail,
        cleanAddress,
        cleanCity,
        cleanState,
        cleanPincode,
        nextType,
        linkedUserId,
        current.id,
      ]
    );

    return { customerId: updated[0].id, created: false, customer: updated[0] };
  }

  const custCode = `CUST-${Math.floor(100000 + Math.random() * 900000)}`;
  const inserted = await runQuery<SyncedCustomerRecord>(
    `INSERT INTO customers (
       customer_code, customer_type, name, company_name, phone, email,
       shipping_address, city, state, pincode, acquisition_source, user_id
     ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     RETURNING id, customer_code, customer_type, name, company_name, phone, email,
               shipping_address, city, state, pincode, created_at`,
    [
      custCode,
      incomingType,
      safeName || incomingName || 'Customer',
      cleanCompany,
      cleanPhone,
      cleanEmail,
      cleanAddress,
      cleanCity,
      cleanState,
      cleanPincode,
      source,
      linkedUserId,
    ]
  );

  return { customerId: inserted[0].id, created: true, customer: inserted[0] };
}

/**
 * Ensures the `pool` reference stays available for callers needing transactions.
 */
export { pool };
