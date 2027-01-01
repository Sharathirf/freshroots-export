import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getAllCatalogProducts } from '@/lib/catalog';
import { getSiteUrl } from '@/lib/seo';
import RfqPageClient from '@/app/rfq/RfqPageClient';
import CoconutWhatsApp from './whatsapp';

export const metadata: Metadata = {
  title: 'Wholesale Mature Coconuts from Karnataka',
  description: 'Request a wholesale quote for mature coconuts from Karnataka. Share your quantity and delivery city with the FreshRoots Export team.',
  alternates: { canonical: `${getSiteUrl()}/wholesale/mature-coconuts` },
};

export default function MatureCoconutWholesalePage() {
  const products = getAllCatalogProducts();
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="bg-emerald-950 text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:py-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-300">Karnataka wholesale supply</p>
              <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">Buy mature coconuts in bulk</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-emerald-50">Chat with our team on WhatsApp about your required quantity, delivery city and current pricing.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <CoconutWhatsApp />
                <a href="#request-quote" className="rounded-xl border border-emerald-300 px-6 py-3 font-bold text-white hover:bg-emerald-800">Request a quote online</a>
              </div>
              <p className="mt-4 text-sm text-emerald-100">For wholesale buyers, traders, retailers and caterers. On a computer, choose WhatsApp Web or the desktop app when prompted.</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-emerald-900">
              <Image src="/products/mature-coconuts-4k.jpg" alt="Mature coconuts" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-4 px-5 py-10 sm:grid-cols-3" aria-label="How to order">
          {[['1. Start a WhatsApp chat', 'Tell us you are interested in buying mature coconuts.'], ['2. Share your requirements', 'Provide your quantity and delivery city.'], ['3. Discuss the terms', 'Our team will discuss availability, pricing and logistics.']].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-stone-200 bg-white p-5"><h2 className="font-bold text-emerald-900">{title}</h2><p className="mt-2 text-sm leading-relaxed text-stone-600">{text}</p></div>
          ))}
        </section>
        <section id="request-quote" className="mx-auto max-w-4xl scroll-mt-6 px-5 pb-16">
          <Suspense fallback={<p className="p-6">Loading quotation form…</p>}>
            <RfqPageClient products={products} initialProductSku="COC-SEMI-25P-15K" source="mature_coconut_landing" showTradeDirection />
          </Suspense>
          <p className="mt-5 text-center text-sm text-stone-600">Looking for a smaller order? <Link href="/products/fresh-semi-husked-mature-coconuts-25-piece" className="font-bold text-emerald-800 underline">View the retail pack</Link>.</p>
          <div className="mt-6 text-center"><p className="mb-3 text-sm text-stone-600">Have mature coconuts to sell?</p><CoconutWhatsApp intent="sell" /></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
