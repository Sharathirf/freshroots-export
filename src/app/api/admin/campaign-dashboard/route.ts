import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  try {
    // Quotations are the source of truth for successful form submissions. The
    // campaign tag is optional and is supplied by the visitor's landing URL.
    const quotations = await query<{ intent: string; source: string; total: string }>(`
      SELECT CASE WHEN product_title ILIKE 'SUPPLIER OFFER:%' THEN 'sell' ELSE 'buy' END AS intent,
             COALESCE(NULLIF(substring(notes from '\\[Campaign: [^]]*utm_source=([A-Za-z0-9_-]+)'), ''), 'unattributed') AS source,
             COUNT(*)::text AS total
      FROM wholesale_quotations
      WHERE created_at >= NOW() - INTERVAL '30 days'
        AND product_title ILIKE '%coconut%'
      GROUP BY 1, 2
      ORDER BY 1, 2
    `);

    // New installations may not have received an analytics event yet.
    const [table] = await query<{ present: boolean }>(`SELECT to_regclass('public.site_events') IS NOT NULL AS present`);
    const clicks = table.present ? await query<{ intent: string; total: string }>(`
      SELECT properties->>'intent' AS intent, COUNT(*)::text AS total
      FROM site_events
      WHERE created_at >= NOW() - INTERVAL '30 days'
        AND event_name = 'whatsapp_quote_clicked'
        AND properties->>'source' = 'mature_coconut_landing'
        AND properties->>'intent' IN ('buy', 'sell')
      GROUP BY 1
    `) : [];

    return NextResponse.json({ success: true, quotations, clicks, clicksAvailable: table.present }, {
      headers: { 'Cache-Control': 'private, no-store' },
    });
  } catch (error) {
    console.error('Campaign dashboard error:', error);
    return NextResponse.json({ success: false, error: 'Could not load campaign data.' }, { status: 500 });
  }
}
