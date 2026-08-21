'use client';

import React, { useState } from 'react';
import { TESTIMONIALS } from '@/lib/constants';
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((curr) => (curr === 0 ? TESTIMONIALS.length - 1 : curr - 1));
  const next = () => setActiveIndex((curr) => (curr === TESTIMONIALS.length - 1 ? 0 : curr + 1));

  const activeReview = TESTIMONIALS[activeIndex];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Luxury Quote Banner (as requested in PRD: "once you buy never say good bye") */}
        <div className="mb-20 p-8 sm:p-14 rounded-3xl bg-[#54211B] text-[#FBF3DC] relative overflow-hidden shadow-2xl text-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#DFBA73]/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#DFBA73]/20 text-[#DFBA73] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> The Spiritual Home Philosophy
          </div>

          <blockquote className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-normal leading-tight max-w-3xl mx-auto italic text-white">
            "Once you design with Spiritual Home, you never say goodbye to perfection."
          </blockquote>

          <p className="mt-4 text-xs sm:text-sm text-[#E5DCD6] max-w-xl mx-auto font-light">
            Every home we craft becomes a permanent sanctuary built with German engineering, Vastu alignment, and generational durability.
          </p>
        </div>

        {/* Homeowner Reviews Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#54211B]/10 text-[#54211B] text-xs font-bold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 text-[#C5A059] fill-[#C5A059]" /> Verified Homeowners
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2B1B18] tracking-tight">
            Stories From <span className="italic font-normal text-[#C85038]">Our Families</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6E5A54] leading-relaxed">
            Rated 4.9/5 across 2,000+ luxury apartments, penthouses, and villas.
          </p>
        </div>

        {/* Featured Testimonial Carousel */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl sm:rounded-[2.5rem] shadow-xl border border-[#E8DFD8] p-8 sm:p-14 relative">
          <Quote className="w-12 h-12 text-[#DFBA73]/30 absolute top-8 right-8 pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* User Avatar */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-[#F5EFEB] shadow-md flex-shrink-0">
              <img
                src={activeReview.image}
                alt={activeReview.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              {/* Stars */}
              <div className="flex items-center justify-center md:justify-start gap-1 mb-3">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#DFBA73] fill-[#DFBA73]" />
                ))}
              </div>

              {/* Quote */}
              <p className="font-serif-luxury text-base sm:text-xl text-[#3A2A26] leading-relaxed italic mb-6">
                "{activeReview.quote}"
              </p>

              {/* Author details */}
              <div>
                <h4 className="font-bold text-base text-[#54211B] flex items-center justify-center md:justify-start gap-2">
                  <span>{activeReview.name}</span>
                  {activeReview.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified Homeowner
                    </span>
                  )}
                </h4>
                <div className="text-xs text-[#8C7A75] mt-1">
                  {activeReview.property} • {activeReview.city} • Led by {activeReview.designer}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-8 pt-6 border-t border-[#F2ECE4] flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    activeIndex === i ? 'w-8 bg-[#54211B]' : 'w-2 bg-[#D5C7BD]'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-[#FAF8F5] hover:bg-[#54211B] text-[#54211B] hover:text-white border border-[#E2D5CC] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-[#FAF8F5] hover:bg-[#54211B] text-[#54211B] hover:text-white border border-[#E2D5CC] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
