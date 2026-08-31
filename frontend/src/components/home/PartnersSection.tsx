'use client';

import React from 'react';
import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface BrandInfo {
  name: string;
  logoSvg: React.ReactNode;
}

const BRANDS: BrandInfo[] = [
  {
    name: 'Hettich',
    logoSvg: (
      <svg viewBox="0 0 190 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Hettich Blue Diamond / H emblem */}
        <path d="M8 8 L22 8 L22 18 L32 18 L32 8 L46 8 L46 40 L32 40 L32 28 L22 28 L22 40 L8 40 Z" fill="#004F9F" />
        <text x="56" y="33" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontSize="24" fill="#004F9F" letterSpacing="-0.5">
          Hettich
        </text>
      </svg>
    ),
  },
  {
    name: 'Häfele',
    logoSvg: (
      <svg viewBox="0 0 190 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="8" width="8" height="32" rx="1.5" fill="#E30613" />
        <text x="20" y="34" fontFamily="'Arial Black', Impact, sans-serif" fontWeight="900" fontSize="26" fill="#E30613" letterSpacing="0.8">
          HÄFELE
        </text>
      </svg>
    ),
  },
  {
    name: 'Blum',
    logoSvg: (
      <svg viewBox="0 0 190 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="6" width="36" height="36" rx="6" fill="#FF5E00" />
        <path d="M15 14 L22 14 C26 14 28 16 28 19 C28 21 26.5 22.5 24.5 23 C27 23.5 29 25.5 29 28 C29 31 26 33 22 33 L15 33 Z" fill="#FFFFFF" />
        <text x="48" y="34" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fontSize="28" fill="#23272A" letterSpacing="-0.8">
          blum
        </text>
      </svg>
    ),
  },
  {
    name: 'Saint-Gobain',
    logoSvg: (
      <svg viewBox="0 0 210 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[200px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 34 C16 14 38 14 48 34" stroke="#00805A" strokeWidth="4" strokeLinecap="round" />
        <path d="M11 34 C18 19 36 19 43 34" stroke="#0072CE" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 34 C21 24 31 24 38 34" stroke="#EB1C24" strokeWidth="3" strokeLinecap="round" />
        <text x="56" y="31" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="16" fill="#003366" letterSpacing="1">
          SAINT-GOBAIN
        </text>
      </svg>
    ),
  },
  {
    name: 'Asian Paints',
    logoSvg: (
      <svg viewBox="0 0 200 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[195px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="22" r="16" fill="#E60000" />
        <path d="M20 7 C28 12 30 22 22 30 C17 35 10 30 12 22" stroke="#FFCC00" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="20" cy="22" r="5" fill="#FFCC00" />
        <text x="44" y="30" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="20" fill="#D32F2F" letterSpacing="-0.3">
          asian<tspan fill="#23272A" fontWeight="700">paints</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Philips',
    logoSvg: (
      <svg viewBox="0 0 190 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 8 L30 8 C30 25 18 35 18 35 C18 35 6 25 6 8 Z" fill="#0B5FFF" />
        <circle cx="18" cy="16" r="4" fill="#FFFFFF" />
        <path d="M10 24 Q18 19 26 24" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        <path d="M10 28 Q18 23 26 28" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        <text x="38" y="30" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontSize="21" fill="#0B5FFF" letterSpacing="1.2">
          PHILIPS
        </text>
      </svg>
    ),
  },
  {
    name: 'Greenply',
    logoSvg: (
      <svg viewBox="0 0 190 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 30 C6 15 22 10 28 10 C28 22 20 32 6 30 Z" fill="#008837" />
        <path d="M15 30 C18 20 28 13 28 13" stroke="#8DC63F" strokeWidth="2.5" strokeLinecap="round" />
        <text x="36" y="30" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="20" fill="#008837" letterSpacing="0.3">
          GREEN<tspan fill="#23272A">PLY</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'CenturyPly',
    logoSvg: (
      <svg viewBox="0 0 200 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[195px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="19" cy="24" r="15" fill="#D32F2F" />
        <text x="12" y="31" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="20" fill="#FFFFFF">
          C
        </text>
        <text x="40" y="30" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="18" fill="#D32F2F" letterSpacing="0.2">
          CENTURY<tspan fill="#23272A">PLY</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Bosch',
    logoSvg: (
      <svg viewBox="0 0 190 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="23" r="15" stroke="#E21C24" strokeWidth="3.5" fill="none" />
        <line x1="10" y1="23" x2="30" y2="23" stroke="#E21C24" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="20" y1="13" x2="20" y2="33" stroke="#E21C24" strokeWidth="3.5" strokeLinecap="round" />
        <text x="44" y="31" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="24" fill="#E21C24" letterSpacing="1.2">
          BOSCH
        </text>
      </svg>
    ),
  },
  {
    name: 'Kohler',
    logoSvg: (
      <svg viewBox="0 0 190 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="12" y="33" fontFamily="'Playfair Display', Georgia, serif" fontWeight="900" fontSize="30" fill="#23272A" letterSpacing="4">
          KOHLER
        </text>
        <line x1="12" y1="39" x2="175" y2="39" stroke="#8DB633" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'Action Tesa',
    logoSvg: (
      <svg viewBox="0 0 200 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[195px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="9" width="30" height="30" rx="6" fill="#E31E24" />
        <path d="M12 28 L19 15 L26 28 Z" fill="#FFFFFF" />
        <text x="42" y="27" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="16" fill="#E31E24" letterSpacing="0.5">
          ACTION
        </text>
        <text x="42" y="38" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="11" fill="#23272A" letterSpacing="2">
          TESA
        </text>
      </svg>
    ),
  },
  {
    name: 'Crossbond',
    logoSvg: (
      <svg viewBox="0 0 200 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[195px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="9" width="30" height="30" rx="6" fill="#0E4194" />
        <path d="M13 16 L29 32 M29 16 L13 32" stroke="#FF6B00" strokeWidth="4" strokeLinecap="round" />
        <text x="44" y="30" fontFamily="'Arial Black', Impact, sans-serif" fontWeight="900" fontSize="18" fill="#0E4194" letterSpacing="0.8">
          CROSS<tspan fill="#FF6B00">BOND</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Circa',
    logoSvg: (
      <svg viewBox="0 0 190 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="24" r="14" stroke="#8DB633" strokeWidth="3" fill="none" />
        <circle cx="20" cy="24" r="7" fill="#23272A" />
        <text x="42" y="32" fontFamily="'Playfair Display', Georgia, serif" fontWeight="900" fontSize="24" fill="#23272A" letterSpacing="2">
          CIRCA
        </text>
      </svg>
    ),
  },
  {
    name: 'Amco',
    logoSvg: (
      <svg viewBox="0 0 190 48" className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="19,8 33,38 5,38" fill="#006699" />
        <polygon points="19,16 28,34 10,34" fill="#FFFFFF" />
        <text x="42" y="32" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="22" fill="#006699" letterSpacing="1">
          AMCO
        </text>
      </svg>
    ),
  },
];

export const PartnersSection: React.FC = () => {
  // Triple the array for seamless infinite looping
  const marqueeBrands = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <section className="py-16 sm:py-24 bg-[#F0F5E5]/40 border-y border-[#8DB633]/25 overflow-hidden relative">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 mb-10 text-center">
        {/* Section Header */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F5E5] text-[#8DB633] text-xs font-bold uppercase tracking-wider mb-2 border border-[#8DB633]/30">
          <Award className="w-3.5 h-3.5 text-[#8DB633]" /> Certified Genuine Materials
        </div>
        <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl lg:text-4xl text-[#23272A]">
          Built Exclusively With <span className="italic font-normal text-[#8DB633]">World-Class Brands</span>
        </h3>
        <p className="text-xs sm:text-sm text-[#525D54] mt-2 max-w-3xl mx-auto">
          Zero counterfeit materials. 100% authentic factory supply with verifiable manufacturer warranty certificates.
        </p>
      </div>

      {/* Infinite Scrolling Ticker (Left to Right) */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left & Right Gradient Shadows for Seamless Fade Effect */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-40 bg-gradient-to-r from-[#F9FAF7] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-40 bg-gradient-to-l from-[#F9FAF7] to-transparent z-10" />

        <div className="animate-marquee-right flex items-center gap-6 sm:gap-8">
          {marqueeBrands.map((brand, idx) => (
            <div
              key={idx}
              className="h-28 sm:h-32 min-w-[230px] sm:min-w-[270px] px-8 py-5 rounded-2xl bg-white border border-[#8DB633]/30 shadow-xs hover:shadow-xl hover:border-[#8DB633] transition-all duration-300 flex items-center justify-center text-center group cursor-pointer hover:scale-105 flex-shrink-0"
              title={brand.name}
            >
              {/* Large, Bold Official Brand Logo */}
              <div className="flex items-center justify-center w-full group-hover:scale-108 transition-transform duration-300">
                {brand.logoSvg}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quality Assurance Strip */}
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 mt-8 pt-6 border-t border-[#8DB633]/25 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs text-[#525D54]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#8DB633]" />
          <span>100% Genuine Barcoded Supply</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#8DB633]" />
          <span>Up to 10-Year Direct Manufacturer Warranty</span>
        </div>
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[#8DB633]" />
          <span>ISO 9001:2015 Precision Fitment</span>
        </div>
      </div>
    </section>
  );
};
