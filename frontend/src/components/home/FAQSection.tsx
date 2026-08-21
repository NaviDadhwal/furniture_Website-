'use client';

import React, { useState } from 'react';
import { FAQS } from '@/lib/constants';
import { ChevronDown, HelpCircle, PhoneCall, Sparkles } from 'lucide-react';

interface FAQSectionProps {
  onOpenConsultation: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenConsultation }) => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#54211B]/10 text-[#54211B] text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#C85038]" /> Clarity & Transparency
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2B1B18] tracking-tight">
            Frequently Asked <span className="italic font-normal text-[#C85038]">Questions</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#6E5A54] leading-relaxed">
            Everything you need to know about our design process, 45-day guarantee, warranty, and pricing.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#E8DFD8] overflow-hidden shadow-xs transition-all"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#C85038] tracking-wider block mb-1">
                      {faq.category}
                    </span>
                    <h3 className="font-serif-luxury font-bold text-base sm:text-lg text-[#2B1B18]">
                      {faq.question}
                    </h3>
                  </div>
                  <div className={`w-8 h-8 rounded-full bg-[#FAF8F5] text-[#54211B] flex items-center justify-center flex-shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 bg-[#54211B] text-[#FBF3DC]' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-[#66544E] leading-relaxed border-t border-[#F2ECE4] pt-4 animate-in fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions card */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#F5EFEB] border border-[#E2D5CC] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="font-serif-luxury font-bold text-lg text-[#2B1B18]">Still have questions about your floorplan?</div>
            <div className="text-xs text-[#705E59] mt-0.5">Speak with a design architect or visit our experience centre.</div>
          </div>
          <div className="flex gap-2.5">
            <a
              href="tel:18004199999"
              className="px-5 py-2.5 rounded-full bg-white text-[#54211B] font-semibold text-xs border border-[#DACDC3] hover:bg-[#FAF8F5] transition-all flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#C85038]" /> Call 1800-419-9999
            </a>
            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-full bg-[#54211B] text-[#FBF3DC] font-semibold text-xs hover:bg-[#3D1713] transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#DFBA73]" /> Book Session
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
