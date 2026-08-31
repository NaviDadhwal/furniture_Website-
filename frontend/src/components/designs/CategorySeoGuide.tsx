'use client';

import React from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { CategoryData } from '@/lib/categoriesData';

interface CategorySeoGuideProps {
  category: CategoryData;
}

export const CategorySeoGuide: React.FC<CategorySeoGuideProps> = ({ category }) => {
  const seo = category.seoGuide;
  if (!seo) return null;

  return (
    <section className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 py-12 border-t border-[#8DB633]/20">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F5E5] text-[#8DB633] text-xs font-bold uppercase tracking-wider border border-[#8DB633]/30">
            <BookOpen className="w-3.5 h-3.5" /> Buyer&apos;s Editorial & Material Guide
          </div>
          <h2 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#23272A] tracking-tight">
            {seo.overviewTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#525D54] leading-relaxed">
            {seo.overviewText}
          </p>
        </div>

        {/* Material Comparison Table */}
        <div className="bg-white rounded-2xl border border-[#8DB633]/30 shadow-sm overflow-hidden mt-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#23272A] text-white text-xs uppercase tracking-wider">
                  {seo.tableHeaders.map((header, idx) => (
                    <th
                      key={idx}
                      className={`p-4 font-serif-luxury ${
                        idx === 0 ? 'w-1/3' : 'w-auto'
                      }`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1E8DC] text-xs sm:text-sm text-[#3A4145]">
                {seo.tableRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-[#F0F5E5]/40 transition-colors"
                  >
                    <td className="p-4 font-bold text-[#23272A] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#8DB633] flex-shrink-0" />
                      <span>{row.material}</span>
                    </td>
                    <td className="p-4 font-semibold text-[#8DB633]">
                      {row.pricePerSqft}
                    </td>
                    <td className="p-4 text-[#525D54]">{row.durability}</td>
                    <td className="p-4 text-[#23272A] font-medium">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
