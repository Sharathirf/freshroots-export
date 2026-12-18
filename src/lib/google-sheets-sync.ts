import { createHmac } from 'node:crypto';
import { loadIntegrationSettings } from './integration-settings';

export type MasterSheetTab = 'Users' | 'Customers' | 'Orders' | 'B2B RFQs';

export function getMasterSheetExportKey(): string {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || 'freshroots-master-export-key';
  return createHmac('sha256', secret).update('google-master-sheet-sync').digest('hex').substring(0, 16);
}

export async function getGoogleSheetsWebhookUrl(): Promise<string> {
  const settings = await loadIntegrationSettings();
  return (settings.get('GOOGLE_SHEETS_WEBHOOK_URL') || process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim();
}

/**
 * Pushes a live row update to the configured Google Apps Script Web App webhook.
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
    if (!webhookUrl) {
      return { pushed: false, reason: 'webhook_not_configured' };
    }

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

    if (!res.ok) {
      console.warn(`[GoogleSheetsSync] Webhook returned ${res.status} for tab ${tab}`);
      return { pushed: false, reason: `http_${res.status}` };
    }

    return { pushed: true };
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
