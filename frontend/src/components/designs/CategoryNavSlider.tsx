'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORY_NAV_ITEMS } from '@/lib/categoriesData';

interface CategoryNavSliderProps {
  activeSlug: string;
  onSelectCategory: (slug: string) => void;
}

export const CategoryNavSlider: React.FC<CategoryNavSliderProps> = ({
  activeSlug,
  onSelectCategory,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 280;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="sticky top-[72px] md:top-[88px] z-30 bg-[#F9FAF7]/95 backdrop-blur-md border-b border-[#8DB633]/20 shadow-xs">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-1 sm:px-6 relative flex items-center">
        {/* Left Scroll Arrow (Desktop only) */}
        <button
          onClick={() => handleScroll('left')}
          aria-label="Scroll categories left"
          className="hidden sm:flex absolute left-1 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-[#8DB633]/30 shadow-md items-center justify-center text-[#23272A] hover:bg-[#F0F5E5] transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Scrollable Categories Track */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-none py-3 px-2 sm:px-10 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CATEGORY_NAV_ITEMS.map((item) => {
            const isActive = activeSlug === item.slug;
            return (
              <button
                key={item.id}
                onClick={() => onSelectCategory(item.slug)}
                className={`whitespace-nowrap px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 flex-shrink-0 ${
                  isActive
                    ? 'bg-white text-[#8DB633] border-2 border-[#8DB633] shadow-sm font-bold scale-[1.02]'
                    : 'bg-[#F0F5E5]/60 text-[#525D54] hover:bg-[#F0F5E5] hover:text-[#23272A] border border-transparent'
                }`}
              >
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right Scroll Arrow (Desktop only) */}
        <button
          onClick={() => handleScroll('right')}
          aria-label="Scroll categories right"
          className="hidden sm:flex absolute right-1 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-[#8DB633]/30 shadow-md items-center justify-center text-[#23272A] hover:bg-[#F0F5E5] transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
