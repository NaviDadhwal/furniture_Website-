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
    <section className="w-full bg-[#2C221E] text-[#FEFAF6] py-16 sm:py-20 lg:py-24 border-t border-[#A79277]/25 relative overflow-hidden">
      {/* Subtle Luxury Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#A79277]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#D1BB9E]/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6 sm:space-y-7">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A79277]/15 border border-[#A79277]/30 text-[#D1BB9E] text-xs font-semibold uppercase tracking-wider shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#D1BB9E]" />
          <span>Free Design Consultation</span>
        </div>

        {/* Heading */}
        <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl md:text-5xl text-[#FEFAF6] tracking-tight leading-tight">
          Love a Design You See?{' '}
          <span className="font-serif-luxury italic font-normal text-[#D1BB9E]">
            Let's Customize It For You
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-[#EAD8C0]/85 max-w-2xl mx-auto leading-relaxed">
          Book a free 1-on-1 session with our senior architect. Get custom 3D renders, exact material specifications, and a transparent itemized quotation for your home.
        </p>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-[#FEFAF6]/20"
          >
            <Sparkles className="w-4 h-4 text-[#FEFAF6]" />
            <span>Book Free Consultation</span>
          </button>

          <Link
            href="/cost-estimator"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#3D312A] hover:bg-[#4A3D35] text-[#FEFAF6] border border-[#A79277]/30 hover:border-[#D1BB9E]/60 font-semibold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Instant Cost Calculator</span>
            <ArrowRight className="w-4 h-4 text-[#EAD8C0]" />
          </Link>
        </div>
      </div>
    </section>
  );
};
