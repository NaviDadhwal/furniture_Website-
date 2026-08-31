'use client';

import React, { useState } from 'react';
import { END_TO_END_SOLUTIONS } from '@/lib/constants';
import { Sparkles, Check, ArrowRight, Layers, Utensils, DoorClosed, Armchair, BedDouble, Flame, SunMedium } from 'lucide-react';

interface SolutionsSectionProps {
  onOpenConsultation: () => void;
}

const DOODLE_ICONS: Record<string, React.ElementType> = {
  kitchens: Utensils,
  wardrobes: DoorClosed,
  living: Armchair,
  'space-saving': BedDouble,
  pooja: Flame,
  'ceilings-lighting': SunMedium,
};

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onOpenConsultation }) => {
  const [activeCategory, setActiveCategory] = useState<string>(END_TO_END_SOLUTIONS[0].id);

  const currentSolution = END_TO_END_SOLUTIONS.find((s) => s.id === activeCategory) || END_TO_END_SOLUTIONS[0];

  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider mb-3 border border-neutral-200">
            <Layers className="w-3.5 h-3.5 text-[#7A9E2D]" /> Full Spectrum Capabilities
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight">
            End-to-End <span className="italic font-normal">Interior Solutions</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A625C] leading-relaxed">
            Every millimeter planned, manufactured in our precision factory, and installed with surgical care.
          </p>
        </div>

        {/* Category Pill Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {END_TO_END_SOLUTIONS.map((sol) => {
            const Icon = DOODLE_ICONS[sol.id] || Sparkles;
            const isActive = activeCategory === sol.id;
            return (
              <button
                key={sol.id}
                onClick={() => setActiveCategory(sol.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#181B1D] text-white shadow-md scale-105 border border-black/10'
                    : 'bg-white text-[#23272A] border border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{sol.title}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Solution Showcase Card */}
        <div className="bg-white rounded-3xl sm:rounded-[2.5rem] shadow-lg border border-neutral-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left Visual */}
          <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto min-h-[380px] bg-neutral-900 overflow-hidden">
            <img
              src={currentSolution.image}
              alt={currentSolution.title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />
            <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-xs font-bold text-[#181B1D] shadow-md border border-black/5">
              {currentSolution.count}
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase font-semibold text-white/80 tracking-widest block mb-1">
                {currentSolution.tagline}
              </span>
              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
                {currentSolution.title}
              </h3>
            </div>
          </div>

          {/* Right Details */}
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#5A625C] mb-2">
                Bespoke Engineering
              </div>
              <h4 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#181B1D] mb-3">
                {currentSolution.title}
              </h4>
              <p className="text-sm text-[#5A625C] leading-relaxed mb-6">
                {currentSolution.desc}
              </p>

              {/* Key Features list */}
              <div className="space-y-3 mb-8">
                <div className="text-xs font-bold text-[#181B1D] uppercase tracking-wider">
                  Highlights Included
                </div>
                {currentSolution.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#3A4145]">
                    <div className="w-5 h-5 rounded-full bg-neutral-100 text-[#181B1D] flex items-center justify-center flex-shrink-0 border border-neutral-200">
                      <Check className="w-3 h-3 text-[#7A9E2D]" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto flex-1 py-3.5 rounded-full bg-[#181B1D] text-white font-semibold text-xs sm:text-sm hover:bg-[#7A9E2D] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer border border-white/10"
              >
                <Sparkles className="w-4 h-4 text-[#C8DC89]" />
                <span>Customize {currentSolution.title}</span>
              </button>
              <a
                href="#calculator"
                className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-neutral-100 text-[#181B1D] font-semibold text-xs sm:text-sm hover:bg-neutral-200 transition-all border border-neutral-200 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Calculate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
