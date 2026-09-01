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
    <section id="faq" className="py-20 sm:py-28 bg-[#FAFAF8] w-full border-t border-neutral-200">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Sticky Header & Quick Contact Banner */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider mb-3 border border-neutral-200">
                <HelpCircle className="w-3.5 h-3.5 text-[#7A9E2D]" /> Clarity & Transparency
              </div>
              <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight">
                Frequently Asked <span className="italic font-normal">Questions</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#5A625C] leading-relaxed">
                Everything you need to know about our design process, 45-day handover guarantee, 5-year comprehensive warranty, and itemized transparent pricing.
              </p>
            </div>

            {/* Support & Consultation Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#181B1D] text-white flex items-center justify-center shadow-2xs">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif-luxury font-bold text-base text-[#181B1D]">
                    Have a unique floorplan?
                  </div>
                  <div className="text-[11px] text-[#5A625C]">
                    Talk directly to our chief design architect
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#5A625C] leading-relaxed">
                Our team can review your custom CAD blueprints, Vastu alignment, and modular kitchen requirements 1-on-1.
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-2">
                <button
                  onClick={onOpenConsultation}
                  className="w-full px-5 py-3 rounded-full bg-[#181B1D] hover:bg-[#7A9E2D] text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md border border-white/10"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C8DC89]" />
                  <span>Book Free 3D Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href="tel:+918988094445"
                  className="w-full px-5 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#181B1D] font-semibold text-xs border border-neutral-200 transition-all flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#5A625C]" />
                  <span>Call Direct: +91 89880 94445</span>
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
                      ? 'bg-white border-neutral-400 shadow-md ring-1 ring-black/5'
                      : 'bg-white border-neutral-200/90 shadow-2xs hover:border-neutral-300'
                  }`}
                >
                  <button
                    onClick={() => toggle(faq.id)}
                    className="w-full p-5 sm:p-7 text-left flex items-center justify-between gap-4 cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-serif-luxury font-bold text-sm sm:text-base text-[#181B1D] mt-0.5 min-w-[24px]">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#6E7A71] tracking-widest block mb-1">
                          {faq.category}
                        </span>
                        <h3 className="font-serif-luxury font-bold text-base sm:text-lg lg:text-xl text-[#181B1D] group-hover:text-[#7A9E2D] transition-colors">
                          {faq.question}
                        </h3>
                      </div>
                    </div>
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-[#181B1D] text-white shadow-sm'
                          : 'bg-neutral-100 text-[#181B1D] group-hover:bg-neutral-200'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-7 pb-6 pl-12 sm:pl-14 text-xs sm:text-sm text-[#5A625C] leading-relaxed border-t border-neutral-100 pt-4 animate-in fade-in duration-200">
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
