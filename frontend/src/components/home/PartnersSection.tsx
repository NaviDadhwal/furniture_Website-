'use client';

import React from 'react';
import { BRAND_PARTNERS } from '@/lib/constants';
import { ShieldCheck, Award } from 'lucide-react';

export const PartnersSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#F5EFEB] border-y border-[#E8DFD8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#54211B]/10 text-[#54211B] text-xs font-bold uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5 text-[#C85038]" /> Certified Genuine Materials
          </div>
          <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#2B1B18]">
            Built Exclusively With <span className="italic font-normal text-[#C85038]">World-Class Brands</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#705E59] mt-1">
            Zero counterfeit materials. 100% authentic factory supply with verifiable manufacturer warranty certificates.
          </p>
        </div>

        {/* Brand Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {BRAND_PARTNERS.map((brand, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-[#E2D5CC] shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center text-center group"
            >
              <div className="font-serif-luxury font-extrabold text-lg sm:text-xl text-[#3D2C28] tracking-widest uppercase group-hover:text-[#54211B] transition-colors">
                {brand.logoText}
              </div>
              <div className="text-[10px] text-[#8C7A75] font-medium mt-1">
                {brand.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
