'use client';

import React from 'react';
import { HOW_WE_SERVE_STEPS } from '@/lib/constants';
import { Sparkles, Users, Layers, Sliders, FileCheck, ArrowRight } from 'lucide-react';

interface HowWeServeSectionProps {
  onOpenConsultation: () => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Users,
  Sparkles,
  Layers,
  Sliders,
  FileCheck,
};

export const HowWeServeSection: React.FC<HowWeServeSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="how-we-serve" className="py-20 sm:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#54211B]/10 text-[#54211B] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C85038]" /> Our 5-Step Process
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2B1B18] tracking-tight">
            How We <span className="italic font-normal text-[#C85038]">Serve You</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6E5A54] leading-relaxed">
            From first design discovery to 3D VR simulations and transparent estimates, experience an effortless bespoke journey.
          </p>
        </div>

        {/* 5-Step Horizontal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 relative">
          {HOW_WE_SERVE_STEPS.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon] || Sparkles;
            return (
              <div
                key={idx}
                className="group relative p-6 rounded-3xl bg-white border border-[#E8DFD8] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Step badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] group-hover:bg-[#54211B] text-[#54211B] group-hover:text-[#FBF3DC] flex items-center justify-center transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="font-serif-luxury font-bold text-2xl text-[#C5A059]/50 group-hover:text-[#C5A059] transition-colors">
                    {item.step}
                  </span>
                </div>

                <div>
                  <div className="inline-block text-[10px] font-bold text-[#C85038] uppercase tracking-wider mb-1">
                    {item.badge}
                  </div>
                  <h3 className="font-serif-luxury font-bold text-lg text-[#2B1B18] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6E5A54] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom line accent */}
                <div className="mt-6 pt-4 border-t border-[#F2ECE4] flex items-center justify-between text-[11px] font-semibold text-[#8C7A75] group-hover:text-[#54211B]">
                  <span>Step {idx + 1} of 5</span>
                  <span className="text-xs group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA banner */}
        <div className="mt-14 p-8 rounded-3xl bg-[#54211B] text-[#FBF3DC] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h4 className="font-serif-luxury font-bold text-2xl text-white">
              Ready to meet your dedicated interior architect?
            </h4>
            <p className="text-xs sm:text-sm text-[#E5DCD6] mt-1">
              Book a complimentary online or in-studio session with free 3D floorplan analysis.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="px-7 py-3.5 rounded-full bg-[#DFBA73] text-[#2C1814] hover:bg-[#C5A059] font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <Sparkles className="w-4 h-4 text-[#2C1814]" />
            <span>Book Free Step 1 Session</span>
          </button>
        </div>
      </div>
    </section>
  );
};
