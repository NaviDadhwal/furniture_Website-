'use client';

import React, { useState, useMemo } from 'react';
import { Sparkles, SlidersHorizontal, Loader2 } from 'lucide-react';
import { LookbookDesignItem, CategoryData } from '@/lib/categoriesData';
import { LookbookCard } from './LookbookCard';
import {
  BrandPromisePromoCard,
  CalculatorPromoCard,
  LeadGenFormPromoCard,
} from './PromoCards';

interface LookbookGridProps {
  category: CategoryData;
  onOpenConsultation: () => void;
}

export const LookbookGrid: React.FC<LookbookGridProps> = ({
  category,
  onOpenConsultation,
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('All Designs');
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);

  const filterChips = category.filterTags || [
    'All Designs',
    'Minimalist',
    'Contemporary',
    'Luxury',
  ];

  // Raw or derived lookbook items
  const allItems: LookbookDesignItem[] = useMemo(() => {
    if (category.lookbookItems && category.lookbookItems.length > 0) {
      return category.lookbookItems;
    }
    // Fallback if lookbook items not explicitly provided
    return (category.previewImages || []).map((img, idx) => ({
      id: `${category.slug}-item-${idx}`,
      title: img.title,
      dimensions: 'Standard Room Size',
      styleTag: category.shortTitle,
      tags: [category.shortTitle, 'Modern', 'Bespoke'],
      priceEst: category.startingPrice,
      image: img.image,
      likesCount: 120 + idx * 15,
    }));
  }, [category]);

  // Filter items by tag
  const filteredItems = useMemo(() => {
    if (selectedTag === 'All Designs') return allItems;
    return allItems.filter(
      (item) =>
        item.styleTag?.toLowerCase().includes(selectedTag.toLowerCase()) ||
        item.tags?.some((t) => t.toLowerCase().includes(selectedTag.toLowerCase())) ||
        item.title.toLowerCase().includes(selectedTag.toLowerCase())
    );
  }, [allItems, selectedTag]);

  const displayedItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 12);
      setLoadingMore(false);
    }, 350);
  };

  return (
    <section className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 py-8">
      {/* "What Are You Looking For?" Filter Section */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <SlidersHorizontal className="w-4 h-4 text-[#A79277]" />
          <h2 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#2C221E]">
            What are you looking for?
          </h2>
        </div>

        {/* Filter Chips Horizontal Slider */}
        <div
          className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-2 scrollbar-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filterChips.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => {
                  setSelectedTag(tag);
                  setVisibleCount(12);
                }}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex-shrink-0 border ${
                  isSelected
                    ? 'bg-[#2C221E] text-[#FEFAF6] border-[#2C221E] shadow-sm'
                    : 'bg-[#FEFAF6] text-[#57483E] hover:bg-[#EAD8C0]/40 border-[#D1BB9E]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Lookbook Grid with Inset Promo Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {displayedItems.map((item, index) => {
          // Render item
          return (
            <React.Fragment key={item.id}>
              {/* Insert Promo Card 1 at index 2 (Position 3 in 3-col grid) */}
              {index === 2 && (
                <div className="h-full">
                  <LeadGenFormPromoCard categoryTitle={category.title} />
                </div>
              )}

              {/* Design Card */}
              <div className="h-full">
                <LookbookCard
                  item={item}
                  onOpenConsultation={onOpenConsultation}
                />
              </div>

              {/* Insert Promo Card 2 at index 5 (Position 7 in grid) */}
              {index === 5 && (
                <div className="h-full">
                  <BrandPromisePromoCard onOpenConsultation={onOpenConsultation} />
                </div>
              )}

              {/* Insert Promo Card 3 at index 8 (Position 11 in grid) */}
              {index === 8 && (
                <div className="h-full">
                  <CalculatorPromoCard />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* "Load More Design Ideas" Pagination Button */}
      {hasMore && (
        <div className="mt-12 text-center">
          <button
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="px-8 sm:px-10 py-3.5 rounded-full bg-[#FEFAF6] hover:bg-[#EAD8C0]/50 text-[#2C221E] border-2 border-[#A79277] text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-95 cursor-pointer inline-flex items-center gap-2"
          >
            {loadingMore ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#A79277]" />
                <span>Loading More Designs...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#A79277]" />
                <span>Load More Design Ideas</span>
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
};
