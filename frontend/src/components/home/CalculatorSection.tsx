'use client';

import React from 'react';
import Link from 'next/link';
import { Calculator, Sparkles, ArrowRight, ShieldCheck, Lock, FileSpreadsheet, Layers, Crown, Home } from 'lucide-react';

interface CalculatorSectionProps {
  onOpenConsultation?: () => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = () => {
  return (
    <section id="calculator" className="py-20 sm:py-28 bg-white border-t border-neutral-200 relative overflow-hidden">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Instant Transparent Pricing Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-widest mb-4 shadow-2xs border border-neutral-200">
          <Calculator className="w-3.5 h-3.5 text-[#7A9E2D]" /> Instant Transparent Pricing
        </div>

        {/* Eye-Catching Headline */}
        <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight mb-4 leading-tight">
          Estimate Your <span className="italic font-normal">Interior Cost</span> in 60 Seconds
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-[#5A625C] leading-relaxed max-w-xl mx-auto mb-8">
          Configure your luxury tier, property layout, and specific spaces to receive an instant, itemized quotation backed by our zero-hidden-costs guarantee.
        </p>

        {/* 3 Step Flow Preview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto mb-10 text-left">
          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 shadow-2xs flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#181B1D] text-white flex items-center justify-center flex-shrink-0">
              <Crown className="w-4 h-4 text-[#C8DC89]" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#7A9E2D] uppercase block">Step 01</span>
              <strong className="text-xs text-[#181B1D]">Level of Luxury</strong>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 shadow-2xs flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#181B1D] text-white flex items-center justify-center flex-shrink-0">
              <Home className="w-4 h-4 text-[#C8DC89]" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#7A9E2D] uppercase block">Step 02</span>
              <strong className="text-xs text-[#181B1D]">Choose Place</strong>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 shadow-2xs flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#181B1D] text-white flex items-center justify-center flex-shrink-0">
              <Layers className="w-4 h-4 text-[#C8DC89]" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#7A9E2D] uppercase block">Step 03</span>
              <strong className="text-xs text-[#181B1D]">Choose Area & BOQ</strong>
            </div>
          </div>
        </div>

        {/* Eye-Catching Redirect Button to /cost-estimator */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/cost-estimator"
            className="group relative overflow-hidden px-8 sm:px-12 py-4 sm:py-5 rounded-full bg-[#181B1D] hover:bg-[#7A9E2D] text-white font-sans font-bold text-base sm:text-lg shadow-xl active:scale-95 transition-all duration-300 inline-flex items-center gap-3 cursor-pointer border border-white/10"
          >
            {/* Shimmer sweep animation effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

            <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
            </div>

            <span className="tracking-wide">Estimate Your Interior Cost in 60 Seconds</span>

            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-[#5A625C] flex-wrap">
          <span className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#7A9E2D]" /> 100% Fixed Price Assurance
          </span>
          <span className="flex items-center gap-1.5">
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#7A9E2D]" /> Itemized Room-by-Room BOQ
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7A9E2D]" /> No Hidden Costs
          </span>
        </div>
      </div>
    </section>
  );
};
