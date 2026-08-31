'use client';

import React from 'react';
import Link from 'next/link';
import { Calculator, Sparkles, ArrowRight, ShieldCheck, Lock, FileSpreadsheet, Layers, Crown, Home } from 'lucide-react';

interface CalculatorSectionProps {
  onOpenConsultation?: () => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = () => {
  return (
    <section id="calculator" className="py-20 sm:py-28 bg-[#F9FAF7] relative overflow-hidden">
      {/* Decorative luxury ambient glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#8DB633]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#C8DC89]/20 blur-3xl pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Instant Transparent Pricing Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#23272A] text-white text-xs font-bold uppercase tracking-widest mb-4 shadow-sm border border-[#8DB633]/40">
          <Calculator className="w-3.5 h-3.5 text-[#8DB633]" /> Instant Transparent Pricing
        </div>

        {/* Eye-Catching Headline */}
        <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#23272A] tracking-tight mb-4 leading-tight">
          Estimate Your <span className="italic font-normal text-[#8DB633]">Interior Cost</span> in 60 Seconds
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-[#525D54] leading-relaxed max-w-xl mx-auto mb-8">
          Configure your luxury tier, property layout, and specific spaces to receive an instant, itemized quotation backed by our zero-hidden-costs guarantee.
        </p>

        {/* 3 Step Flow Preview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto mb-10 text-left">
          <div className="p-4 rounded-2xl bg-white border border-[#8DB633]/30 shadow-xs flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#23272A] text-[#8DB633] flex items-center justify-center flex-shrink-0">
              <Crown className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#8DB633] uppercase block">Step 01</span>
              <strong className="text-xs text-[#23272A]">Level of Luxury</strong>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#8DB633]/30 shadow-xs flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#23272A] text-[#8DB633] flex items-center justify-center flex-shrink-0">
              <Home className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#8DB633] uppercase block">Step 02</span>
              <strong className="text-xs text-[#23272A]">Choose Place</strong>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#8DB633]/30 shadow-xs flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#23272A] text-[#8DB633] flex items-center justify-center flex-shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#8DB633] uppercase block">Step 03</span>
              <strong className="text-xs text-[#23272A]">Choose Area & BOQ</strong>
            </div>
          </div>
        </div>

        {/* Eye-Catching Redirect Button to /cost-estimator */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/cost-estimator"
            className="group relative overflow-hidden px-8 sm:px-12 py-4 sm:py-5 rounded-full bg-[#8DB633] hover:bg-[#759C20] text-white font-sans font-bold text-base sm:text-lg shadow-xl shadow-[#8DB633]/35 hover:shadow-2xl hover:shadow-[#8DB633]/50 active:scale-95 transition-all duration-300 inline-flex items-center gap-3 cursor-pointer border border-white/30"
          >
            {/* Shimmer sweep animation effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
            </div>

            <span className="tracking-wide">Estimate Your Interior Cost in 60 Seconds</span>

            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-[#525D54] flex-wrap">
          <span className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#8DB633]" /> 100% Fixed Price Assurance
          </span>
          <span className="flex items-center gap-1.5">
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#8DB633]" /> Itemized Room-by-Room BOQ
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8DB633]" /> No Hidden Costs
          </span>
        </div>
      </div>
    </section>
  );
};
