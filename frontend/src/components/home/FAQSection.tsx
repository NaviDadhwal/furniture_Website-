'use client';

import React, { useState } from 'react';
import { FAQS } from '@/lib/constants';
import { ChevronDown, HelpCircle, PhoneCall, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';

interface FAQSectionProps {
  onOpenConsultation: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenConsultation }) => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FEFAF6] w-full border-t border-[#D1BB9E]/40">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Sticky Header & Quick Contact Banner */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAD8C0] text-[#A79277] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D1BB9E]/40">
                <HelpCircle className="w-3.5 h-3.5 text-[#A79277]" /> Clarity & Transparency
              </div>
              <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2C221E] tracking-tight">
                Frequently Asked <span className="italic font-normal text-[#A79277]">Questions</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#57483E] leading-relaxed">
                Everything you need to know about our design process, 45-day handover guarantee, 10-year comprehensive warranty, and itemized transparent pricing.
              </p>
            </div>

            {/* Support & Consultation Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#EAD8C0]/40 border border-[#D1BB9E] shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#A79277] text-[#FEFAF6] flex items-center justify-center shadow-xs">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif-luxury font-bold text-base text-[#2C221E]">
                    Have a unique floorplan?
                  </div>
                  <div className="text-[11px] text-[#57483E]">
                    Talk directly to our chief design architect
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#57483E] leading-relaxed">
                Our team can review your custom CAD blueprints, Vastu alignment, and modular kitchen requirements 1-on-1.
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-2">
                <button
                  onClick={onOpenConsultation}
                  className="w-full px-5 py-3 rounded-full bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md border border-[#FEFAF6]/20"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Book Free 3D Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href="tel:18004199999"
                  className="w-full px-5 py-2.5 rounded-full bg-[#FEFAF6] hover:bg-[#EAD8C0] text-[#2C221E] font-semibold text-xs border border-[#D1BB9E] transition-all flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#A79277]" />
                  <span>Call Toll-Free: 1800-419-9999</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Full-Canvas Accordion Cards */}
          <div className="lg:col-span-8 space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-[#FEFAF6] border-[#A79277] shadow-md ring-1 ring-[#A79277]/40'
                      : 'bg-[#FEFAF6] border-[#D1BB9E]/60 shadow-xs hover:border-[#A79277]/60'
                  }`}
                >
                  <button
                    onClick={() => toggle(faq.id)}
                    className="w-full p-5 sm:p-7 text-left flex items-center justify-between gap-4 cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-serif-luxury font-bold text-sm sm:text-base text-[#A79277] mt-0.5 min-w-[24px]">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#8C7A75] tracking-widest block mb-1">
                          {faq.category}
                        </span>
                        <h3 className="font-serif-luxury font-bold text-base sm:text-lg lg:text-xl text-[#2C221E] group-hover:text-[#A79277] transition-colors">
                          {faq.question}
                        </h3>
                      </div>
                    </div>
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-[#A79277] text-[#FEFAF6] shadow-sm'
                          : 'bg-[#EAD8C0]/70 text-[#2C221E] group-hover:bg-[#EAD8C0]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-7 pb-6 pl-12 sm:pl-14 text-xs sm:text-sm text-[#57483E] leading-relaxed border-t border-[#EAD8C0]/60 pt-4 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
