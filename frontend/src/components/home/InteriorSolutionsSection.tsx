'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

interface InteriorSolutionsSectionProps {
  onOpenConsultation?: () => void;
}

interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
  icon: (props: { className?: string }) => React.ReactNode;
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: 'kitchen',
    title: 'Modular Kitchen',
    subtitle: 'Island, L-shape, Acrylic & German Blum hardware',
    href: '/designs/modular-kitchen',
    badge: 'Core Specialty',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="6" y="24" width="36" height="18" rx="2" />
        <line x1="24" y1="24" x2="24" y2="42" />
        <circle cx="15" cy="33" r="2" fill="currentColor" stroke="none" />
        <circle cx="33" cy="33" r="2" fill="currentColor" stroke="none" />
        <path d="M16 16h16l-3-8h-10l-3 8z" />
        <path d="M20 8V4h8v4" />
      </svg>
    ),
  },
  {
    id: 'wardrobe',
    title: 'Storage & Wardrobes',
    subtitle: 'Walk-in, sliding glass & floor-to-ceiling lofts',
    href: '/designs/wardrobe',
    badge: 'Popular',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="8" y="6" width="32" height="36" rx="2" />
        <line x1="24" y1="6" x2="24" y2="42" />
        <line x1="32" y1="6" x2="32" y2="42" />
        <line x1="32" y1="18" x2="40" y2="18" />
        <line x1="32" y1="30" x2="40" y2="30" />
        <line x1="20" y1="20" x2="20" y2="28" strokeWidth="2.5" />
        <line x1="28" y1="20" x2="28" y2="28" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: 'crockery',
    title: 'Crockery & Bar Units',
    subtitle: 'Fluted glass, LED sensor profiles & teak bar consoles',
    href: '/designs/living-room',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="10" y="8" width="28" height="32" rx="2" />
        <line x1="10" y1="24" x2="38" y2="24" />
        <line x1="24" y1="8" x2="24" y2="24" />
        <path d="M16 18h4m-4-4h4" />
        <rect x="15" y="29" width="18" height="6" rx="1" />
      </svg>
    ),
  },
  {
    id: 'space-saving',
    title: 'Space Saving Furniture',
    subtitle: 'Wall pull-out beds, folding dining & hidden desks',
    href: '/designs/living-room',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="14" y="20" width="20" height="12" rx="1" />
        <line x1="18" y1="32" x2="18" y2="40" />
        <line x1="30" y1="32" x2="30" y2="40" />
        <path d="M10 26h4v14h-4zM34 26h4v14h-4z" />
        <rect x="19" y="10" width="10" height="6" rx="1" />
      </svg>
    ),
  },
  {
    id: 'tv-units',
    title: 'TV Entertainment Units',
    subtitle: 'Floating consoles, backlit marble & acoustic slats',
    href: '/designs/living-room',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="10" y="8" width="28" height="18" rx="2" />
        <line x1="24" y1="26" x2="24" y2="30" />
        <rect x="8" y="30" width="32" height="10" rx="1.5" />
        <line x1="24" y1="30" x2="24" y2="40" />
        <line x1="14" y1="35" x2="18" y2="35" strokeWidth="2.5" />
        <line x1="30" y1="35" x2="34" y2="35" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: 'study-tables',
    title: 'Study Tables & Desks',
    subtitle: 'Ergonomic workstations, bookshelves & cable docks',
    href: '/designs/living-room',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="8" y="18" width="32" height="4" rx="1" />
        <line x1="12" y1="22" x2="12" y2="40" />
        <rect x="26" y="22" width="14" height="18" rx="1" />
        <line x1="26" y1="30" x2="40" y2="30" />
        <rect x="10" y="8" width="12" height="10" rx="1" />
      </svg>
    ),
  },
  {
    id: 'pooja-unit',
    title: 'Pooja Units & Mandirs',
    subtitle: 'Vastu-compliant CNC jali work, brass bells & Corian',
    href: '/designs/living-room',
    badge: 'Sacred Vastu',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <path d="M24 6l14 8v24H10V14l14-8z" />
        <path d="M16 38v-14c0-4.418 3.582-8 8-8s8 3.582 8 8v14" />
        <circle cx="24" cy="12" r="2" fill="currentColor" stroke="none" />
        <rect x="18" y="32" width="12" height="6" rx="1" />
      </svg>
    ),
  },
  {
    id: 'foyer',
    title: 'Foyer Designs & Consoles',
    subtitle: 'Shoe cabinetry, seating benches & entry partitions',
    href: '/designs/living-room',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="24" y="8" width="16" height="32" rx="2" />
        <rect x="8" y="24" width="16" height="16" rx="1" />
        <line x1="12" y1="24" x2="12" y2="16" />
        <circle cx="12" cy="14" r="2" />
      </svg>
    ),
  },
  {
    id: 'furniture',
    title: 'Movable Custom Furniture',
    subtitle: 'Handcrafted dining tables, accent chairs & coffee tables',
    href: '/designs/living-room',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="14" y="20" width="20" height="12" rx="2" />
        <line x1="18" y1="32" x2="18" y2="40" />
        <line x1="30" y1="32" x2="30" y2="40" />
        <path d="M8 24h6v16H8zM34 24h6v16h-6z" />
      </svg>
    ),
  },
  {
    id: 'kids-bedroom',
    title: 'Kids Bedroom Storage',
    subtitle: 'Bunk beds, toy organizer chests & interactive lofts',
    href: '/designs/bedroom',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="8" y="10" width="32" height="12" rx="2" />
        <rect x="8" y="26" width="32" height="12" rx="2" />
        <line x1="12" y1="6" x2="12" y2="42" />
        <line x1="36" y1="6" x2="36" y2="42" />
        <line x1="18" y1="10" x2="18" y2="38" />
      </svg>
    ),
  },
  {
    id: 'bathroom',
    title: 'Bathroom Vanities',
    subtitle: 'Waterproof BWP marine ply vanities & LED mirror storage',
    href: '/designs/bathroom',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="12" y="22" width="24" height="18" rx="2" />
        <circle cx="24" cy="14" r="6" />
        <line x1="18" y1="30" x2="30" y2="30" />
      </svg>
    ),
  },
  {
    id: 'dining',
    title: 'Dining & Partition Units',
    subtitle: 'Bespoke dining buffets, CNC jali dividers & crockery bars',
    href: '/designs/dining-room',
    icon: ({ className }) => (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        <rect x="10" y="16" width="28" height="14" rx="2" />
        <line x1="14" y1="30" x2="14" y2="40" />
        <line x1="34" y1="30" x2="34" y2="40" />
        <line x1="10" y1="22" x2="38" y2="22" />
      </svg>
    ),
  },
];

export const InteriorSolutionsSection: React.FC<InteriorSolutionsSectionProps> = ({
  onOpenConsultation,
}) => {
  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] relative overflow-hidden border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181B1D] text-[#C8DC89] text-xs font-bold uppercase tracking-widest mb-4 shadow-sm border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-[#7A9E2D]" /> End-to-End Interior Solutions
          </div>

          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight">
            Comprehensive Modular <br className="hidden sm:inline" />
            <span className="text-[#7A9E2D] italic font-normal">& Woodwork Expertise</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#5A625C] leading-relaxed max-w-2xl mx-auto">
            From precision laser-cut modular kitchens to custom walk-in wardrobes and sacred mandir sanctuaries — precision factory-engineered with a 5-year warranty.
          </p>
        </div>

        {/* 12-Item Iconic Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {SOLUTIONS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#F9FAF7] hover:bg-white border border-neutral-200/80 hover:border-[#7A9E2D]/50 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden active:scale-95"
            >
              {/* Badge if present */}
              {item.badge && (
                <span className="absolute top-3 right-3 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#181B1D] text-[#C8DC89]">
                  {item.badge}
                </span>
              )}

              {/* Icon Container */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white group-hover:bg-[#181B1D] border border-neutral-200 group-hover:border-[#181B1D] text-[#181B1D] group-hover:text-[#C8DC89] flex items-center justify-center mb-4 transition-all duration-300 shadow-xs group-hover:scale-105">
                <item.icon className="w-9 h-9 sm:w-11 sm:h-11" />
              </div>

              {/* Title & Subtitle */}
              <h3 className="font-serif-luxury font-bold text-sm sm:text-base text-[#181B1D] group-hover:text-[#7A9E2D] transition-colors leading-tight">
                {item.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#5A625C] mt-1.5 line-clamp-2 leading-relaxed font-light">
                {item.subtitle}
              </p>

              {/* Micro CTA link */}
              <span className="mt-3 text-[11px] font-bold text-[#7A9E2D] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                <span>Explore Designs</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>

        {/* Explicit Transparency Notice: What We Specialize in vs Exclude */}
        <div className="bg-[#181B1D] text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-3 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#C8DC89]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#7A9E2D]" /> Our Strict Craftsmanship Focus
              </div>
              
              <h4 className="font-serif-luxury font-bold text-xl sm:text-2xl text-white">
                100% Factory-Finished Modular Joinery & Bespoke Furniture
              </h4>
              
              <p className="text-xs sm:text-sm text-neutral-300 max-w-3xl leading-relaxed">
                To guarantee zero on-site dust, 45-day on-time delivery, and 5-year structural warranty, we specialize exclusively in factory-manufactured woodwork and custom furniture.
              </p>

              {/* What we do vs what we don't do */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D] flex-shrink-0" />
                  <span>Modular Kitchens & Wardrobes</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D] flex-shrink-0" />
                  <span>Custom Woodwork & Mandirs</span>
                </div>
                <div className="flex items-center gap-1.5 text-rose-300 bg-rose-950/40 px-3 py-1 rounded-full border border-rose-500/30">
                  <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  <span>No False Ceiling, Wall Paints, or Wallpaper</span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            {onOpenConsultation && (
              <button
                onClick={onOpenConsultation}
                className="flex-shrink-0 px-8 py-4 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-bold text-xs sm:text-sm transition-all shadow-lg active:scale-95 flex items-center gap-2 cursor-pointer border border-white/20 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Get Free Design Consultation</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
