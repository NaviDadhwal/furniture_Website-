'use client';

import React from 'react';
import { Heart, Sparkles, Check, Plus } from 'lucide-react';
import { LookbookDesignItem } from '@/lib/categoriesData';
import { useDesignSelection } from '@/context/DesignSelectionContext';

interface LookbookCardProps {
  item: LookbookDesignItem;
  onOpenConsultation: () => void;
}

export const LookbookCard: React.FC<LookbookCardProps> = ({
  item,
  onOpenConsultation,
}) => {
  const { isDesignSelected, toggleDesign, addDesign } = useDesignSelection();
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
      className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col group h-full ${
        isSelected
          ? 'border-[#181B1D] ring-2 ring-black/20 shadow-lg'
          : 'border-neutral-200 shadow-2xs hover:shadow-xl hover:border-neutral-300'
      }`}
    >
      {/* Card Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Multi-Select Checkmark Toggle (Top Left) */}
        <button
          onClick={handleToggle}
          aria-label={isSelected ? 'Remove from estimate' : 'Add to estimate'}
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 transition-all cursor-pointer shadow-md backdrop-blur-md ${
            isSelected
              ? 'bg-[#181B1D] text-white scale-105 ring-2 ring-white/50'
              : 'bg-black/70 text-white hover:bg-black hover:scale-105'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Shortlisted</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5 text-[#C8DC89]" />
              <span>Shortlist</span>
            </>
          )}
        </button>

        {/* Favorite Wishlist Heart Toggle (Top Right) */}
        <button
          onClick={handleToggle}
          aria-label="Save to favorites"
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md ${
            isSelected
              ? 'bg-rose-600 text-white scale-105'
              : 'bg-white/90 text-[#181B1D] hover:bg-white hover:scale-105'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSelected ? 'fill-white' : ''}`} />
        </button>

        {/* Dimension Badge */}
        {item.dimensions && (
          <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-xs text-white text-[11px] font-semibold">
            {item.dimensions}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="text-[11px] font-bold text-[#5A625C] uppercase tracking-wider mb-1">
            {item.styleTag}
          </div>
          <h3 className="font-serif-luxury font-bold text-base text-[#181B1D] leading-snug line-clamp-2">
            {item.title}
          </h3>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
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
        <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-[#6E7A71] block">Est. Range</span>
            <span className="text-xs font-bold text-[#181B1D]">{item.priceEst}</span>
          </div>

          <button
            onClick={handleGetQuote}
            className="px-4 py-2 rounded-full bg-[#181B1D] hover:bg-[#7A9E2D] text-white text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer active:scale-95 border border-white/10"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C8DC89]" />
            <span>Get Free Quote</span>
          </button>
        </div>
      </div>
    </div>
  );
};

