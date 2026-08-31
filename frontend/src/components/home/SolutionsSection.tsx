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
    <section className="py-20 sm:py-28 bg-[#F9FAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F5E5] text-[#8DB633] text-xs font-bold uppercase tracking-wider mb-3 border border-[#8DB633]/30">
            <Layers className="w-3.5 h-3.5 text-[#8DB633]" /> Full Spectrum Capabilities
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#23272A] tracking-tight">
            End-to-End <span className="italic font-normal text-[#8DB633]">Interior Solutions</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#525D54] leading-relaxed">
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
                    ? 'bg-[#8DB633] text-white shadow-md scale-105 border border-white/20'
                    : 'bg-white text-[#23272A] border border-[#8DB633]/30 hover:bg-[#F0F5E5]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{sol.title}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Solution Showcase Card */}
        <div className="bg-white rounded-3xl sm:rounded-[2.5rem] shadow-xl border border-[#8DB633]/30 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left Visual */}
          <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto min-h-[380px] bg-neutral-900 overflow-hidden">
            <img
              src={currentSolution.image}
              alt={currentSolution.title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#23272A]/85 via-transparent to-[#23272A]/20" />
            <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-xs font-bold text-[#23272A] shadow-md border border-[#8DB633]/40">
              {currentSolution.count}
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs uppercase font-semibold text-[#C8DC89] tracking-widest block mb-1">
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
              <div className="text-xs font-bold uppercase tracking-wider text-[#8DB633] mb-2">
                Bespoke Engineering
              </div>
              <h4 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#23272A] mb-3">
                {currentSolution.title}
              </h4>
              <p className="text-sm text-[#525D54] leading-relaxed mb-6">
                {currentSolution.desc}
              </p>

              {/* Key Features list */}
              <div className="space-y-3 mb-8">
                <div className="text-xs font-bold text-[#23272A] uppercase tracking-wider">
                  Highlights Included
                </div>
                {currentSolution.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#3A4145]">
                    <div className="w-5 h-5 rounded-full bg-[#F0F5E5] text-[#8DB633] flex items-center justify-center flex-shrink-0 border border-[#8DB633]/30">
                      <Check className="w-3 h-3 text-[#8DB633]" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#E1E8DC] flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto flex-1 py-3.5 rounded-full bg-[#8DB633] text-white font-semibold text-xs sm:text-sm hover:bg-[#759C20] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer border border-white/20"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Customize {currentSolution.title}</span>
              </button>
              <a
                href="#calculator"
                className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-[#F0F5E5] text-[#23272A] font-semibold text-xs sm:text-sm hover:bg-[#E1E8DC] transition-all border border-[#8DB633]/30 flex items-center justify-center gap-1.5 cursor-pointer"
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
