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
    <section id="faq" className="py-20 sm:py-28 bg-[#F9FAF7] w-full border-t border-[#8DB633]/20">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Sticky Header & Quick Contact Banner */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F5E5] text-[#8DB633] text-xs font-bold uppercase tracking-wider mb-3 border border-[#8DB633]/30">
                <HelpCircle className="w-3.5 h-3.5 text-[#8DB633]" /> Clarity & Transparency
              </div>
              <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#23272A] tracking-tight">
                Frequently Asked <span className="italic font-normal text-[#8DB633]">Questions</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#525D54] leading-relaxed">
                Everything you need to know about our design process, 45-day handover guarantee, 10-year comprehensive warranty, and itemized transparent pricing.
              </p>
            </div>

            {/* Support & Consultation Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#F0F5E5]/60 border border-[#8DB633]/30 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#8DB633] text-white flex items-center justify-center shadow-xs">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif-luxury font-bold text-base text-[#23272A]">
                    Have a unique floorplan?
                  </div>
                  <div className="text-[11px] text-[#525D54]">
                    Talk directly to our chief design architect
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#525D54] leading-relaxed">
                Our team can review your custom CAD blueprints, Vastu alignment, and modular kitchen requirements 1-on-1.
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-2">
                <button
                  onClick={onOpenConsultation}
                  className="w-full px-5 py-3 rounded-full bg-[#8DB633] hover:bg-[#759C20] text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md border border-white/20"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Book Free 3D Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href="tel:18004199999"
                  className="w-full px-5 py-2.5 rounded-full bg-white hover:bg-[#F0F5E5] text-[#23272A] font-semibold text-xs border border-[#8DB633]/30 transition-all flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#8DB633]" />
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
                      ? 'bg-white border-[#8DB633] shadow-md ring-1 ring-[#8DB633]/40'
                      : 'bg-white border-[#8DB633]/25 shadow-xs hover:border-[#8DB633]'
                  }`}
                >
                  <button
                    onClick={() => toggle(faq.id)}
                    className="w-full p-5 sm:p-7 text-left flex items-center justify-between gap-4 cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-serif-luxury font-bold text-sm sm:text-base text-[#8DB633] mt-0.5 min-w-[24px]">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#6E7A71] tracking-widest block mb-1">
                          {faq.category}
                        </span>
                        <h3 className="font-serif-luxury font-bold text-base sm:text-lg lg:text-xl text-[#23272A] group-hover:text-[#8DB633] transition-colors">
                          {faq.question}
                        </h3>
                      </div>
                    </div>
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-[#8DB633] text-white shadow-sm'
                          : 'bg-[#F0F5E5] text-[#23272A] group-hover:bg-[#E1E8DC]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-7 pb-6 pl-12 sm:pl-14 text-xs sm:text-sm text-[#525D54] leading-relaxed border-t border-[#E1E8DC] pt-4 animate-in fade-in duration-200">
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
