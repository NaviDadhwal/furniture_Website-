'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Compass,
  ShieldCheck,
  Clock,
  CheckCircle2,
  ArrowRight,
  Calculator,
  Award,
  Layers,
  HeartHandshake,
} from 'lucide-react';

interface BrandIntroSectionProps {
  onOpenConsultation: () => void;
}

export const BrandIntroSection: React.FC<BrandIntroSectionProps> = ({ onOpenConsultation }) => {
  const pillars = [
    {
      icon: Compass,
      title: 'Sacred Harmony & Vastu',
      tagline: 'Energy-Balanced Living',
      description:
        'Harmonizing ancient spatial wisdom with contemporary aesthetics to ensure natural luminescence, positive energy flow, and serene daily living.',
      highlight: 'Calibrated layouts for holistic well-being',
    },
    {
      icon: Layers,
      title: 'German Precision Craft',
      tagline: 'Factory-Finished Engineering',
      description:
        'State-of-the-art modular joinery with 0.1mm micro-tolerance, premium European soft-close hardware, and pristine edge-banding.',
      highlight: 'Blum & Hettich certified fittings',
    },
    {
      icon: Clock,
      title: '45-Day Handover Guarantee',
      tagline: 'Predictable & Punctual',
      description:
        'A seamless turnkey journey with dedicated project leadership, real-time milestone tracking, and strict move-in commitments.',
      highlight: 'Zero delays with daily site updates',
    },
    {
      icon: ShieldCheck,
      title: '10-Year Assured Warranty',
      tagline: 'Enduring Quality',
      description:
        'BWP-grade marine ply, anti-termite treatment, and anti-scratch laminates crafted to sustain generations of family memories.',
      highlight: '100% replacement protection guarantee',
    },
  ];

  const stats = [
    { value: '2,000+', label: 'Homes Crafted', sub: 'Across top prime residences' },
    { value: '45 Days', label: 'Guaranteed Handover', sub: 'From design freeze' },
    { value: '10 Years', label: 'Material Warranty', sub: 'Comprehensive coverage' },
    { value: '100%', label: 'Transparent Pricing', sub: 'Zero hidden surprises' },
  ];

  return (
    <section
      id="brand-intro"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FAFAF8] text-[#1E2224] overflow-hidden border-b border-neutral-200/80"
    >
      {/* Subtle Background Geometry */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7A9E2D]/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7A9E2D]/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          {/* Brand Tag Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7A9E2D]/10 border border-[#7A9E2D]/20 text-[#5B7B22] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#7A9E2D]" />
            <span>Spiritual Home Solutions</span>
          </div>

          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight leading-[1.2]">
            Where Sacred Harmony Meets <span className="italic font-normal text-[#7A9E2D]">Modern Precision</span>
          </h2>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-[#5A625C] leading-relaxed font-light">
            We believe a home is far more than an aesthetic composition—it is a personal sanctuary.
            At <strong className="font-semibold text-[#181B1D]">Spiritual Home Solutions</strong>, we combine
            timeless Vastu-aligned spatial harmony with European modular precision to design spaces that nurture peace,
            elevate everyday living, and endure for a lifetime.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 sm:mb-20">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group relative p-6 sm:p-7 rounded-3xl bg-white border border-neutral-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#F5F7F0] text-[#7A9E2D] group-hover:bg-[#7A9E2D] group-hover:text-white transition-colors flex items-center justify-center mb-5 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#7A9E2D] mb-1">
                    {pillar.tagline}
                  </div>

                  <h3 className="font-serif-luxury font-bold text-xl text-[#181B1D] mb-2.5">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-[#5A625C] leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-neutral-100 flex items-center gap-1.5 text-xs font-semibold text-[#384232]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#7A9E2D] flex-shrink-0" />
                  <span>{pillar.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Stats Strip */}
        <div className="rounded-3xl bg-gradient-to-r from-[#181B1D] via-[#23272A] to-[#181B1D] text-white p-8 sm:p-10 shadow-2xl border border-white/10 mb-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {stats.map((stat, i) => (
              <div key={i} className={`pt-4 lg:pt-0 ${i === 0 ? '' : 'sm:px-4'}`}>
                <div className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm sm:text-base font-semibold text-white/90">
                  {stat.label}
                </div>
                <div className="text-xs text-white/60 mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Narrative & Action Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-[#F5F7F0] border border-[#E6E8E3]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#7A9E2D]/15 text-[#7A9E2D] flex items-center justify-center flex-shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#181B1D]">
                Ready to transform your sanctuary?
              </h4>
              <p className="text-xs sm:text-sm text-[#5A625C]">
                Get personalized 3D designs, precise BOQ estimations, and dedicated interior architect guidance.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto flex-shrink-0">
            <Link
              href="/cost-estimator"
              className="flex-1 sm:flex-none px-5 py-3 rounded-full bg-white text-[#181B1D] hover:bg-neutral-100 border border-neutral-300 font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Calculator className="w-4 h-4 text-[#7A9E2D]" />
              <span>Cost Calculator</span>
            </Link>

            <button
              onClick={onOpenConsultation}
              className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-semibold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
