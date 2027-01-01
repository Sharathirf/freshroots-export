'use client';

import React, { useState, useEffect } from 'react';
import { X, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import TurnstileChallenge from '@/components/TurnstileChallenge';
import { track } from '@/lib/analytics';
import { normalizeIndianPhone } from '@/lib/phone';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProduceTitle?: string;
}

export default function EnquiryModal({ isOpen, onClose, defaultProduceTitle }: EnquiryModalProps) {
  const { customer } = useAuth();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [query, setQuery] = useState(
    defaultProduceTitle ? `Interested in direct farm lot of ${defaultProduceTitle}. Please share mandi rates and minimum dispatch timeline.` : ''
  );

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState('');

  // Auto-fill details if customer is already verified/logged in
  useEffect(() => {
    if (customer && isOpen) {
      if (customer.name) setName(customer.name);
      if (customer.phone) setPhone(customer.phone);
      if (customer.email) setEmail(customer.email);
    }
  }, [customer, isOpen]);

  if (!isOpen) return null;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }
    const cleanPhone = normalizeIndianPhone(phone);
    if (!cleanPhone) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number, with optional +91 country code');
      return;
    }

    setErrorMsg(null);
    await submitEnquiryRecord(cleanPhone, name.trim(), email.trim(), query.trim(), turnstileToken);
  };

  const submitEnquiryRecord = async (
    targetPhone: string,
    targetName: string,
    targetEmail: string,
    targetQuery: string,
    challengeToken: string
  ) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: targetName,
          contact_phone: targetPhone,
          contact_email: targetEmail || null,
          requested_quantity: '1',
          unit: 'General Enquiry',
          product_title: 'General Farm Enquiry',
          additional_requirements: targetQuery || 'General farm inquiry',
          turnstileToken: challengeToken
        })
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit enquiry. Please try again.');
      }
      setStep('success');
      track('rfq_submitted', { source: 'general_enquiry_modal' });
      if (typeof window !== 'undefined') {
        setTimeout(() => {
          window.location.href = `/rfq-success?quote=${encodeURIComponent(data.quotation?.quote_number || 'ENQ-RECEIVED')}&company=${encodeURIComponent(targetName || '')}`;
        }, 800);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setStep('form');
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
      onClick={handleResetAndClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 relative animate-in zoom-in-95 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - Matches Screenshot 3 */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 text-stone-400 hover:text-stone-700 w-8 h-8 rounded-full hover:bg-stone-100 flex items-center justify-center transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'success' ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4 border border-emerald-300">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-stone-900 tracking-tight">
              Enquiry Received!
            </h3>
            <p className="text-stone-600 mt-2 text-sm leading-relaxed max-w-md mx-auto">
              Thank you, <span className="font-bold text-stone-900">{name}</span>. Our agri desk has logged your request and will call you back on <span className="font-bold text-stone-800">+91 {phone.replace(/\D/g, '').slice(-10)}</span> within 24 hours.
            </p>
            <button
              onClick={handleResetAndClose}
              className="mt-6 w-full py-3 px-6 rounded-xl bg-[#1e824c] hover:bg-[#16663b] text-white font-bold text-sm shadow-md transition"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            {/* Header - Matches Screenshot 3 */}
            <div className="text-center mb-5">
              <h3 className="text-2xl font-black text-stone-900 tracking-tight">
                Enquiry Form
              </h3>
              <div className="mt-2 text-xs font-medium text-stone-700 flex items-center justify-center gap-1.5">
                <span className="text-[#1e824c] font-black">✓</span>
                <span>Fill in your details and we will <strong className="text-stone-900">call you back within 24 hours.</strong></span>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 mb-3 bg-red-50 text-red-800 border border-red-200 rounded-xl text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            {/* Form Fields - Matches Screenshot 3 */}
            <form onSubmit={handleFormSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm font-medium text-stone-900 focus:ring-2 focus:ring-[#1e824c] focus:outline-none transition placeholder:text-stone-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  maxLength={18}
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm font-medium text-stone-900 focus:ring-2 focus:ring-[#1e824c] focus:outline-none transition placeholder:text-stone-400 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1 flex items-center gap-1.5">
                  <span>Email</span>
                  <span className="text-stone-400 font-normal">Optional</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm font-medium text-stone-900 focus:ring-2 focus:ring-[#1e824c] focus:outline-none transition placeholder:text-stone-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  Your Query
                </label>
                <textarea
                  rows={3}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tell us what you need help with..."
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm font-medium text-stone-900 focus:ring-2 focus:ring-[#1e824c] focus:outline-none transition placeholder:text-stone-400 resize-none"
                />
              </div>

              <TurnstileChallenge onToken={setTurnstileToken} />

              {/* Submit Button - Matches Screenshot 3 */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-[#1e824c] hover:bg-[#16663b] text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
              >
                <span>
                  {isSubmitting ? 'Processing...' : 'Submit Enquiry'}
                </span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              {/* Footer - Matches Screenshot 3 */}
              <div className="pt-2 flex items-center justify-center gap-1.5 text-xs text-stone-500 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#1e824c]" />
                <span>We never sell your data</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
