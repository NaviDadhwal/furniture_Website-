'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, Sparkles, Flame, Check, Plus } from 'lucide-react';
import { LookbookDesignItem } from '@/lib/categoriesData';
import { useDesignSelection } from '@/context/DesignSelectionContext';

interface TrendingCarouselProps {
  categoryTitle: string;
  items: LookbookDesignItem[];
  onOpenConsultation: () => void;
}

export const TrendingCarousel: React.FC<TrendingCarouselProps> = ({
  categoryTitle,
  items,
  onOpenConsultation,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isDesignSelected, toggleDesign, addDesign } = useDesignSelection();

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 360;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <section className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 py-6 border-b border-neutral-200">
      {/* Section Header with Controls */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-amber-50 text-amber-600">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            </span>
            <h2 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#181B1D] tracking-tight">
              Top Trending {categoryTitle}
            </h2>
          </div>
          <p className="text-xs text-[#6E7A71] mt-0.5">
            Most popular design concepts chosen by homeowners this month
          </p>
        </div>

        {/* Carousel Arrow Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleScroll('left')}
            aria-label="Scroll trending left"
            className="w-8 h-8 rounded-full bg-white border border-neutral-200 shadow-sm flex items-center justify-center text-[#181B1D] hover:bg-neutral-100 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            aria-label="Scroll trending right"
            className="w-8 h-8 rounded-full bg-white border border-neutral-200 shadow-sm flex items-center justify-center text-[#181B1D] hover:bg-neutral-100 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Cards Track */}
      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-none pb-4 scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((item) => {
          const isSelected = isDesignSelected(item.id || item.title);

          const handleToggle = (e: React.MouseEvent) => {
            e.stopPropagation();
            toggleDesign({
              productId: item.id,
              id: item.id,
              title: item.title,
              category: item.styleTag,
              priceEst: item.priceEst,
              image: item.image,
              dimensions: item.dimensions,
              styleTag: item.styleTag,
            });
          };

          const handleGetQuote = () => {
            addDesign({
              productId: item.id,
              id: item.id,
              title: item.title,
              category: item.styleTag,
              priceEst: item.priceEst,
              image: item.image,
              dimensions: item.dimensions,
              styleTag: item.styleTag,
            });
            onOpenConsultation();
          };

          return (
            <div
              key={item.id}
              className={`w-[280px] sm:w-[320px] md:w-[340px] flex-shrink-0 bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col group ${
                isSelected
                  ? 'border-[#181B1D] ring-2 ring-black/20 shadow-lg'
                  : 'border-neutral-200 shadow-2xs hover:shadow-xl hover:border-neutral-300'
              }`}
            >
              {/* Card Image with Badges & Wishlist Heart */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Trending Fire Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-xs text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 border border-white/10">
                  <Flame className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>Trending</span>
                </div>

                {/* Wishlist Heart / Shortlist Toggle */}
                <button
                  onClick={handleToggle}
                  aria-label={isSelected ? 'Remove from estimate' : 'Add to estimate'}
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md ${
                    isSelected
                      ? 'bg-rose-600 text-white scale-105'
                      : 'bg-white/90 text-[#181B1D] hover:bg-white hover:scale-105'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isSelected ? 'fill-white' : ''}`} />
                </button>

                {/* Bottom Dimension Pill */}
                {item.dimensions && (
                  <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-xs text-white text-[11px] font-semibold">
                    {item.dimensions}
                  </div>
                )}
              </div>

              {/* Card Details */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-[11px] font-bold text-[#5A625C] uppercase tracking-wider mb-1">
                    {item.styleTag}
                  </div>
                  <h3 className="font-serif-luxury font-bold text-sm sm:text-base text-[#181B1D] leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {item.tags?.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-neutral-100 text-[#5A625C] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Row */}
                <div className="pt-2 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-[#6E7A71] block">Est. Pricing</span>
                    <span className="text-xs font-bold text-[#181B1D]">{item.priceEst}</span>
                  </div>

                  <button
                    onClick={handleGetQuote}
                    className="px-3.5 py-1.5 rounded-full bg-[#181B1D] hover:bg-[#7A9E2D] text-white text-xs font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer active:scale-95 border border-white/10"
                  >
                    <Sparkles className="w-3 h-3 text-[#C8DC89]" />
                    <span>Get Quote</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
