'use client';

import React from 'react';
import { ArrowRight, Sparkles, Home, Layers, MoveRight, CheckCircle2 } from 'lucide-react';

interface OfferingsSectionProps {
  onOpenConsultation: () => void;
}

const CORE_OFFERINGS = [
  {
    title: 'Modular Interiors',
    tag: 'German Precision',
    startingPrice: 'From ₹1.8 Lakhs',
    desc: 'High-gloss acrylic kitchens, floor-to-ceiling tinted glass sliding wardrobes, and acoustic TV feature consoles.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    bullets: ['100% Waterproof Marine Plywood', 'Soft-close Blum/Hettich Runners', 'Anti-Fingerprint PU Coatings'],
  },
  {
    title: 'Full Home Interiors',
    tag: 'Turnkey Luxury',
    startingPrice: 'From ₹4.5 Lakhs (2BHK)',
    desc: 'Complete end-to-end bespoke transformations for 2 BHK, 3 BHK, 4 BHK apartments, penthouses, and villas.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    bullets: ['False Ceilings & Magnetic Lighting', 'Designer Wall Paneling & Paint', 'Complete Deep Clean & Handover'],
  },
  {
    title: 'Space Saving Smart Living',
    tag: 'High-Utility Innovation',
    startingPrice: 'From ₹95,000',
    desc: 'Hydraulic Murphy wall beds, fold-away study desks, and expandable quartz dining consoles for optimal urban living.',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
    bullets: ['Heavy-Duty Hydraulic Dampers', 'Integrated Hidden Storage', 'Dual-Function Furniture'],
  },
  {
    title: 'Luxury Makeovers & Renovations',
    tag: 'Reimagined Architecture',
    startingPrice: 'Custom Quote',
    desc: 'Demolition, civil modifications, Italian marble flooring replacement, bathroom vanity suites, and premium rewiring.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    bullets: ['Civil, Tile & Plumbing Overhaul', 'Custom Teakwood & Corian Works', 'Dedicated Site Project Manager'],
  }
];

export const OfferingsSection: React.FC<OfferingsSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="offerings" className="py-20 sm:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#54211B]/10 text-[#54211B] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#C85038]" /> End-To-End Offerings
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2B1B18] tracking-tight">
              Bespoke Spaces, <span className="italic font-normal text-[#C85038]">Flawlessly Built</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6E5A54] leading-relaxed">
              From individual modular modules to turnkey architectural transformations, discover our curated interior execution capabilities.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="self-start md:self-end inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#54211B] text-[#FBF3DC] text-xs sm:text-sm font-semibold hover:bg-[#3D1713] transition-all shadow-sm group"
          >
            <span>Explore All Solutions</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_OFFERINGS.map((offering, idx) => (
            <div
              key={idx}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-[#EADBCE] flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden bg-neutral-100">
                <img
                  src={offering.image}
                  alt={offering.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Top Tag */}
                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-[#54211B] shadow-sm uppercase tracking-wider">
                  {offering.tag}
                </div>

                {/* Starting Price badge */}
                <div className="absolute bottom-3.5 left-3.5 text-white">
                  <div className="text-[10px] uppercase font-semibold text-[#DFBA73] tracking-wide">Starting At</div>
                  <div className="text-sm font-bold text-white">{offering.startingPrice}</div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-luxury font-bold text-xl text-[#2B1B18] mb-2 group-hover:text-[#C85038] transition-colors">
                    {offering.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#66544E] leading-relaxed mb-4">
                    {offering.desc}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-[#F2ECE4]">
                    {offering.bullets.map((bullet, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#52413C]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4">
                  <button
                    onClick={onOpenConsultation}
                    className="w-full py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#54211B] text-[#54211B] hover:text-[#FBF3DC] text-xs font-semibold transition-all border border-[#E2D5CC] flex items-center justify-center gap-1.5 group-hover:border-[#54211B]"
                  >
                    <span>Get Custom Estimate</span>
                    <MoveRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
