'use client';

import React, { useState, useEffect } from 'react';
import { X, Sparkles, CheckCircle2, ShieldCheck, Tag, ArrowRight } from 'lucide-react';
import { submitConsultationLead } from '@/lib/api';

interface WelcomeOfferModalProps {
  delayMs?: number; // Delay before opening on page load (default: 2000ms)
  forceOpen?: boolean; // For manual testing
  onClose?: () => void;
}

export const WelcomeOfferModal: React.FC<WelcomeOfferModalProps> = ({
  delayMs = 2000,
  forceOpen,
  onClose,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pincode, setPincode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [voucherCode, setVoucherCode] = useState('');

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      return;
    }

    // Check if user has already dismissed or submitted in this session
    if (typeof window !== 'undefined') {
      const hasSeen = sessionStorage.getItem('shs_welcome_popup_seen');
      if (!hasSeen) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, delayMs);
        return () => clearTimeout(timer);
      }
    }
  }, [delayMs, forceOpen]);

  const handleClose = () => {
    setIsOpen(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('shs_welcome_popup_seen', 'true');
    }
    if (onClose) onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || name.trim().length < 2) {
      setErrorMessage('Please enter your name.');
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (pincode.trim() && pincode.trim().length < 6) {
      setErrorMessage('Please enter a valid 6-digit pincode.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit lead to backend CRM
      await submitConsultationLead({
        name: name.trim(),
        phone: cleanPhone,
        city: pincode ? `Pincode: ${pincode.trim()}` : 'Pan-India Offer',
        propertyType: '3 BHK',
        luxuryTier: 'Luxury',
        notes: `Welcome 20% Off Popup Offer Lead (Pincode: ${pincode || 'Not provided'})`,
      });

      // Generate a personalized voucher code
      const generatedCode = `SHS-FLAT20-${Math.floor(1000 + Math.random() * 9000)}`;
      setVoucherCode(generatedCode);
      setIsSubmitted(true);

      if (typeof window !== 'undefined') {
        sessionStorage.setItem('shs_welcome_popup_seen', 'true');
      }
    } catch (err: any) {
      console.error('Welcome lead submission failed:', err);
      // Fallback success state so user gets their discount code
      setVoucherCode(`SHS-FLAT20-${Math.floor(1000 + Math.random() * 9000)}`);
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/65 backdrop-blur-sm"
    >
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={handleClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-[#8DB633]/25">
        {/* Floating Close Button at Top-Right (Livspace style) */}
        <button
          onClick={handleClose}
          aria-label="Close offer modal"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/95 text-[#23272A] hover:bg-[#181B1D] hover:text-white shadow-lg flex items-center justify-center transition-all duration-200 cursor-pointer border border-black/10 hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 1. TOP PROMOTIONAL BANNER */}
        <div className="relative w-full h-44 sm:h-52 bg-gradient-to-r from-[#181B1D] to-[#23272A] overflow-hidden">
          {/* High-res interior background image */}
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
            alt="Exclusive Interior Offer Banner"
            className="w-full h-full object-cover object-center opacity-85"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#181B1D]/90 via-[#181B1D]/60 to-transparent" />

          {/* Promotional Banner Badge Content */}
          <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-center text-white z-10">
            {/* Sale Tag Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8DB633] text-white text-[11px] font-extrabold uppercase tracking-widest w-fit mb-2 shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FESTIVE SALE</span>
            </div>

            {/* Big Headline */}
            <div className="font-serif-luxury font-black text-2xl sm:text-3xl text-white tracking-tight leading-tight">
              Flat 20% off<span className="text-[#8DB633]">*</span>
            </div>

            <div className="text-xs sm:text-sm text-[#E5EED3] font-medium mt-0.5">
              on modular & full-home interiors
            </div>

            <div className="text-[10px] text-[#C8DC89] font-light mt-1.5 flex items-center gap-1">
              <Tag className="w-3 h-3 text-[#8DB633]" />
              <span>Limited period slots available this month</span>
            </div>
          </div>
        </div>

        {/* 2. BODY CONTENT & FORM */}
        <div className="p-6 sm:p-7">
          {isSubmitted ? (
            /* SUCCESS STATE */
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#F0F5E5] text-[#8DB633] flex items-center justify-center mx-auto border border-[#8DB633]/40 shadow-sm animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-serif-luxury font-bold text-2xl text-[#23272A]">
                  Offer Unlocked Successfully!
                </h3>
                <p className="text-xs text-[#525D54] mt-1.5 max-w-xs mx-auto leading-relaxed">
                  Congratulations! Your 20% discount voucher has been reserved. Our Senior Design Architect will connect with you within 2 business hours.
                </p>
              </div>

              {/* Voucher Code Card */}
              <div className="p-4 rounded-2xl bg-[#F0F5E5] border border-[#8DB633]/40 text-center space-y-1">
                <span className="text-[11px] font-semibold text-[#525D54] uppercase tracking-wider">
                  Your Exclusive Voucher Code
                </span>
                <div className="font-mono font-black text-lg text-[#8DB633] tracking-widest">
                  {voucherCode}
                </div>
                <span className="text-[10px] text-[#6E7A71] block">
                  Applicable on your 3D design & modular contract
                </span>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleClose}
                  className="w-full py-3 rounded-xl bg-[#8DB633] hover:bg-[#759C20] text-white font-bold text-xs sm:text-sm transition-all shadow-md cursor-pointer active:scale-95 flex items-center justify-center gap-2"
                >
                  <span>Explore Designs With Discount</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* LEAD CAPTURE FORM */
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="text-center mb-4">
                <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#23272A] tracking-tight">
                  Fill details to unlock the offer
                </h3>
                <p className="text-xs text-[#525D54] mt-1">
                  Get instant 20% off voucher + Free 3D design consultation
                </p>
              </div>

              {errorMessage && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 text-center font-medium">
                  {errorMessage}
                </div>
              )}

              {/* 1. Name Input */}
              <div>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#8DB633]/35 text-xs sm:text-sm text-[#23272A] placeholder-[#8C7A75] focus:outline-none focus:border-[#8DB633] focus:ring-1 focus:ring-[#8DB633] transition-all"
                />
              </div>

              {/* 2. Country Code + Mobile Number Input (Exact Livspace Style) */}
              <div className="flex rounded-xl border border-[#8DB633]/35 overflow-hidden focus-within:border-[#8DB633] focus-within:ring-1 focus-within:ring-[#8DB633] transition-all">
                <div className="flex items-center gap-1.5 px-3 py-3 bg-[#F0F5E5] border-r border-[#8DB633]/30 text-xs font-bold text-[#23272A] select-none flex-shrink-0">
                  <span className="text-sm">🇮🇳</span>
                  <span>+91</span>
                </div>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="Enter Mobile No."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3.5 py-3 bg-white text-xs sm:text-sm text-[#23272A] placeholder-[#8C7A75] focus:outline-none"
                />
              </div>

              {/* 3. Pincode Input */}
              <div>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter Pincode (e.g. 147001 / 560001)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#8DB633]/35 text-xs sm:text-sm text-[#23272A] placeholder-[#8C7A75] focus:outline-none focus:border-[#8DB633] focus:ring-1 focus:ring-[#8DB633] transition-all"
                />
              </div>

              {/* 4. Vibrant Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-[#8DB633] hover:bg-[#759C20] text-white font-extrabold text-sm sm:text-base tracking-wide transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>{isSubmitting ? 'Unlocking Your Offer...' : 'Submit'}</span>
              </button>

              {/* 5. Terms Notice */}
              <p className="text-[10px] text-center text-[#6E7A71] leading-snug pt-1">
                By continuing, I agree to Spiritual Home Solutions{' '}
                <span className="text-[#8DB633] hover:underline cursor-pointer">Terms of Use</span> &{' '}
                <span className="text-[#8DB633] hover:underline cursor-pointer">Privacy Policy</span>
              </p>

              {/* Privacy badge */}
              <div className="flex items-center justify-center gap-3 pt-1 text-[10px] text-[#525D54]">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#8DB633]" /> 100% Privacy
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#8DB633]" /> Zero Obligation
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
