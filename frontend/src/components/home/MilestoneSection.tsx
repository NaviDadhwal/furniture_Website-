'use client';

import React from 'react';
import { MILESTONE_ROADMAP } from '@/lib/constants';
import { CheckCircle2, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

export const MilestoneSection: React.FC = () => {
  return (
    <section id="milestones" className="py-20 sm:py-28 bg-[#141718] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-white/90 text-xs font-semibold uppercase tracking-wider mb-3 border border-white/15">
            <Clock className="w-3.5 h-3.5 text-[#C8DC89]" /> 45-Day Handover Guarantee
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            From Design to Move-in, <span className="italic font-normal text-white/90">Step by Step</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
            Zero financial anxiety. Every rupee is tied to verified milestone deliverables with complete factory-to-site tracking.
          </p>
        </div>

        {/* Milestone Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {MILESTONE_ROADMAP.map((m, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                {/* Milestone percentage badge */}
                <div className="w-12 h-12 rounded-2xl bg-white/15 text-white font-sans font-black text-sm flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-md border border-white/20">
                  {m.percentage}
                </div>

                <h3 className="font-serif-luxury font-bold text-xl text-white mb-2">
                  {m.title}
                </h3>
                <p className="text-xs text-white/70 leading-relaxed mb-4">
                  {m.desc}
                </p>
              </div>

              {/* Deliverable Box */}
              <div className="pt-3 border-t border-white/10">
                <div className="text-[10px] uppercase font-bold text-white/60 tracking-wider mb-1">
                  Deliverable
                </div>
                <div className="text-xs text-white/90 font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C8DC89] flex-shrink-0" />
                  <span>{m.deliverable}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee Banner Box */}
        <div className="mt-12 p-6 rounded-2xl bg-black/50 border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-lg">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-[#C8DC89] flex-shrink-0" />
            <div>
              <div className="font-bold text-sm text-white">45-Day Handover Or We Pay Rent Assurance</div>
              <div className="text-xs text-white/70">If we delay your modular handover, we pay ₹1,000 per day of delay directly to your account.</div>
            </div>
          </div>
          <a
            href="#calculator"
            className="px-6 py-2.5 rounded-full bg-white text-[#141718] hover:bg-neutral-100 font-bold text-xs transition-all flex items-center gap-1.5 flex-shrink-0 shadow-md"
          >
            <span>Start Your 45-Day Clock</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
