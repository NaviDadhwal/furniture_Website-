'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Calculator, ShieldCheck, ArrowRight, Star, Award, CheckCircle2, Play } from 'lucide-react';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onOpenStudioVisit: () => void;
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85',
    title: 'Sanctuaries of Modern Elegance',
    subtitle: 'Where timeless Italian craftsmanship meets sacred harmonious architecture.',
    tag: 'Bespoke Luxury Interiors',
  },
  {
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=2000&q=85',
    title: 'Precision Modular Kitchens',
    subtitle: 'German Blum motion hardware, marine-grade core, and anti-scratch PU surfaces.',
    tag: 'German Engineering',
  },
  {
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85',
    title: 'Master Suites & Walk-In Closets',
    subtitle: 'Floor-to-ceiling tinted glass profiles, sensor LED illumination, and acoustic comfort.',
    tag: 'Architectural Craftsmanship',
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenConsultation, onOpenStudioVisit }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#1A1210]">
      {/* Background Image Carousel with Overlay */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === idx ? 'opacity-50 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Cinematic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#140E0C] via-[#140E0C]/60 to-[#140E0C]/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#140E0C]/80 via-transparent to-[#140E0C]/80" />

      {/* Content Container */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10">
        {/* Floating Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#DFBA73] text-xs font-semibold uppercase tracking-widest mb-6 animate-float">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{HERO_SLIDES[currentSlide].tag}</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif-luxury font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight max-w-4xl mx-auto text-[#FAF5ED]">
          Crafting <span className="gold-gradient-text italic font-normal">Sacred Sanctuaries</span> & Timeless Homes
        </h1>

        {/* Hero Subtitle */}
        <p className="mt-5 text-sm sm:text-base md:text-lg text-[#E5DCD6] max-w-2xl mx-auto leading-relaxed font-light">
          {HERO_SLIDES[currentSlide].subtitle}
        </p>

        {/* Dual Primary Action Buttons (Livspace/Bonito Inspired) */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto">
          <a
            href="#calculator"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#DFBA73] text-[#2C1814] hover:bg-[#C5A059] font-bold text-sm transition-all shadow-[0_8px_24px_rgba(223,186,115,0.3)] hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-[#2C1814]" />
            <span>Calculate Interior Cost</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md font-semibold text-sm transition-all border border-white/30 hover:border-white/50 active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-[#DFBA73]" />
            <span>Book Free Consultation</span>
          </button>
        </div>

        {/* Trust Badges Strip */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-[#54211B] text-[#DFBA73] flex items-center justify-center flex-shrink-0 font-bold text-xs">
              45D
            </div>
            <div>
              <div className="text-xs font-bold text-white">45-Day Handover</div>
              <div className="text-[10px] text-[#A89893]">Move-in guarantee</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-[#54211B] text-[#DFBA73] flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">10-Year Warranty</div>
              <div className="text-[10px] text-[#A89893]">100% Flat protection</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-[#54211B] text-[#DFBA73] flex items-center justify-center flex-shrink-0">
              <Star className="w-4 h-4 fill-[#DFBA73]" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">4.9 / 5 Rating</div>
              <div className="text-[10px] text-[#A89893]">2,000+ Happy families</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-[#54211B] text-[#DFBA73] flex items-center justify-center flex-shrink-0 font-bold text-xs">
              0%
            </div>
            <div>
              <div className="text-xs font-bold text-white">Zero Hidden Costs</div>
              <div className="text-[10px] text-[#A89893]">Fixed transparent BOQ</div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                currentSlide === i ? 'w-8 bg-[#DFBA73]' : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
