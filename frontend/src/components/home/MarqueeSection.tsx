'use client';

import React from 'react';

interface TrustCard {
  id: string;
  title: string;
  badgeText?: string;
  icon: React.ReactNode;
}

const TRUST_CARDS: TrustCard[] = [
  {
    id: 'happy-homes',
    title: '2,000+ happy homes',
    badgeText: '♥',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 sm:w-22 sm:h-22">
        {/* Organic soft background blob */}
        <path d="M18 35C15 20 28 10 42 12C58 14 68 25 66 42C64 58 50 68 35 66C20 64 21 50 18 35Z" fill="#EAD8C0" fillOpacity="0.75" />
        {/* Luxury Villa/Home outline */}
        <path d="M24 54V38L40 26L56 38V54H24Z" stroke="#2C221E" strokeWidth="2.2" strokeLinejoin="round" fill="#FEFAF6" />
        <path d="M35 54V44H45V54" stroke="#A79277" strokeWidth="2" strokeLinejoin="round" fill="#EAD8C0" />
        <rect x="36" y="33" width="8" height="6" rx="1" stroke="#A79277" strokeWidth="1.5" />
        {/* Little top accent badge */}
        <circle cx="56" cy="28" r="9" fill="#A79277" stroke="#FEFAF6" strokeWidth="1.5" />
        <path d="M56 26.5C56 26.5 53.5 24.5 53.5 26C53.5 27.5 56 30 56 30C56 30 58.5 27.5 58.5 26C58.5 24.5 56 26.5 56 26.5Z" fill="#FEFAF6" />
      </svg>
    ),
  },
  {
    id: 'pan-india',
    title: 'Pan-India delivery',
    badgeText: 'IND',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 sm:w-22 sm:h-22">
        <path d="M20 28C22 15 36 12 50 16C64 20 66 35 64 50C62 65 46 68 32 64C18 60 18 41 20 28Z" fill="#EAD8C0" fillOpacity="0.75" />
        {/* Pan-India Delivery Pin & Hub */}
        <circle cx="40" cy="38" r="14" stroke="#2C221E" strokeWidth="2.2" fill="#FEFAF6" />
        <circle cx="40" cy="38" r="5" fill="#A79277" />
        <path d="M40 52V58" stroke="#2C221E" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M34 58H46" stroke="#2C221E" strokeWidth="2" strokeLinecap="round" />
        {/* Badge */}
        <circle cx="58" cy="24" r="9" fill="#A79277" stroke="#FEFAF6" strokeWidth="1.5" />
        <text x="58" y="27.5" textAnchor="middle" fill="#FEFAF6" fontSize="7.5" fontWeight="bold">IND</text>
      </svg>
    ),
  },
  {
    id: 'catalogue',
    title: '5,000+ catalogue products',
    badgeText: '+',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 sm:w-22 sm:h-22">
        <path d="M16 38C14 22 26 14 44 14C62 14 66 30 64 48C62 66 44 68 28 64C12 60 18 54 16 38Z" fill="#EAD8C0" fillOpacity="0.75" />
        {/* Material Layers / Swatches */}
        <rect x="22" y="34" width="26" height="24" rx="3" stroke="#D1BB9E" strokeWidth="1.5" fill="#FEFAF6" transform="rotate(-10 22 34)" />
        <rect x="30" y="26" width="26" height="24" rx="3" stroke="#2C221E" strokeWidth="2.2" fill="#FEFAF6" />
        <line x1="36" y1="33" x2="50" y2="33" stroke="#A79277" strokeWidth="2" strokeLinecap="round" />
        <line x1="36" y1="39" x2="46" y2="39" stroke="#D1BB9E" strokeWidth="1.5" strokeLinecap="round" />
        {/* Badge */}
        <circle cx="58" cy="22" r="9" fill="#A79277" stroke="#FEFAF6" strokeWidth="1.5" />
        <text x="58" y="26.5" textAnchor="middle" fill="#FEFAF6" fontSize="13" fontWeight="bold">+</text>
      </svg>
    ),
  },
  {
    id: 'designers',
    title: '150+ master designers',
    badgeText: '★',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 sm:w-22 sm:h-22">
        <path d="M22 30C20 16 34 10 48 14C62 18 68 32 64 48C60 64 44 68 30 62C16 56 24 44 22 30Z" fill="#EAD8C0" fillOpacity="0.75" />
        {/* Designer with Beret / Glasses */}
        <circle cx="40" cy="32" r="11" stroke="#2C221E" strokeWidth="2.2" fill="#FEFAF6" />
        <path d="M30 29C30 23 37 19 44 21C49 22 52 26 50 30" stroke="#A79277" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M26 56C26 47 33 45 40 45C47 45 54 47 54 56" stroke="#2C221E" strokeWidth="2.2" strokeLinecap="round" fill="#FEFAF6" />
        {/* Badge */}
        <circle cx="56" cy="24" r="9" fill="#A79277" stroke="#FEFAF6" strokeWidth="1.5" />
        <text x="56" y="27.5" textAnchor="middle" fill="#FEFAF6" fontSize="10" fontWeight="bold">★</text>
      </svg>
    ),
  },
  {
    id: 'warranty',
    title: '10-year warranty¹',
    badgeText: '10',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 sm:w-22 sm:h-22">
        <path d="M18 32C16 18 30 12 44 14C58 16 66 28 66 44C66 60 52 68 36 66C20 64 20 46 18 32Z" fill="#EAD8C0" fillOpacity="0.75" />
        {/* Shield with Infinity */}
        <path d="M40 22L54 28V42C54 51 40 58 40 58C40 58 26 51 26 42V28L40 22Z" stroke="#2C221E" strokeWidth="2.2" fill="#FEFAF6" strokeLinejoin="round" />
        {/* Infinity symbol */}
        <path d="M34 40C32 38 32 36 34 34C36 32 38 34 40 37C42 40 44 42 46 40C48 38 48 36 46 34C44 32 42 34 40 37" stroke="#A79277" strokeWidth="2" strokeLinecap="round" />
        {/* Badge */}
        <circle cx="56" cy="22" r="9" fill="#A79277" stroke="#FEFAF6" strokeWidth="1.5" />
        <text x="56" y="25.5" textAnchor="middle" fill="#FEFAF6" fontSize="9" fontWeight="bold">10</text>
      </svg>
    ),
  },
  {
    id: 'movein',
    title: '45-day move-in guarantee²',
    badgeText: '45',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 sm:w-22 sm:h-22">
        <path d="M16 34C14 18 28 12 44 14C60 16 68 30 64 48C60 66 44 68 28 64C12 60 18 50 16 34Z" fill="#EAD8C0" fillOpacity="0.75" />
        {/* Calendar Box */}
        <rect x="25" y="26" width="30" height="30" rx="4" stroke="#2C221E" strokeWidth="2.2" fill="#FEFAF6" />
        <line x1="25" y1="36" x2="55" y2="36" stroke="#D1BB9E" strokeWidth="1.5" />
        <line x1="33" y1="22" x2="33" y2="28" stroke="#A79277" strokeWidth="2" strokeLinecap="round" />
        <line x1="47" y1="22" x2="47" y2="28" stroke="#A79277" strokeWidth="2" strokeLinecap="round" />
        {/* Calendar Day Grid */}
        <circle cx="34" cy="43" r="1.5" fill="#A79277" />
        <circle cx="40" cy="43" r="1.5" fill="#A79277" />
        <circle cx="46" cy="43" r="1.5" fill="#A79277" />
        <circle cx="34" cy="49" r="1.5" fill="#A79277" />
        <circle cx="40" cy="49" r="1.5" fill="#A79277" />
        {/* Badge */}
        <circle cx="58" cy="22" r="9" fill="#A79277" stroke="#FEFAF6" strokeWidth="1.5" />
        <text x="58" y="25.5" textAnchor="middle" fill="#FEFAF6" fontSize="9" fontWeight="bold">45</text>
      </svg>
    ),
  },
  {
    id: 'qc',
    title: '146 quality checks',
    badgeText: '✓',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 sm:w-22 sm:h-22">
        <path d="M20 28C22 14 36 12 50 16C64 20 66 36 64 50C62 64 46 68 32 64C18 60 18 42 20 28Z" fill="#EAD8C0" fillOpacity="0.75" />
        {/* Clipboard with checks */}
        <rect x="27" y="24" width="26" height="34" rx="3" stroke="#2C221E" strokeWidth="2.2" fill="#FEFAF6" />
        <path d="M34 24V21C34 20 35 19 36 19H44C45 19 46 20 46 21V24" stroke="#A79277" strokeWidth="2" fill="#EAD8C0" />
        <path d="M32 33L35 36L42 29" stroke="#A79277" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="34" y1="43" x2="46" y2="43" stroke="#D1BB9E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="34" y1="49" x2="44" y2="49" stroke="#D1BB9E" strokeWidth="1.5" strokeLinecap="round" />
        {/* Badge */}
        <circle cx="56" cy="24" r="9" fill="#A79277" stroke="#FEFAF6" strokeWidth="1.5" />
        <path d="M53 24L55 26L59 22" stroke="#FEFAF6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'fixed-price',
    title: '100% fixed price guarantee',
    badgeText: '0%',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 sm:w-22 sm:h-22">
        <path d="M18 34C16 20 28 12 44 14C60 16 66 28 66 44C66 60 50 68 34 66C18 64 20 48 18 34Z" fill="#EAD8C0" fillOpacity="0.75" />
        {/* Fixed Lock & Price Tag */}
        <rect x="27" y="32" width="26" height="22" rx="3" stroke="#2C221E" strokeWidth="2.2" fill="#FEFAF6" />
        <path d="M33 32V26C33 22 36 19 40 19C44 19 47 22 47 26V32" stroke="#A79277" strokeWidth="2.2" />
        <circle cx="40" cy="41" r="2.5" fill="#A79277" />
        <line x1="40" y1="43" x2="40" y2="47" stroke="#A79277" strokeWidth="2" strokeLinecap="round" />
        {/* Badge */}
        <circle cx="56" cy="24" r="9" fill="#A79277" stroke="#FEFAF6" strokeWidth="1.5" />
        <text x="56" y="27.5" textAnchor="middle" fill="#FEFAF6" fontSize="8" fontWeight="bold">0%</text>
      </svg>
    ),
  },
];

export const MarqueeSection: React.FC = () => {
  // Repeating array for smooth infinite horizontal loop
  const displayCards = [...TRUST_CARDS, ...TRUST_CARDS, ...TRUST_CARDS];

  return (
    <section className="py-10 sm:py-14 bg-[#FEFAF6] border-y border-[#D1BB9E]/40 overflow-hidden select-none relative">
      {/* Background soft ambient gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-32 bg-[#EAD8C0]/20 blur-2xl pointer-events-none" />

      <div className="w-full mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-6 sm:mb-8 px-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#EAD8C0]/70 text-[#A79277] text-[11px] font-bold uppercase tracking-wider mb-2 border border-[#D1BB9E]/50">
            The Spiritual Homes Advantage
          </div>
          <h2 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#2C221E] tracking-tight">
            Why choose us
          </h2>
        </div>

        {/* Continuous Seamless Infinite Moving Cards */}
        <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] py-2">
          <div className="animate-marquee flex items-center gap-4 sm:gap-5 whitespace-nowrap pl-4">
            {displayCards.map((card, idx) => (
              <div
                key={`${card.id}-${idx}`}
                className="group w-40 sm:w-48 h-44 sm:h-50 bg-[#FEFAF6] rounded-2xl border border-[#D1BB9E]/70 shadow-sm hover:shadow-lg hover:border-[#A79277] transition-all duration-300 flex flex-col items-center justify-between p-3 sm:p-4 text-center flex-shrink-0 cursor-default hover:-translate-y-1"
              >
                {/* Center Graphic taking up prominent proportion inside compact box */}
                <div className="flex-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  {card.icon}
                </div>

                {/* Card Title Label */}
                <div className="w-full pt-2 border-t border-[#D1BB9E]/30">
                  <h3 className="text-xs sm:text-[13px] font-semibold text-[#2C221E] group-hover:text-[#A79277] transition-colors leading-tight tracking-tight">
                    {card.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
