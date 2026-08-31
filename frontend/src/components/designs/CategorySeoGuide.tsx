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
    <section className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 py-12 border-t border-neutral-200">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider border border-neutral-200">
            <BookOpen className="w-3.5 h-3.5 text-[#7A9E2D]" /> Buyer&apos;s Editorial & Material Guide
          </div>
          <h2 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#181B1D] tracking-tight">
            {seo.overviewTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#5A625C] leading-relaxed">
            {seo.overviewText}
          </p>
        </div>

        {/* Material Comparison Table */}
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-2xs overflow-hidden mt-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#181B1D] text-white text-xs uppercase tracking-wider">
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
              <tbody className="divide-y divide-neutral-100 text-xs sm:text-sm text-[#3A4145]">
                {seo.tableRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-neutral-50 transition-colors"
                  >
                    <td className="p-4 font-bold text-[#181B1D] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#7A9E2D] flex-shrink-0" />
                      <span>{row.material}</span>
                    </td>
                    <td className="p-4 font-semibold text-[#181B1D]">
                      {row.pricePerSqft}
                    </td>
                    <td className="p-4 text-[#5A625C]">{row.durability}</td>
                    <td className="p-4 text-[#181B1D] font-medium">{row.bestFor}</td>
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
