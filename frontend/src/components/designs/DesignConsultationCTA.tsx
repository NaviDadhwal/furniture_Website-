'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

interface DesignConsultationCTAProps {
  onOpenConsultation: () => void;
}

export const DesignConsultationCTA: React.FC<DesignConsultationCTAProps> = ({
  onOpenConsultation,
}) => {
  return (
    <section className="w-full bg-[#181B1D] text-white py-16 sm:py-20 lg:py-24 border-t border-[#8DB633]/25 relative overflow-hidden">
      {/* Subtle Luxury Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#8DB633]/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#C8DC89]/10 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6 sm:space-y-7">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8DB633]/20 border border-[#8DB633]/30 text-[#C8DC89] text-xs font-semibold uppercase tracking-wider shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#C8DC89]" />
          <span>Free Design Consultation</span>
        </div>

        {/* Heading */}
        <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
          Love a Design You See?{' '}
          <span className="font-serif-luxury italic font-normal text-[#8DB633]">
            Let&apos;s Customize It For You
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-[#E5EED3]/85 max-w-2xl mx-auto leading-relaxed">
          Book a free 1-on-1 session with our senior architect. Get custom 3D renders, exact material specifications, and a transparent itemized quotation for your home.
        </p>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#8DB633] hover:bg-[#759C20] text-white font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-white/20"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>Book Free Consultation</span>
          </button>

          <Link
            href="/cost-estimator"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#23272A] hover:bg-[#2F3438] text-white border border-[#8DB633]/30 hover:border-[#8DB633]/60 font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Instant Cost Calculator</span>
            <ArrowRight className="w-4 h-4 text-[#C8DC89]" />
          </Link>
        </div>
      </div>
    </section>
  );
};
