'use client';

import React, { useState } from 'react';
import { Sparkles, PhoneCall, Calendar } from 'lucide-react';

interface FloatingCTAProps {
  onOpenConsultation: () => void;
  onOpenStudioVisit: () => void;
}

export const FloatingCTA: React.FC<FloatingCTAProps> = ({ onOpenConsultation, onOpenStudioVisit }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed right-5 sm:right-8 bottom-6 sm:bottom-8 z-40 flex flex-col items-end gap-3">
      {/* Secondary quick call pill */}
      <a
        href="tel:18004199999"
        className="glass-panel text-[#54211B] px-3.5 py-2 rounded-full text-xs font-semibold shadow-lg hover:shadow-xl flex items-center gap-2 border border-white/80 transition-all hover:scale-105 active:scale-95 group"
      >
        <div className="w-5 h-5 rounded-full bg-[#54211B] text-[#FBF3DC] flex items-center justify-center">
          <PhoneCall className="w-3 h-3" />
        </div>
        <span className="hidden sm:inline group-hover:underline">1800-419-9999</span>
      </a>

      {/* Main expandable Bonito-style consultation button */}
      <button
        onClick={onOpenConsultation}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center justify-center bg-[#54211B] text-[#FBF3DC] rounded-full shadow-[0_12px_32px_rgba(84,33,27,0.35)] hover:bg-[#3D1713] transition-all duration-300 ease-out h-14 cursor-pointer overflow-hidden border border-[#C5A059]/40"
        style={{
          width: isHovered ? '240px' : '56px',
        }}
        aria-label="Book Free Consultation"
      >
        {/* Animated sparkling background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

        {/* Text revealed when expanded */}
        <span
          className={`font-semibold text-xs sm:text-sm whitespace-nowrap pl-5 pr-2 transition-opacity duration-200 flex items-center gap-1.5 ${
            isHovered ? 'opacity-100' : 'opacity-0 hidden'
          }`}
        >
          <span>Book Free 3D Session</span>
        </span>

        {/* Icon in circular badge */}
        <div className="w-14 h-14 flex items-center justify-center flex-shrink-0 text-[#DFBA73]">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
      </button>
    </div>
  );
};
