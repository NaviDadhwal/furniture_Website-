'use client';

import React from 'react';
import {
  Sparkles,
  X,
  Trash2,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Layers,
  ChevronRight,
  Info,
} from 'lucide-react';
import { useDesignSelection } from '@/context/DesignSelectionContext';

interface DesignShortlistDrawerProps {
  onOpenConsultation: () => void;
}

export const DesignShortlistDrawer: React.FC<DesignShortlistDrawerProps> = ({
  onOpenConsultation,
}) => {
  const {
    selectedDesigns,
    totalCount,
    estimatedCost,
    removeDesign,
    clearSelections,
    isDrawerOpen,
    setIsDrawerOpen,
  } = useDesignSelection();

  if (totalCount === 0) return null;

  return (
    <>
      {/* 1. Floating Pill Widget */}
      {!isDrawerOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-8 z-40 animate-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-center gap-3 p-2 sm:p-2.5 rounded-full bg-[#2C221E]/95 text-[#FEFAF6] backdrop-blur-md border border-[#D1BB9E]/40 shadow-2xl hover:scale-102 transition-all">
            {/* Stacked Thumbnails Preview */}
            <div className="flex items-center -space-x-2 pl-2">
              {selectedDesigns.slice(0, 3).map((item, idx) => (
                <img
                  key={idx}
                  src={item.image}
                  alt={item.title}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border-2 border-[#2C221E] shadow-sm"
                />
              ))}
              {totalCount > 3 && (
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#A79277] text-[#FEFAF6] text-[10px] font-bold flex items-center justify-center border-2 border-[#2C221E]">
                  +{totalCount - 3}
                </div>
              )}
            </div>

            {/* Total Budget & Count Info */}
            <div className="px-1 text-left">
              <div className="text-[11px] sm:text-xs font-bold flex items-center gap-1.5 text-[#FEFAF6]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {totalCount} {totalCount === 1 ? 'Design' : 'Designs'} Selected
              </div>
              <div className="text-[10px] text-[#D1BB9E]">
                Est: <span className="font-semibold text-[#FEFAF6]">{estimatedCost.formatted}</span>
              </div>
            </div>

            {/* Open Drawer CTA */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="px-4 sm:px-5 py-2 rounded-full bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer shadow-md active:scale-95 border border-[#FEFAF6]/20"
            >
              <span>View & Get Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Slide-Over Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
          <div
            className="w-full max-w-md bg-[#FEFAF6] h-full shadow-2xl border-l border-[#D1BB9E] flex flex-col justify-between animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="bg-[#2C221E] text-[#FEFAF6] px-5 py-4 flex items-center justify-between border-b border-[#A79277]/30 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#A79277] flex items-center justify-center text-[#FEFAF6]">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif-luxury font-bold text-lg text-[#FEFAF6]">
                    Your Design Shortlist
                  </h3>
                  <p className="text-[11px] text-[#D1BB9E]">
                    {totalCount} {totalCount === 1 ? 'Item' : 'Items'} selected for quotation
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={clearSelections}
                  title="Clear all selections"
                  className="p-1.5 rounded-lg text-[#D1BB9E] hover:text-red-400 hover:bg-white/10 transition-colors text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="text-[11px]">Clear</span>
                </button>

                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#FEFAF6] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Drawer Items List */}
            <div className="p-4 overflow-y-auto flex-1 space-y-3">
              {selectedDesigns.map((design) => (
                <div
                  key={design.id || design.productId || design.title}
                  className="flex gap-3 p-3 rounded-2xl bg-white border border-[#D1BB9E]/60 shadow-xs hover:border-[#A79277] transition-all group"
                >
                  {/* Thumbnail */}
                  <img
                    src={design.image}
                    alt={design.title}
                    className="w-20 h-20 rounded-xl object-cover flex-shrink-0 bg-[#EAD8C0]"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      {design.styleTag && (
                        <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#A79277] block">
                          {design.styleTag}
                        </span>
                      )}
                      <h4 className="font-serif-luxury font-bold text-xs sm:text-sm text-[#2C221E] leading-snug line-clamp-2">
                        {design.title}
                      </h4>
                      {design.dimensions && (
                        <span className="text-[10px] text-[#8C7A75] block mt-0.5">
                          {design.dimensions}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-[#EAD8C0]/50">
                      <span className="text-xs font-bold text-[#2C221E]">
                        {design.priceEst || 'Approx: ₹85,000'}
                      </span>

                      <button
                        onClick={() => removeDesign(design.id || design.productId || design.title)}
                        className="text-[11px] text-red-500 hover:text-red-700 font-medium flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Drawer Footer & Summary */}
            <div className="p-5 bg-white border-t border-[#D1BB9E]/60 space-y-4 flex-shrink-0">
              {/* Cost Summary Box */}
              <div className="p-3.5 rounded-2xl bg-[#FEFAF6] border border-[#D1BB9E]/50 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#57483E] font-medium">Selected Designs Count:</span>
                  <span className="font-bold text-[#2C221E]">{totalCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-[#D1BB9E]/30">
                  <span className="font-serif-luxury font-bold text-[#2C221E]">
                    Approx. Estimated Budget:
                  </span>
                  <span className="font-bold text-[#A79277] text-base">
                    {estimatedCost.formatted}
                  </span>
                </div>
                <p className="text-[10px] text-[#8C7A75] flex items-start gap-1 leading-tight pt-1">
                  <Info className="w-3 h-3 text-[#A79277] flex-shrink-0 mt-0.5" />
                  <span>
                    Approximate estimation based on standard modular specifications. Final quote is
                    customized during architect consultation.
                  </span>
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3.5 rounded-full bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] font-bold text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95 border border-[#FEFAF6]/20"
              >
                <Sparkles className="w-4 h-4 text-[#FEFAF6]" />
                <span>Request Custom Quote & 3D Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
