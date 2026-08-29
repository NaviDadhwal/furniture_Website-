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
      className={`bg-[#FEFAF6] rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col group h-full ${
        isSelected
          ? 'border-[#A79277] ring-2 ring-[#A79277]/40 shadow-lg'
          : 'border-[#D1BB9E] shadow-xs hover:shadow-xl'
      }`}
    >
      {/* Card Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAD8C0]">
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
              ? 'bg-emerald-600 text-white scale-105 ring-2 ring-white/50'
              : 'bg-[#2C221E]/80 text-[#FEFAF6] hover:bg-[#2C221E] hover:scale-105'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Shortlisted</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5 text-[#D1BB9E]" />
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
              ? 'bg-red-500 text-white scale-105'
              : 'bg-[#FEFAF6]/90 text-[#2C221E] hover:bg-[#FEFAF6] hover:scale-105'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSelected ? 'fill-white' : ''}`} />
        </button>

        {/* Dimension Badge */}
        {item.dimensions && (
          <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#2C221E]/80 backdrop-blur-xs text-[#EAD8C0] text-[11px] font-semibold">
            {item.dimensions}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="text-[11px] font-bold text-[#A79277] uppercase tracking-wider mb-1">
            {item.styleTag}
          </div>
          <h3 className="font-serif-luxury font-bold text-base text-[#2C221E] leading-snug line-clamp-2">
            {item.title}
          </h3>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {item.tags?.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] px-2 py-0.5 rounded-md bg-[#EAD8C0]/40 text-[#57483E] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Row */}
        <div className="pt-3 border-t border-[#D1BB9E]/40 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-[#8C7A75] block">Est. Range</span>
            <span className="text-xs font-bold text-[#2C221E]">{item.priceEst}</span>
          </div>

          <button
            onClick={handleGetQuote}
            className="px-4 py-2 rounded-full bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 border border-[#FEFAF6]/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get Free Quote</span>
          </button>
        </div>
      </div>
    </div>
  );
};

