'use client';

import { useEffect, useState } from 'react';

type Row = { intent: 'buy' | 'sell'; source: string; total: string };
type Click = { intent: 'buy' | 'sell'; total: string };
type Dashboard = { quotations: Row[]; clicks: Click[]; clicksAvailable: boolean };

export default function CampaignDashboard() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/admin/campaign-dashboard', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Could not load campaign data.');
        return response.json();
      })
      .then(setData)
      .catch((err) => { if (err.name !== 'AbortError') setError('Could not load campaign data. Please try again.'); });
    return () => controller.abort();
  }, []);

  const total = (intent: 'buy' | 'sell') => data?.quotations.filter((row) => row.intent === intent).reduce((sum, row) => sum + Number(row.total), 0) ?? 0;
  const clickCount = (intent: 'buy' | 'sell') => data?.clicks.find((row) => row.intent === intent)?.total ?? '0';

  return (
    <section className="space-y-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-xl font-bold text-stone-900">Coconut campaign dashboard</h2>
        <p className="mt-1 text-sm text-stone-600">Website activity from the last 30 days, using FreshRoots data.</p>
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {!data && !error && <p className="text-sm text-stone-600">Loading campaign data…</p>}
      {data && <>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Buyer quotation requests', total('buy')],
            ['Supplier offers', total('sell')],
            ['Buy via WhatsApp clicks', data.clicksAvailable ? clickCount('buy') : 'Unavailable'],
            ['Sell via WhatsApp clicks', data.clicksAvailable ? clickCount('sell') : 'Unavailable'],
          ].map(([label, value]) => <div key={label} className="rounded-2xl bg-stone-50 p-4"><p className="text-sm text-stone-600">{label}</p><p className="mt-2 text-2xl font-bold text-stone-900">{value}</p></div>)}
        </div>
        <p className="text-sm text-stone-600">Quotation counts include coconut enquiries from all website forms, including test entries. WhatsApp counts are landing-page button clicks, not confirmed messages or leads.</p>
        <div>
          <h3 className="font-bold text-stone-900">Quotation source</h3>
          <p className="mt-1 text-sm text-stone-600">Based on the source tag in the submitted form. Untagged enquiries appear as unattributed.</p>
          {data.quotations.length === 0 ? <p className="mt-3 text-sm text-stone-600">No coconut quotations in this period.</p> :
            <div className="mt-3 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-stone-200"><th className="py-2 pr-4">Type</th><th className="py-2 pr-4">Source</th><th className="py-2">Requests</th></tr></thead><tbody>{data.quotations.map((row) => <tr key={`${row.intent}:${row.source}`} className="border-b border-stone-100"><td className="py-2 pr-4">{row.intent === 'sell' ? 'Supplier' : 'Buyer'}</td><td className="py-2 pr-4">{row.source}</td><td className="py-2">{row.total}</td></tr>)}</tbody></table></div>}
        </div>
      </>}
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-stone-700">
        <p>Ad spend, delivery and campaign status are not connected here. Check them directly in the ad platforms.</p>
        <div className="mt-3 flex flex-wrap gap-3 font-semibold text-emerald-800">
          <a className="underline" href="https://ads.google.com/aw/campaigns?campaignId=24682031224&amp;ocid=8639723906" target="_blank" rel="noopener noreferrer">Open Google Ads</a>
          <a className="underline" href="https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=1395205630786001&amp;campaign_ids=120256158842710667" target="_blank" rel="noopener noreferrer">Open Meta Ads Manager</a>
        </div>
      </div>
    </section>
  );
}
