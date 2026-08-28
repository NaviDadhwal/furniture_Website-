'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { Compass, Sparkles, CheckCircle2, ShieldCheck, Clock, Users, Award, Hammer, ArrowRight, Eye, Layers, ThumbsUp, Wrench } from 'lucide-react';

const DETAILED_STEPS = [
  {
    step: '01',
    title: 'Consultation & 3D VR Discovery',
    tagline: 'Step 1 • Design Phase',
    desc: 'We start with precision laser measurements of your site. Our senior architect collaborates with your family to understand your daily routines, storage needs, and aesthetic inclinations before rendering photorealistic 3D VR simulations.',
    deliverables: [
      'Site laser millimeter measurement audit',
      'Life-size 3D VR floorplan walkthrough',
      'Curated moodboard & color palettes',
    ],
    timeframe: 'Day 1 to 7',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Material Selection & Fixed BOQ Sign-off',
    tagline: 'Step 2 • Materialization',
    desc: 'Review curated physical material swatches with our designer. Select your marine plywood grade, Blum soft-close mechanics, acrylic or Italian veneer finishes, and lock in a 100% itemized fixed BOQ with zero hidden charges.',
    deliverables: [
      'Physical finish & texture matching',
      '100% locked itemized BOQ contract',
      'Production CAD engineering blueprint',
    ],
    timeframe: 'Day 8 to 14',
    icon: Layers,
  },
  {
    step: '03',
    title: 'ISO 9001 Factory Manufacturing',
    tagline: 'Step 3 • Master Workshop Fabrication',
    desc: 'Your modular components are pre-fabricated in our dedicated factory workshop using calibrated marine plywood and seamless PUR edge-banding. This prevents edge peeling, moisture ingress, and ensures exacting joinery tolerances.',
    deliverables: [
      'Factory precision sizing & joinery',
      'Anti-peel PUR edge-banding',
      '146-point factory quality audit',
    ],
    timeframe: 'Day 15 to 30',
    icon: Wrench,
  },
  {
    step: '04',
    title: '45-Day White-Glove Installation',
    tagline: 'Step 4 • On-Site Assembly',
    desc: 'Pre-drilled and factory-finished modular units are assembled on site with zero messy sawing or sawdust in your home. A dedicated Site Project Manager oversees daily progress and sends WhatsApp photo updates.',
    deliverables: [
      'Laser-aligned modular installation',
      'Daily site manager photo logs',
      'False ceiling & smart lighting wiring',
    ],
    timeframe: 'Day 31 to 44',
    icon: Hammer,
  },
  {
    step: '05',
    title: 'Deep Clean, Handover & 10-Yr Warranty',
    tagline: 'Step 5 • Move-In Celebration',
    desc: 'Before handing you the keys, our team performs industrial deep cleaning and a comprehensive 146-point audit. You receive your physical 10-Year Warranty Certificate and access to our priority customer care app.',
    deliverables: [
      'Industrial deep cleaning & sanitization',
      '10-Year Comprehensive Warranty certificate',
      'Annual free maintenance health check',
    ],
    timeframe: 'Day 45 • Move-in Day',
    icon: Award,
  },
];

const COMPARISON_POINTS = [
  {
    parameter: 'Pricing & Budget',
    spiritualHome: '100% Fixed BOQ with zero cost escalation guaranteed in writing.',
    localCarpenter: 'Vague initial quotes with frequent 30-50% surprise cost overruns.',
  },
  {
    parameter: 'Move-in Timeline',
    spiritualHome: 'Guaranteed 45-day handover or we pay ₹1,000/day penalty rent.',
    localCarpenter: 'Often extends from 3 months into 9-12 months without accountability.',
  },
  {
    parameter: 'Manufacturing Quality',
    spiritualHome: 'Factory workshop precision & dust-free PUR edge-sealing.',
    localCarpenter: 'Manual hand-cutting with uneven gaps, bubbles, and high on-site dust.',
  },
  {
    parameter: 'Design Experience',
    spiritualHome: 'Photorealistic 3D VR simulation before a single rupee is spent.',
    localCarpenter: 'Rough hand sketches with no way to visualize final lighting & textures.',
  },
  {
    parameter: 'Warranty & Support',
    spiritualHome: '10-Year comprehensive structural warranty & annual free checks.',
    localCarpenter: 'Zero written warranty; carpenter often unavailable for repairs post payment.',
  },
];

export default function HowWeServePage() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#FEFAF6] text-[#2C221E]">
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Hero Header */}
      <section className="pt-36 sm:pt-44 pb-16 bg-gradient-to-b from-[#2C221E] via-[#241D19] to-[#2C221E] text-[#FEFAF6] relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#A79277]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#D1BB9E]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A79277]/20 text-[#D1BB9E] text-xs font-bold uppercase tracking-widest mb-4 border border-[#D1BB9E]/30">
            <Users className="w-3.5 h-3.5" /> Our 5-Step Customer Methodology
          </div>
          <h1 className="font-serif-luxury font-bold text-3xl sm:text-5xl lg:text-6xl text-[#FEFAF6] tracking-tight max-w-4xl mx-auto leading-tight">
            How We Transform Your Vision <br />
            <span className="gold-gradient-text italic font-normal">Into A Flawless Sacred Living Space</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#EAD8C0] max-w-2xl mx-auto leading-relaxed">
            From initial VR sketches to factory laser-cutting and on-time white-glove handover, experience a seamless interior design journey with total transparency.
          </p>
        </div>
      </section>

      {/* 5-Step Deep Dive Section */}
      <section className="py-20 sm:py-28 bg-[#FEFAF6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {DETAILED_STEPS.map((s, idx) => {
              const IconComponent = s.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#FEFAF6] rounded-3xl p-8 sm:p-12 border border-[#D1BB9E]/60 shadow-lg hover:shadow-2xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-[#A79277]"
                >
                  {/* Left Column: Step & Description */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-serif-luxury font-black text-4xl sm:text-5xl text-[#A79277]">
                        {s.step}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#EAD8C0] text-[#2C221E] text-xs font-bold uppercase tracking-wider border border-[#D1BB9E]">
                        {s.tagline}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#2C221E] mb-3">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#57483E] leading-relaxed mb-6">
                      {s.desc}
                    </p>

                    <div className="space-y-2">
                      <div className="text-xs uppercase font-bold text-[#A79277] tracking-wider mb-1">
                        Key Phase Deliverables:
                      </div>
                      {s.deliverables.map((del, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#4A3E38]">
                          <CheckCircle2 className="w-4 h-4 text-[#A79277] flex-shrink-0" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Highlight Card */}
                  <div className="lg:col-span-5 p-6 rounded-2xl bg-[#EAD8C0]/40 border border-[#D1BB9E] flex flex-col justify-between h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#A79277] text-[#FEFAF6] flex items-center justify-center shadow-md">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-[#A79277] bg-[#FEFAF6] px-3 py-1 rounded-full border border-[#D1BB9E]">
                        ⏱ {s.timeframe}
                      </span>
                    </div>

                    <div className="text-xs text-[#57483E] space-y-2">
                      <div className="font-semibold text-[#2C221E]">Architectural Standards:</div>
                      <div>• Overseen by dedicated Senior Project Architect</div>
                      <div>• Daily WhatsApp photo logs & digital sign-offs</div>
                    </div>

                    <button
                      onClick={() => setConsultationOpen(true)}
                      className="mt-6 w-full py-2.5 rounded-xl bg-[#2C221E] text-[#FEFAF6] hover:bg-[#1E1714] text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                    >
                      <span>Book Free Discovery Session</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D1BB9E]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison: Spiritual Home vs Local Contractors */}
      <section className="py-20 bg-[#2C221E] text-[#FEFAF6] border-t border-[#A79277]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A79277]/20 text-[#D1BB9E] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D1BB9E]/30">
              <Award className="w-3.5 h-3.5" /> Why Homeowners Choose Us
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl text-[#FEFAF6]">
              Spiritual Home <span className="gold-gradient-text italic font-normal">vs Traditional Contractors</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#EAD8C0]">
              Discover why over 2,000 families entrusted their home interiors to our architectural atelier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPARISON_POINTS.map((pt, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-[#FEFAF6]/5 border border-[#A79277]/30 backdrop-blur-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-luxury font-bold text-lg text-[#FEFAF6] mb-4 pb-2 border-b border-[#A79277]/20">
                    {pt.parameter}
                  </h3>

                  <div className="mb-4">
                    <div className="text-[11px] uppercase font-bold text-[#D1BB9E] flex items-center gap-1 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A79277]" /> Spiritual Home Solutions
                    </div>
                    <div className="text-xs text-[#FEFAF6] leading-relaxed font-medium">
                      {pt.spiritualHome}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <div className="text-[11px] uppercase font-bold text-[#8C7A75] mb-1">
                      Local Carpenter / Contractor
                    </div>
                    <div className="text-xs text-[#EAD8C0]/70 leading-relaxed">
                      {pt.localCarpenter}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-14 p-8 sm:p-12 rounded-3xl bg-[#A79277] text-[#FEFAF6] flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div>
              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#FEFAF6]">
                Ready to begin your 45-day luxury journey?
              </h3>
              <p className="text-xs sm:text-sm text-[#FEFAF6]/90 mt-1 max-w-xl">
                Get paired with an award-winning senior interior designer. Zero obligation, 100% complimentary initial concept session.
              </p>
            </div>
            <button
              onClick={() => setConsultationOpen(true)}
              className="px-8 py-3.5 rounded-full bg-[#2C221E] text-[#FEFAF6] hover:bg-[#1E1714] font-bold text-xs sm:text-sm transition-all shadow-lg active:scale-95 flex items-center gap-2 cursor-pointer flex-shrink-0 border border-[#FEFAF6]/20"
            >
              <Sparkles className="w-4 h-4 text-[#D1BB9E]" />
              <span>Book Step 1 Session</span>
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
