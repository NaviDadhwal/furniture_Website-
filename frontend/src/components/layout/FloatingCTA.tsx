'use client';

import React, { useState } from 'react';
import { Sparkles, PhoneCall } from 'lucide-react';

interface FloatingCTAProps {
  onOpenConsultation: () => void;
  onOpenStudioVisit?: () => void;
}

export const FloatingCTA: React.FC<FloatingCTAProps> = ({ onOpenConsultation, onOpenStudioVisit }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed right-3.5 sm:right-8 bottom-4 sm:bottom-8 z-40 flex flex-col items-end gap-2.5 sm:gap-3">
      {/* Secondary quick call pill */}
      <a
        href="tel:18004199999"
        className="glass-panel text-[#23272A] px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-xs font-semibold shadow-lg hover:shadow-xl flex items-center gap-1.5 sm:gap-2 border border-[#8DB633]/40 transition-all hover:scale-105 active:scale-95 group"
      >
        <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#8DB633] text-white flex items-center justify-center">
          <PhoneCall className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
        </div>
        <span className="hidden sm:inline group-hover:underline">1800-419-9999</span>
      </a>

      {/* Main expandable consultation button */}
      <button
        onClick={onOpenConsultation}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center justify-center bg-[#23272A] text-[#F9FAF7] rounded-full shadow-[0_12px_32px_rgba(35,39,42,0.35)] hover:bg-[#181B1D] transition-all duration-300 ease-out h-12 sm:h-14 cursor-pointer overflow-hidden border border-[#8DB633]/60"
        style={{
          width: isHovered ? '220px' : '48px',
        }}
        aria-label="Book Free Consultation"
      >
        {/* Animated sparkling background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#8DB633]/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

        {/* Text revealed when expanded */}
        <span
          className={`font-semibold text-xs sm:text-sm whitespace-nowrap pl-4 pr-1 transition-opacity duration-200 flex items-center gap-1.5 ${
            isHovered ? 'opacity-100' : 'opacity-0 hidden'
          }`}
        >
          <span>Book 3D Session</span>
        </span>

        {/* Icon in circular badge */}
        <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0 text-[#8DB633]">
          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse text-[#8DB633]" />
        </div>
      </button>
    </div>
  );
};
