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
    <div className="bg-gradient-to-br from-[#2C221E] via-[#241D19] to-[#2C221E] text-[#FEFAF6] rounded-2xl p-6 sm:p-7 border border-[#A79277]/40 shadow-lg flex flex-col justify-between h-full relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#A79277]/15 blur-2xl pointer-events-none" />

      <div className="relative z-10 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A79277]/25 text-[#D1BB9E] text-[11px] font-bold uppercase tracking-wider border border-[#D1BB9E]/30">
          <Award className="w-3.5 h-3.5" /> The Spiritual Home Promise
        </div>

        <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#FEFAF6] leading-snug">
          Why Over 2,000+ Homes <br />
          <span className="gold-gradient-text italic font-normal">Trust Our Precision</span>
        </h3>

        <div className="space-y-2.5 pt-2 text-xs text-[#EAD8C0]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D1BB9E] flex-shrink-0" />
            <span>Flat 10-Year Comprehensive Warranty</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D1BB9E] flex-shrink-0" />
            <span>45-Day Move-in Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D1BB9E] flex-shrink-0" />
            <span>100% Waterproof Marine Plywood Core</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D1BB9E] flex-shrink-0" />
            <span>Direct In-House Factory Craftsmanship</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 pt-6">
        <button
          onClick={onOpenConsultation}
          className="w-full py-3 rounded-full bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 border border-[#FEFAF6]/20"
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
    <div className="bg-[#EAD8C0]/35 rounded-2xl p-6 sm:p-7 border border-[#D1BB9E] shadow-md flex flex-col justify-between h-full relative overflow-hidden group hover:border-[#A79277] transition-all">
      <div className="space-y-4">
        <div className="w-10 h-10 rounded-xl bg-[#A79277] text-[#FEFAF6] flex items-center justify-center shadow-xs">
          <Calculator className="w-5 h-5" />
        </div>

        <div>
          <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#2C221E] leading-snug">
            Plan Your Budget in <br />
            <span className="text-[#A79277] italic font-normal">Under 60 Seconds</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#57483E] mt-2 leading-relaxed">
            Get an instant room-by-room cost estimate customized to your BHK layout, material preferences, and false ceiling designs.
          </p>
        </div>
      </div>

      <div className="pt-6">
        <Link
          href="/cost-estimator"
          className="w-full py-3 rounded-full bg-[#2C221E] hover:bg-[#A79277] text-[#FEFAF6] text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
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
    <div className="bg-[#FEFAF6] rounded-2xl p-6 sm:p-7 border-2 border-[#A79277]/50 shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
      {/* Decorative Accent Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#A79277]/10 rounded-full blur-xl pointer-events-none" />

      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A79277]/20 text-[#A79277] text-[11px] font-bold uppercase tracking-wider mb-3 border border-[#D1BB9E]">
          <Sparkles className="w-3.5 h-3.5" /> Free 3D Design Session
        </div>

        <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#2C221E] leading-snug">
          Design A Beautiful Home <br />
          <span className="text-[#A79277] italic font-normal">Within Your Budget</span>
        </h3>

        <p className="text-xs text-[#57483E] mt-1.5 leading-relaxed">
          Talk to a senior interior architect for {categoryTitle.toLowerCase()}.
        </p>

        {submitted ? (
          <div className="mt-6 p-4 rounded-xl bg-[#EAD8C0]/40 border border-[#A79277] text-center space-y-2 animate-in zoom-in">
            <CheckCircle2 className="w-8 h-8 text-[#A79277] mx-auto" />
            <h4 className="font-serif-luxury font-bold text-base text-[#2C221E]">
              Thank you for connecting!
            </h4>
            <p className="text-xs text-[#57483E]">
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
              <label className="block text-[11px] font-semibold text-[#2C221E] mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                minLength={2}
                placeholder="e.g. Aditi Roy"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FEFAF6] border border-[#D1BB9E] text-xs text-[#2C221E] focus:outline-none focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#2C221E] mb-1">
                Mobile Number *
              </label>
              <div className="flex rounded-xl border border-[#D1BB9E] overflow-hidden focus-within:border-[#A79277] focus-within:ring-1 focus-within:ring-[#A79277] bg-[#FEFAF6]">
                <div className="flex items-center gap-1 px-2.5 bg-[#EAD8C0]/40 border-r border-[#D1BB9E] text-xs font-bold text-[#2C221E] select-none">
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
                  className="flex-1 px-3 py-2 text-xs text-[#2C221E] outline-none bg-transparent"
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
                className="w-4 h-4 rounded border-[#D1BB9E] text-[#A79277] focus:ring-[#A79277] accent-[#A79277] cursor-pointer"
              />
              <label
                htmlFor="whatsapp-optin"
                className="text-[11px] text-[#57483E] cursor-pointer select-none"
              >
                Send designs & cost estimates on WhatsApp
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50 mt-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{submitting ? 'Submitting...' : 'Get Free Quote & 3D Plan'}</span>
            </button>
          </form>
        )}
      </div>

      <div className="pt-4 text-[10px] text-[#8C7A75] text-center border-t border-[#D1BB9E]/40 mt-4">
        🔒 100% Privacy • No Spam Guarantee
      </div>
    </div>
  );
};
