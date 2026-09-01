'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall, Sparkles } from 'lucide-react';

interface CategoryFaqSectionProps {
  categoryTitle: string;
  faqs: { q: string; a: string }[];
  onOpenConsultation: () => void;
}

export const CategoryFaqSection: React.FC<CategoryFaqSectionProps> = ({
  categoryTitle,
  faqs,
  onOpenConsultation,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 py-16 border-t border-neutral-200">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider border border-neutral-200">
            <HelpCircle className="w-3.5 h-3.5 text-[#7A9E2D]" /> Frequently Asked Questions
          </div>
          <h2 className="font-serif-luxury font-bold text-2xl sm:text-3xl md:text-4xl text-[#181B1D] tracking-tight">
            Common Questions About {categoryTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#5A625C]">
            Everything you need to know about pricing, materials, installation, and warranties.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-neutral-200 shadow-2xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50 transition-colors"
                >
                  <span className="font-serif-luxury font-bold text-sm sm:text-base text-[#181B1D]">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center text-[#181B1D] flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#181B1D] text-white' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#5A625C] leading-relaxed border-t border-neutral-100 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Callback Banner */}
        <div className="bg-neutral-50 rounded-2xl p-6 sm:p-8 border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif-luxury font-bold text-lg text-[#181B1D]">
              Have more questions about your floor plan?
            </h4>
            <p className="text-xs text-[#5A625C] mt-1">
              Talk directly with a senior architectural engineer for custom sizing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:+918988094445"
              className="px-5 py-2.5 rounded-full bg-white text-[#181B1D] border border-neutral-200 text-xs font-bold hover:bg-neutral-100 transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#5A625C]" />
              <span>+91 89880 94445</span>
            </a>

            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-full bg-[#181B1D] hover:bg-[#7A9E2D] text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer active:scale-95 border border-white/10"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C8DC89]" />
              <span>Book Call</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
