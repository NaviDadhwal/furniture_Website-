'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { Clock, ShieldCheck, CheckCircle2, Award, Sparkles, FileText, AlertCircle, ArrowRight, Banknote } from 'lucide-react';

const DETAILED_SCHEDULE = [
  {
    days: 'Days 1 - 7',
    phase: 'Phase 1 • Architectural Discovery',
    payment: '5% Initial Booking Amount',
    tasks: [
      'Comprehensive laser site measurement audit',
      'Architectural 3D VR model and room zoning',
      'Initial material moodboards and color scheme',
    ],
    gate: 'Deliverable: 3D Layout Review Session',
  },
  {
    days: 'Days 8 - 14',
    phase: 'Phase 2 • Design & BOQ Lock-in',
    payment: '20% Design Confirmation',
    tasks: [
      'Final hardware and finish selection from sample swatches',
      '100% itemized fixed BOQ pricing lock-in',
      'Full CAD engineering production drawings sign-off',
    ],
    gate: 'Deliverable: 100% Fixed Price Contract',
  },
  {
    days: 'Days 15 - 30',
    phase: 'Phase 3 • Factory Precision Production',
    payment: '50% Production Initiation',
    tasks: [
      'Factory precision sizing & master joinery fabrication',
      'Zero-bubble PUR edge-banding for marine ply',
      'Pre-assembly quality inspection at factory floor',
    ],
    gate: 'Deliverable: Factory 146-Point QC Sign-off',
  },
  {
    days: 'Days 31 - 40',
    phase: 'Phase 4 • Dispatch & White-Glove Installation',
    payment: '20% Dispatch & Delivery',
    tasks: [
      'Safe delivery of pre-drilled flatpack modules',
      'Laser-aligned modular assembly on site',
      'False ceiling, magnetic lighting & granite fitting',
    ],
    gate: 'Deliverable: Daily Site Manager Progress Log',
  },
  {
    days: 'Days 41 - 45',
    phase: 'Phase 5 • 146-Point Audit & Final Handover',
    payment: '5% Final Handover & Sign-off',
    tasks: [
      'Comprehensive multi-point snag list audit',
      'Industrial deep cleaning and sanitization',
      'Handover of 10-Year Warranty Certificate & keys',
    ],
    gate: 'Deliverable: Move-in Ready Sanctuary',
  },
];

const WARRANTY_ITEMS = [
  { title: 'Core Structural Marine Ply', period: '10 Years', desc: 'Protected against delamination, warping, and fungal/termite infestation.' },
  { title: 'Blum & Hettich Hardware', period: '10 Years', desc: 'Soft-close hinges, drawer channels, and hydraulic lift mechanisms.' },
  { title: 'Factory Edge-banding (PUR)', period: '10 Years', desc: 'Zero peeling or water ingress on all cabinet edges.' },
  { title: 'Electrical & Track Lighting', period: '2 Years', desc: 'Driver replacements, track raceway connections, and LED strips.' },
];

export default function ProcessPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#F9FAF7] text-[#23272A]">
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Hero Header */}
      <section className="pt-36 sm:pt-44 pb-16 bg-gradient-to-b from-[#181B1D] via-[#23272A] to-[#181B1D] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#8DB633]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#C8DC89]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8DB633]/20 text-[#C8DC89] text-xs font-bold uppercase tracking-widest mb-4 border border-[#8DB633]/30">
            <Clock className="w-3.5 h-3.5 text-[#8DB633]" /> 45-Day Handover Guarantee
          </div>
          <h1 className="font-serif-luxury font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Transparent 45-Day Roadmap <br />
            <span className="green-gradient-text italic font-normal">Or We Pay Your Rent Assurance</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#E5EED3] max-w-2xl mx-auto leading-relaxed font-light">
            Every step of your interior journey is backed by structured payment milestones, automated factory timelines, and contractual penalty protection.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 p-3 px-5 rounded-2xl bg-[#8DB633]/20 border border-[#8DB633]/30 text-xs text-white">
            <Banknote className="w-4 h-4 text-[#8DB633]" />
            <span>₹1,000 per day penalty payout guaranteed for any modular installation delay.</span>
          </div>
        </div>
      </section>

      {/* 45-Day Timeline Breakdown */}
      <section className="py-20 sm:py-28 bg-[#F9FAF7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F5E5] text-[#759C20] text-xs font-bold uppercase tracking-wider mb-2 border border-[#8DB633]/30">
              Milestone Schedule
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl text-[#23272A]">
              Stage-by-Stage <span className="text-[#8DB633] italic font-normal">Project Milestones</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#525D54]">
              You only pay when verifiable project deliverables are completed and approved by you.
            </p>
          </div>

          <div className="space-y-8">
            {DETAILED_SCHEDULE.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-[#8DB633]/25 shadow-md hover:shadow-xl transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-6 items-center hover:border-[#8DB633]"
              >
                {/* Time & Payment Badge */}
                <div className="md:col-span-4 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#8DB633]/20 pb-4 md:pb-0 md:pr-6">
                  <div className="text-xs font-bold text-[#8DB633] uppercase tracking-wider mb-1">
                    {item.days}
                  </div>
                  <h3 className="font-serif-luxury font-bold text-xl text-[#23272A] mb-2">
                    {item.phase}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F5E5] text-[#23272A] text-xs font-bold w-fit border border-[#8DB633]/30">
                    💰 {item.payment}
                  </div>
                </div>

                {/* Scope Tasks */}
                <div className="md:col-span-8 space-y-3">
                  <div className="space-y-2">
                    {item.tasks.map((task, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#3A4145]">
                        <CheckCircle2 className="w-4 h-4 text-[#8DB633] flex-shrink-0" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#8DB633]/20 flex items-center justify-between text-xs text-[#6E7A71]">
                    <span className="font-semibold text-[#23272A]">{item.gate}</span>
                    <span className="text-[#8DB633] font-semibold">100% Transparent</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delay Rent Penalty Contract Assurance */}
      <section className="py-20 bg-[#181B1D] text-white border-t border-[#8DB633]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white/5 rounded-3xl p-8 sm:p-12 border border-[#8DB633]/30 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#8DB633] text-white flex items-center justify-center shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-luxury font-bold text-2xl text-white">
                  Our "We Pay Rent" Contractual Clause
                </h3>
                <span className="text-xs text-[#C8DC89]">Legally enforceable on-time handover guarantee</span>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#E5EED3] leading-relaxed">
              <p>
                We value your time and relocation schedule. When you sign your interior contract with Spiritual Home Solutions, you are protected by our strict on-time delivery commitment:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
                <div className="p-4 rounded-2xl bg-[#23272A] border border-[#8DB633]/30">
                  <div className="font-serif-luxury font-bold text-lg text-white">₹1,000 / Day</div>
                  <div className="text-xs text-[#C8DC89] mt-0.5">Penalty Payout</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#23272A] border border-[#8DB633]/30">
                  <div className="font-serif-luxury font-bold text-lg text-white">Direct Credit</div>
                  <div className="text-xs text-[#C8DC89] mt-0.5">To Your Bank Account</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#23272A] border border-[#8DB633]/30">
                  <div className="font-serif-luxury font-bold text-lg text-white">Zero Excuses</div>
                  <div className="text-xs text-[#C8DC89] mt-0.5">Full Site Accountability</div>
                </div>
              </div>
              <p className="text-xs text-[#C8DC89]/80">
                *Applies to all modular woodwork installations where civil site readiness has been handed over on day 0 as per mutual sign-off agreement.
              </p>
            </div>
          </div>

          {/* 10-Year Comprehensive Warranty Breakdown */}
          <div className="mt-20">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8DB633]/20 text-[#C8DC89] text-xs font-bold uppercase tracking-wider mb-2 border border-[#8DB633]/30">
                <Award className="w-3.5 h-3.5 text-[#8DB633]" /> 10-Year Protection
              </div>
              <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl text-white">
                What's Covered in <span className="green-gradient-text italic font-normal">Our 10-Year Warranty</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WARRANTY_ITEMS.map((w, idx) => (
                <div key={idx} className="p-6 rounded-3xl bg-white/5 border border-[#8DB633]/30 backdrop-blur-sm flex flex-col justify-between">
                  <div>
                    <div className="font-serif-luxury font-extrabold text-2xl text-[#8DB633] mb-1">{w.period}</div>
                    <h4 className="font-serif-luxury font-bold text-base text-white mb-2">{w.title}</h4>
                    <p className="text-xs text-[#E5EED3] leading-relaxed">{w.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#8DB633]/20 text-[11px] text-[#C8DC89] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8DB633]" /> Certified Replacement
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <button
              onClick={() => setConsultationOpen(true)}
              className="px-8 py-3.5 rounded-full bg-[#8DB633] text-white hover:bg-[#759C20] font-bold text-xs sm:text-sm transition-all shadow-xl active:scale-95 inline-flex items-center gap-2 cursor-pointer border border-white/20"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Start Your 45-Day Handover Clock</span>
            </button>
          </div>
        </div>
      </section>

      <Footer
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <FloatingCTA
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </main>
  );
}
