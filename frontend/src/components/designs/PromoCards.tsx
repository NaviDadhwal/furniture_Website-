'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Clock,
  Award,
  Sparkles,
  Calculator,
  ArrowRight,
  CheckCircle2,
  Check,
} from 'lucide-react';
import { submitConsultationLead } from '@/lib/api';

// 1. The Brand Promise Card (In-grid promo)
export const BrandPromisePromoCard: React.FC<{ onOpenConsultation: () => void }> = ({
  onOpenConsultation,
}) => {
  return (
    <div className="bg-[#23272A] text-white rounded-2xl p-6 sm:p-7 border border-[#8DB633]/40 shadow-lg flex flex-col justify-between h-full relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#8DB633]/15 blur-2xl pointer-events-none" />

      <div className="relative z-10 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8DB633]/25 text-[#C8DC89] text-[11px] font-bold uppercase tracking-wider border border-[#8DB633]/30">
          <Award className="w-3.5 h-3.5" /> The Spiritual Home Promise
        </div>

        <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-white leading-snug">
          Why Over 2,000+ Homes <br />
          <span className="green-gradient-text italic font-normal">Trust Our Precision</span>
        </h3>

        <div className="space-y-2.5 pt-2 text-xs text-[#E5EED3]/90">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#8DB633] flex-shrink-0" />
            <span>Flat 10-Year Comprehensive Warranty</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#8DB633] flex-shrink-0" />
            <span>45-Day Move-in Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#8DB633] flex-shrink-0" />
            <span>100% Waterproof Marine Plywood Core</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#8DB633] flex-shrink-0" />
            <span>Direct In-House Factory Craftsmanship</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 pt-6">
        <button
          onClick={onOpenConsultation}
          className="w-full py-3 rounded-full bg-[#8DB633] hover:bg-[#759C20] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 border border-white/20"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Book Free Design Consultation</span>
        </button>
      </div>
    </div>
  );
};

// 2. Instant Cost Calculator Teaser Card
export const CalculatorPromoCard: React.FC = () => {
  return (
    <div className="bg-[#F0F5E5]/60 rounded-2xl p-6 sm:p-7 border border-[#8DB633]/30 shadow-md flex flex-col justify-between h-full relative overflow-hidden group hover:border-[#8DB633] transition-all">
      <div className="space-y-4">
        <div className="w-10 h-10 rounded-xl bg-[#8DB633] text-white flex items-center justify-center shadow-xs">
          <Calculator className="w-5 h-5" />
        </div>

        <div>
          <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#23272A] leading-snug">
            Plan Your Budget in <br />
            <span className="text-[#8DB633] italic font-normal">Under 60 Seconds</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#525D54] mt-2 leading-relaxed">
            Get an instant room-by-room cost estimate customized to your BHK layout, material preferences, and false ceiling designs.
          </p>
        </div>
      </div>

      <div className="pt-6">
        <Link
          href="/cost-estimator"
          className="w-full py-3 rounded-full bg-[#23272A] hover:bg-[#8DB633] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
        >
          <span>Calculate Interior Cost</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

import { CityAutocompleteInput } from '@/components/ui/CityAutocompleteInput';

// 3. In-Grid Dual-Height Lead Generation Form Card (Matching Video)
export const LeadGenFormPromoCard: React.FC<{ categoryTitle: string }> = ({
  categoryTitle,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg('Please enter your name (min 2 characters).');
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!city.trim()) {
      setErrorMsg('Please type or select your city.');
      return;
    }

    setSubmitting(true);
    try {
      await submitConsultationLead({
        name,
        phone: cleanPhone,
        city,
        preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        notes: `Lookbook Inquiry: ${categoryTitle}`,
      });
      setSubmitted(true);
      setName('');
      setPhone('');
      setCity('');
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 border-2 border-[#8DB633]/40 shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
      {/* Decorative Accent Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#8DB633]/10 rounded-full blur-xl pointer-events-none" />

      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F5E5] text-[#8DB633] text-[11px] font-bold uppercase tracking-wider mb-3 border border-[#8DB633]/30">
          <Sparkles className="w-3.5 h-3.5" /> Free 3D Design Session
        </div>

        <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#23272A] leading-snug">
          Design A Beautiful Home <br />
          <span className="text-[#8DB633] italic font-normal">Within Your Budget</span>
        </h3>

        <p className="text-xs text-[#525D54] mt-1.5 leading-relaxed">
          Talk to a senior interior architect for {categoryTitle.toLowerCase()}.
        </p>

        {submitted ? (
          <div className="mt-6 p-4 rounded-xl bg-[#F0F5E5] border border-[#8DB633] text-center space-y-2 animate-in zoom-in">
            <CheckCircle2 className="w-8 h-8 text-[#8DB633] mx-auto" />
            <h4 className="font-serif-luxury font-bold text-base text-[#23272A]">
              Thank you for connecting!
            </h4>
            <p className="text-xs text-[#525D54]">
              Our lead designer will reach out shortly to discuss your custom layout.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-[11px] font-semibold text-[#23272A] mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                minLength={2}
                placeholder="e.g. Aditi Roy"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#8DB633]/30 text-xs text-[#23272A] focus:outline-none focus:border-[#8DB633] focus:ring-1 focus:ring-[#8DB633]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#23272A] mb-1">
                Mobile Number *
              </label>
              <div className="flex rounded-xl border border-[#8DB633]/30 overflow-hidden focus-within:border-[#8DB633] focus-within:ring-1 focus-within:ring-[#8DB633] bg-white">
                <div className="flex items-center gap-1 px-2.5 bg-[#F0F5E5] border-r border-[#8DB633]/30 text-xs font-bold text-[#23272A] select-none">
                  <span>🇮🇳</span>
                  <span>+91</span>
                </div>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  pattern="[0-9]{10}"
                  placeholder="10-digit mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="flex-1 px-3 py-2 text-xs text-[#23272A] outline-none bg-transparent"
                />
              </div>
            </div>

            <div>
              <CityAutocompleteInput
                value={city}
                onChange={(newCity) => setCity(newCity)}
                required
                label="Property City *"
              />
            </div>

            {/* WhatsApp Updates Checkbox */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="whatsapp-optin"
                checked={whatsappOptIn}
                onChange={(e) => setWhatsappOptIn(e.target.checked)}
                className="w-4 h-4 rounded border-[#8DB633]/40 text-[#8DB633] focus:ring-[#8DB633] accent-[#8DB633] cursor-pointer"
              />
              <label
                htmlFor="whatsapp-optin"
                className="text-[11px] text-[#525D54] cursor-pointer select-none"
              >
                Send designs & cost estimates on WhatsApp
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-[#8DB633] hover:bg-[#759C20] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50 mt-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{submitting ? 'Submitting...' : 'Get Free Quote & 3D Plan'}</span>
            </button>
          </form>
        )}
      </div>

      <div className="pt-4 text-[10px] text-[#6E7A71] text-center border-t border-[#8DB633]/20 mt-4">
        🔒 100% Privacy • No Spam Guarantee
      </div>
    </div>
  );
};
