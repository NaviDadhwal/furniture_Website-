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
    <section className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 py-16 border-t border-[#D1BB9E]/40">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAD8C0]/50 text-[#A79277] text-xs font-bold uppercase tracking-wider border border-[#D1BB9E]/60">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
          </div>
          <h2 className="font-serif-luxury font-bold text-2xl sm:text-3xl md:text-4xl text-[#2C221E] tracking-tight">
            Common Questions About {categoryTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#57483E]">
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
                className="bg-[#FEFAF6] rounded-2xl border border-[#D1BB9E] shadow-xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#EAD8C0]/20 transition-colors"
                >
                  <span className="font-serif-luxury font-bold text-sm sm:text-base text-[#2C221E]">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-[#EAD8C0] flex items-center justify-center text-[#2C221E] flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#A79277] text-[#FEFAF6]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#57483E] leading-relaxed border-t border-[#D1BB9E]/30 bg-[#FEFAF6]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Callback Banner */}
        <div className="bg-[#EAD8C0]/30 rounded-2xl p-6 sm:p-8 border border-[#D1BB9E] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif-luxury font-bold text-lg text-[#2C221E]">
              Have more questions about your floor plan?
            </h4>
            <p className="text-xs text-[#57483E] mt-1">
              Talk directly with a senior architectural engineer for custom sizing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:18004199999"
              className="px-5 py-2.5 rounded-full bg-[#FEFAF6] text-[#2C221E] border border-[#D1BB9E] text-xs font-bold hover:bg-[#EAD8C0] transition-all flex items-center gap-1.5 shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#A79277]" />
              <span>1800-419-9999</span>
            </a>

            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-full bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Book Call</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
