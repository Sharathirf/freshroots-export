'use client';

import { track } from '@/lib/analytics';

export default function CoconutWhatsApp({ intent = 'buy' }: { intent?: 'buy' | 'sell' }) {
  const message = encodeURIComponent(intent === 'sell' ? 'Hello FreshRoots, I have mature coconuts to sell. Please contact me about quantity, price and pickup.' : 'Hello FreshRoots, I would like a wholesale quote for mature coconuts. Please contact me about quantity, price and delivery.');
  return (
    <a href={`https://wa.me/919008462568?text=${message}`} target="_blank" rel="noopener noreferrer"
      onClick={() => track('whatsapp_quote_clicked', { source: 'mature_coconut_landing', product: 'COC-SEMI-25P-15K', intent })}
      className="rounded-xl border border-emerald-300 px-6 py-3 font-bold text-white hover:bg-emerald-800">
      {intent === 'sell' ? 'Sell via WhatsApp' : 'Buy via WhatsApp'}
    </a>
  );
}
