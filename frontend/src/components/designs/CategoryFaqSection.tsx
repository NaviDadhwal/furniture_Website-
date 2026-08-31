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
    <section className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 py-16 border-t border-[#8DB633]/20">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F5E5] text-[#8DB633] text-xs font-bold uppercase tracking-wider border border-[#8DB633]/30">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
          </div>
          <h2 className="font-serif-luxury font-bold text-2xl sm:text-3xl md:text-4xl text-[#23272A] tracking-tight">
            Common Questions About {categoryTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#525D54]">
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
                className="bg-white rounded-2xl border border-[#8DB633]/25 shadow-xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F0F5E5]/40 transition-colors"
                >
                  <span className="font-serif-luxury font-bold text-sm sm:text-base text-[#23272A]">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-[#F0F5E5] flex items-center justify-center text-[#23272A] flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#8DB633] text-white' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#525D54] leading-relaxed border-t border-[#E1E8DC] bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Callback Banner */}
        <div className="bg-[#F0F5E5]/60 rounded-2xl p-6 sm:p-8 border border-[#8DB633]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif-luxury font-bold text-lg text-[#23272A]">
              Have more questions about your floor plan?
            </h4>
            <p className="text-xs text-[#525D54] mt-1">
              Talk directly with a senior architectural engineer for custom sizing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:18004199999"
              className="px-5 py-2.5 rounded-full bg-white text-[#23272A] border border-[#8DB633]/30 text-xs font-bold hover:bg-[#F0F5E5] transition-all flex items-center gap-1.5 shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#8DB633]" />
              <span>1800-419-9999</span>
            </a>

            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-full bg-[#8DB633] hover:bg-[#759C20] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95 border border-white/20"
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
