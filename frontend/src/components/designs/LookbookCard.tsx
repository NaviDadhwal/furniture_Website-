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
          ? 'border-[#8DB633] ring-2 ring-[#8DB633]/40 shadow-lg'
          : 'border-[#8DB633]/25 shadow-xs hover:shadow-xl hover:border-[#8DB633]'
      }`}
    >
      {/* Card Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0F5E5]">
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
              ? 'bg-[#8DB633] text-white scale-105 ring-2 ring-white/50'
              : 'bg-[#23272A]/80 text-white hover:bg-[#23272A] hover:scale-105'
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
              ? 'bg-red-500 text-white scale-105'
              : 'bg-white/90 text-[#23272A] hover:bg-white hover:scale-105'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSelected ? 'fill-white' : ''}`} />
        </button>

        {/* Dimension Badge */}
        {item.dimensions && (
          <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#23272A]/80 backdrop-blur-xs text-[#E5EED3] text-[11px] font-semibold">
            {item.dimensions}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="text-[11px] font-bold text-[#8DB633] uppercase tracking-wider mb-1">
            {item.styleTag}
          </div>
          <h3 className="font-serif-luxury font-bold text-base text-[#23272A] leading-snug line-clamp-2">
            {item.title}
          </h3>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {item.tags?.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] px-2 py-0.5 rounded-md bg-[#F0F5E5] text-[#525D54] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Row */}
        <div className="pt-3 border-t border-[#E1E8DC] flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-[#6E7A71] block">Est. Range</span>
            <span className="text-xs font-bold text-[#23272A]">{item.priceEst}</span>
          </div>

          <button
            onClick={handleGetQuote}
            className="px-4 py-2 rounded-full bg-[#8DB633] hover:bg-[#759C20] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 border border-white/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get Free Quote</span>
          </button>
        </div>
      </div>
    </div>
  );
};

