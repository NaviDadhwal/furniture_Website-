'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Eye } from 'lucide-react';
import { MAJOR_CATEGORIES, CategoryData } from '@/lib/categoriesData';

interface OfferingsSectionProps {
  onOpenConsultation: () => void;
}

interface CategoryRowProps {
  category: CategoryData;
  onOpenConsultation: () => void;
}

const CategoryRow: React.FC<CategoryRowProps> = ({ category }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 420;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="py-6 sm:py-8 border-b border-[#8DB633]/25 last:border-b-0">
      {/* Category Row Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div>
          <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#23272A] tracking-tight">
            {category.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#525D54] mt-0.5 hidden sm:block">
            {category.tagline}
          </p>
        </div>
        <Link
          href={`/designs/${category.slug}`}
          className="text-xs sm:text-sm font-bold text-[#8DB633] hover:text-[#759C20] hover:underline flex items-center gap-1 transition-colors group flex-shrink-0"
        >
          <span>See All {category.shortTitle}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Horizontal Canvas Carousel Container with Left/Right Navigation Arrows */}
      <div className="relative group/carousel">
        {/* Left Arrow Button */}
        <button
          onClick={() => scroll('left')}
          className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#F9FAF7]/95 hover:bg-[#8DB633] text-[#23272A] hover:text-white border border-[#8DB633]/40 shadow-xl flex items-center justify-center transition-all opacity-90 hover:opacity-100 hover:scale-105 cursor-pointer backdrop-blur-md"
          aria-label={`Scroll ${category.title} left`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Scrollable Row with True Canvas-Type Framed Cards */}
        <div
          ref={scrollRef}
          className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto pb-4 pt-1 px-1 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {(category.previewImages || []).map((item, idx) => (
            <Link
              key={idx}
              href={`/designs/${category.slug}`}
              className="flex-shrink-0 w-[280px] sm:w-[340px] lg:w-[380px] xl:w-[410px] snap-start group/card block cursor-pointer"
            >
              {/* Canvas Frame Card */}
              <div className="h-full bg-white rounded-2xl sm:rounded-3xl border border-[#8DB633]/30 shadow-sm hover:shadow-xl hover:border-[#8DB633] transition-all duration-300 p-2.5 sm:p-3 flex flex-col justify-between hover:-translate-y-1">
                
                {/* Canvas Photo Box with 4:3 Aspect Ratio so full bed/furniture fits */}
                <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F0F5E5]/60">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover/card:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Gradient Scrim on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#23272A]/70 via-transparent to-black/10 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
                  
                  {/* Floating Top Tag */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#23272A]/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-[#8DB633]/40 flex items-center gap-1 shadow-sm">
                    <Sparkles className="w-2.5 h-2.5 text-[#8DB633]" />
                    <span>Bespoke Design</span>
                  </div>

                  {/* Hover "Explore" Pill */}
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#8DB633] text-white text-xs font-semibold shadow-lg opacity-0 group-hover/card:opacity-100 transition-all duration-300 translate-y-2 group-hover/card:translate-y-0 flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </div>
                </div>

                {/* Canvas Bottom Title & Metadata Bar */}
                <div className="pt-3 pb-1 px-1.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-[10px] sm:text-[11px] font-bold text-[#8DB633] uppercase tracking-wider truncate">
                      {item.subTitle}
                    </span>
                    <span className="text-[10px] font-semibold text-[#6E7A71] flex-shrink-0">
                      {category.shortTitle}
                    </span>
                  </div>
                  <h4 className="font-serif-luxury font-bold text-base sm:text-lg text-[#23272A] group-hover/card:text-[#8DB633] transition-colors leading-snug line-clamp-1">
                    {item.title}
                  </h4>
                </div>

              </div>
            </Link>
          ))}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={() => scroll('right')}
          className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#F9FAF7]/95 hover:bg-[#8DB633] text-[#23272A] hover:text-white border border-[#8DB633]/40 shadow-xl flex items-center justify-center transition-all opacity-90 hover:opacity-100 hover:scale-105 cursor-pointer backdrop-blur-md"
          aria-label={`Scroll ${category.title} right`}
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export const OfferingsSection: React.FC<OfferingsSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="offerings" className="py-14 sm:py-20 bg-[#F9FAF7] w-full">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Main Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-5 border-b border-[#8DB633]/30 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F0F5E5] text-[#8DB633] text-xs font-bold uppercase tracking-wider mb-2.5 border border-[#8DB633]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#8DB633]" /> End-to-End Architectural Solutions
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#23272A] tracking-tight">
              Explore By Room & Category
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-[#525D54] max-w-2xl">
              Browse curated luxury collections for modular kitchens, master wardrobes, living sanctuaries, bathrooms, bedrooms, and sacred pooja mandirs.
            </p>
          </div>

          <Link
            href="/designs"
            className="self-start md:self-end px-5 py-2.5 rounded-full bg-[#23272A] hover:bg-[#8DB633] text-white text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-sm"
          >
            <span>View Complete Lookbook</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Rows */}
        <div className="space-y-2">
          {MAJOR_CATEGORIES.map((category) => (
            <CategoryRow
              key={category.slug}
              category={category}
              onOpenConsultation={onOpenConsultation}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
