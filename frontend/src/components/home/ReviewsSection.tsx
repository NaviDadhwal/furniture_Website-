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
    <section className="py-20 sm:py-28 bg-[#F9FAF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Luxury Quote Banner */}
        <div className="mb-20 p-8 sm:p-14 rounded-3xl bg-[#23272A] text-white relative overflow-hidden shadow-2xl text-center border border-[#8DB633]/30">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#8DB633]/15 rounded-full blur-2xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#8DB633]/20 text-[#C8DC89] text-xs font-bold uppercase tracking-widest mb-4 border border-[#8DB633]/30">
            <Sparkles className="w-3.5 h-3.5" /> The Spiritual Home Philosophy
          </div>

          <blockquote className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-normal leading-tight max-w-3xl mx-auto italic text-white">
            &ldquo;Once you design with Spiritual Home Solutions, you never say goodbye to perfection.&rdquo;
          </blockquote>

          <p className="mt-4 text-xs sm:text-sm text-[#E5EED3]/80 max-w-xl mx-auto font-light">
            Every home we craft becomes a permanent sanctuary built with German engineering, Vastu alignment, and generational durability.
          </p>
        </div>

        {/* Homeowner Reviews Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F5E5] text-[#8DB633] text-xs font-bold uppercase tracking-wider mb-3 border border-[#8DB633]/30">
            <Star className="w-3.5 h-3.5 text-[#8DB633] fill-[#8DB633]" /> Verified Homeowners
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#23272A] tracking-tight">
            Stories From <span className="italic font-normal text-[#8DB633]">Our Families</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#525D54] leading-relaxed">
            Rated 4.9/5 across 2,000+ luxury apartments, penthouses, and villas.
          </p>
        </div>

        {/* Featured Testimonial Carousel */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl sm:rounded-[2.5rem] shadow-xl border border-[#8DB633]/30 p-8 sm:p-14 relative">
          <Quote className="w-12 h-12 text-[#8DB633]/20 absolute top-8 right-8 pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* User Avatar */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-[#F0F5E5] shadow-md flex-shrink-0">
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
                  <Star key={i} className="w-4 h-4 text-[#8DB633] fill-[#8DB633]" />
                ))}
              </div>

              {/* Quote */}
              <p className="font-serif-luxury text-base sm:text-xl text-[#23272A] leading-relaxed italic mb-6">
                &ldquo;{activeReview.quote}&rdquo;
              </p>

              {/* Author details */}
              <div>
                <h4 className="font-bold text-base text-[#23272A] flex items-center justify-center md:justify-start gap-2">
                  <span>{activeReview.name}</span>
                  {activeReview.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8DB633] bg-[#F0F5E5] px-2 py-0.5 rounded-full border border-[#8DB633]/30">
                      <CheckCircle2 className="w-3 h-3 text-[#8DB633]" /> Verified Homeowner
                    </span>
                  )}
                </h4>
                <div className="text-xs text-[#6E7A71] mt-1">
                  {activeReview.property} • {activeReview.city} • Led by {activeReview.designer}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-8 pt-6 border-t border-[#E1E8DC] flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === i ? 'w-8 bg-[#8DB633]' : 'w-2 bg-[#D6E4BE]'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-[#F0F5E5] hover:bg-[#8DB633] text-[#23272A] hover:text-white border border-[#8DB633]/30 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-[#F0F5E5] hover:bg-[#8DB633] text-[#23272A] hover:text-white border border-[#8DB633]/30 flex items-center justify-center transition-colors cursor-pointer"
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
