'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { FullCalculator } from '@/components/calculator/FullCalculator';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { Calculator, ShieldCheck, CheckCircle2, Clock, HelpCircle, FileSpreadsheet, Lock } from 'lucide-react';

const TIER_COMPARISONS = [
  {
    feature: 'Core Cabinet Material',
    essential: 'Commercial HDMR / BWP',
    premium: 'Boiling Waterproof (BWP) Ply',
    luxury: '100% Calibrated Marine Plywood (IS 710)',
    bespoke: 'European Birch Plywood & Hardwood Teak',
  },
  {
    feature: 'Shutter Exterior Finish',
    essential: 'Anti-Scratch Laminate (1mm)',
    premium: 'High-Gloss Acrylic / Super-Matte',
    luxury: 'Anti-Fingerprint PU & Fluted Glass',
    bespoke: 'Bookmatched Italian Veneer & Metal Inlay',
  },
  {
    feature: 'Hinges & Hardware',
    essential: 'Standard Soft-Close Runners',
    premium: 'Hettich Sensys Soft-Close',
    luxury: 'Blum Servo-Drive Motion Systems',
    bespoke: 'Blum Tip-On & Legrabox Titanium Drawers',
  },
  {
    feature: 'Kitchen Countertop',
    essential: 'Jet Black Granite (18mm)',
    premium: 'Engineered Quartz (15mm)',
    luxury: 'Stain-Proof Calacatta Quartz (18mm)',
    bespoke: 'Imported Italian Statuario Sintered Stone',
  },
  {
    feature: 'Wall Panelling & Millwork',
    essential: 'Matte Laminate Panelling',
    premium: 'Fluted Charcoal / Teak Louvers',
    luxury: 'Acoustic Slats & Backlit Mirror Panelling',
    bespoke: 'Bookmatched Italian Veneer & Brass Inlays',
  },
  {
    feature: 'Warranty & Handover',
    essential: '5-Year Warranty',
    premium: '5-Year Warranty • 45-Day Handover',
    luxury: '5-Year Warranty • 45-Day Rent Guarantee',
    bespoke: 'Lifetime Support • Dedicated Site Architect',
  },
];

export default function CostEstimatorPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#F9FAF7] text-[#23272A]">
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Hero Header */}
      <section className="pt-36 sm:pt-44 pb-12 bg-gradient-to-b from-[#181B1D] via-[#23272A] to-[#181B1D] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#7A9E2D]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#C8DC89]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest mb-4 border border-white/15 shadow-sm">
            <Calculator className="w-3.5 h-3.5 text-[#C8DC89]" /> Transparent Price Intelligence
          </div>
          <h1 className="font-serif-luxury font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight max-w-4xl mx-auto leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
            Instant Interior Cost Estimator <br />
            <span className="text-[#C8DC89] italic font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">Accurate Itemized BOQ in 60 Seconds</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-neutral-200 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-sm">
            Configure your property size, pick specific rooms, choose luxury material tiers, and get an instantaneous itemized price forecast backed by our zero-hidden-costs guarantee.
          </p>

          <div className="mt-8 flex items-center justify-center gap-3 sm:gap-6 text-xs text-white/90 flex-wrap">
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm shadow-xs">
              <Lock className="w-3.5 h-3.5 text-[#C8DC89]" /> 100% Fixed Price Assurance
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm shadow-xs">
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#C8DC89]" /> Itemized Material Breakdown
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C8DC89]" /> No Hidden Contractor Surcharges
            </span>
          </div>
        </div>
      </section>

      {/* Main Interactive Wizard */}
      <div className="-mt-6 relative z-20">
        <FullCalculator onOpenConsultation={() => setConsultationOpen(true)} />
      </div>

      {/* Luxury Tiers Comparison Table */}
      <section className="py-20 bg-neutral-100/70 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider mb-3 border border-neutral-200">
              <HelpCircle className="w-3.5 h-3.5 text-[#7A9E2D]" /> Specification Breakdown
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl text-[#181B1D]">
              Compare What's Included in <span className="text-[#7A9E2D] italic font-normal">Each Luxury Tier</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#5A625C]">
              Every tier adheres to strict architectural manufacturing standards. Choose the level that matches your design aspirations.
            </p>
            <div className="sm:hidden mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-neutral-200 text-[11px] font-semibold text-[#181B1D]">
              <span>← Swipe table horizontally to compare tiers →</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-neutral-200 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#181B1D] text-white text-xs uppercase tracking-wider">
                    <th className="p-4 sm:p-5 font-serif-luxury text-xs sm:text-sm">Specification</th>
                    <th className="p-4 sm:p-5 font-serif-luxury text-xs sm:text-sm text-[#C8DC89]">Essential</th>
                    <th className="p-4 sm:p-5 font-serif-luxury text-xs sm:text-sm text-[#C8DC89]">Premium</th>
                    <th className="p-4 sm:p-5 font-serif-luxury text-xs sm:text-sm text-white bg-[#23272A]">Luxury (Popular)</th>
                    <th className="p-4 sm:p-5 font-serif-luxury text-xs sm:text-sm text-[#C8DC89]">Bespoke Ultra</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-xs sm:text-sm text-[#3A4145]">
                  {TIER_COMPARISONS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50 transition-colors">
                      <td className="p-4 sm:p-5 font-semibold text-[#181B1D]">{row.feature}</td>
                      <td className="p-4 sm:p-5 text-[#5A625C]">{row.essential}</td>
                      <td className="p-4 sm:p-5 text-[#5A625C]">{row.premium}</td>
                      <td className="p-4 sm:p-5 font-medium text-[#181B1D] bg-neutral-50">{row.luxury}</td>
                      <td className="p-4 sm:p-5 text-[#5A625C]">{row.bespoke}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pricing Guarantee Cards */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-[#7A9E2D] flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="font-serif-luxury font-bold text-lg text-[#181B1D] mb-2">Zero Price Revision Guarantee</h3>
                <p className="text-xs text-[#5A625C] leading-relaxed">
                  Once your 3D design and BOQ are signed, the final price is locked. No surprise escalation mid-project.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-200 text-xs font-semibold text-[#7A9E2D] flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> 100% Contractual Protection
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-[#7A9E2D] flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="font-serif-luxury font-bold text-lg text-[#181B1D] mb-2">45-Day Handover Or We Pay Rent</h3>
                <p className="text-xs text-[#5A625C] leading-relaxed">
                  If we fail to hand over your modular interior on time, we credit ₹1,000 per day of delay directly into your bank account.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-200 text-xs font-semibold text-[#7A9E2D] flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Penalty Clause Assured
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-[#7A9E2D] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif-luxury font-bold text-lg text-[#181B1D] mb-2">5-Year Comprehensive Warranty</h3>
                <p className="text-xs text-[#5A625C] leading-relaxed">
                  Covers all structural core woodwork, termite damage, hinge failure, and drawer runner mechanics for 5 full years.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-200 text-xs font-semibold text-[#7A9E2D] flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Free Annual Health Check
              </div>
            </div>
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
