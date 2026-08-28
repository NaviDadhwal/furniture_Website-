'use client';

import React from 'react';
import Link from 'next/link';
import { Calculator, Sparkles, ArrowRight, ShieldCheck, Lock, FileSpreadsheet, Layers, Crown, Home } from 'lucide-react';

interface CalculatorSectionProps {
  onOpenConsultation?: () => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = () => {
  return (
    <section id="calculator" className="py-20 sm:py-28 bg-[#FEFAF6] relative overflow-hidden">
      {/* Decorative luxury ambient glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#D1BB9E]/25 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#A79277]/15 blur-3xl pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Instant Transparent Pricing Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2C221E] text-[#FEFAF6] text-xs font-bold uppercase tracking-widest mb-4 shadow-sm border border-[#A79277]/40">
          <Calculator className="w-3.5 h-3.5 text-[#D1BB9E]" /> Instant Transparent Pricing
        </div>

        {/* Eye-Catching Headline */}
        <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2C221E] tracking-tight mb-4 leading-tight">
          Estimate Your <span className="italic font-normal text-[#A79277]">Interior Cost</span> in 60 Seconds
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-[#57483E] leading-relaxed max-w-xl mx-auto mb-8">
          Configure your luxury tier, property layout, and specific spaces to receive an instant, itemized quotation backed by our zero-hidden-costs guarantee.
        </p>

        {/* 3 Step Flow Preview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto mb-10 text-left">
          <div className="p-4 rounded-2xl bg-[#EAD8C0]/30 border border-[#D1BB9E]/60 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2C221E] text-[#D1BB9E] flex items-center justify-center flex-shrink-0">
              <Crown className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#A79277] uppercase block">Step 01</span>
              <strong className="text-xs text-[#2C221E]">Level of Luxury</strong>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#EAD8C0]/30 border border-[#D1BB9E]/60 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2C221E] text-[#D1BB9E] flex items-center justify-center flex-shrink-0">
              <Home className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#A79277] uppercase block">Step 02</span>
              <strong className="text-xs text-[#2C221E]">Choose Place</strong>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#EAD8C0]/30 border border-[#D1BB9E]/60 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2C221E] text-[#D1BB9E] flex items-center justify-center flex-shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#A79277] uppercase block">Step 03</span>
              <strong className="text-xs text-[#2C221E]">Choose Area & BOQ</strong>
            </div>
          </div>
        </div>

        {/* Eye-Catching Redirect Button to /cost-estimator */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/cost-estimator"
            className="group relative overflow-hidden px-8 sm:px-12 py-4 sm:py-5 rounded-full bg-gradient-to-r from-[#A79277] via-[#8F795E] to-[#6E5742] text-[#FEFAF6] font-serif-luxury font-bold text-base sm:text-lg shadow-xl shadow-[#A79277]/35 hover:shadow-2xl hover:shadow-[#A79277]/50 active:scale-95 transition-all duration-300 inline-flex items-center gap-3 cursor-pointer border border-[#FEFAF6]/30"
          >
            {/* Shimmer sweep animation effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-[#FEFAF6] animate-pulse" />
            </div>

            <span className="tracking-wide">Estimate Your Interior Cost in 60 Seconds</span>

            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-[#7B6A60] flex-wrap">
          <span className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#A79277]" /> 100% Fixed Price Assurance
          </span>
          <span className="flex items-center gap-1.5">
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#A79277]" /> Itemized Room-by-Room BOQ
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#A79277]" /> No Hidden Costs
          </span>
        </div>
      </div>
    </section>
  );
};
