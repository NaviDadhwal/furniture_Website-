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
    <section className="w-full bg-[#141718] text-white py-16 sm:py-20 lg:py-24 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6 sm:space-y-7">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-semibold uppercase tracking-wider shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#C8DC89]" />
          <span>Free Design Consultation</span>
        </div>

        {/* Heading */}
        <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
          Love a Design You See?{' '}
          <span className="font-serif-luxury italic font-normal text-white/90">
            Let&apos;s Customize It For You
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
          Book a free 1-on-1 session with our senior architect. Get custom 3D renders, exact material specifications, and a transparent itemized quotation for your home.
        </p>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#141718] font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-white/20"
          >
            <Sparkles className="w-4 h-4 text-[#7A9E2D]" />
            <span>Book Free Consultation</span>
          </button>

          <Link
            href="/cost-estimator"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Instant Cost Calculator</span>
            <ArrowRight className="w-4 h-4 text-white/80" />
          </Link>
        </div>
      </div>
    </section>
  );
};
