'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Calculator, Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenStudioVisit?: (city?: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenStudioVisit }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Why Choose Us', href: '/why-choose-us' },
    { name: 'Designs Lookbook', href: '/designs' },
    { name: 'How We Serve', href: '/how-we-serve' },
    { name: 'Cost Estimator', href: '/cost-estimator' },
  ];

  return (
    <>
      {/* Top micro-announcement bar */}
      <div className="bg-[#2C221E] text-[#FEFAF6] py-2 px-4 text-xs font-medium tracking-wide text-center flex items-center justify-center gap-4 transition-all border-b border-[#A79277]/20">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D1BB9E]" />
          Flat 10-Year Warranty • 45-Day Move-in Guarantee
        </span>
        <span className="hidden md:inline text-[#D1BB9E]/40">•</span>
        <span className="hidden md:inline-flex items-center gap-1 text-[#D1BB9E]">
          Direct Factory Precision • 100% Transparent BOQ
        </span>
        <span className="hidden lg:inline text-[#D1BB9E]/40">•</span>
        <a href="tel:18004199999" className="hidden lg:inline-flex items-center gap-1 text-[#EAD8C0] hover:text-[#FEFAF6]">
          <PhoneCall className="w-3 h-3 text-[#D1BB9E]" /> 1800-419-9999 (Toll Free)
        </a>
      </div>

      {/* Floating Header Spanning Full Canvas Width */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-out px-2 sm:px-4 lg:px-6 ${
          isScrolled ? 'top-3 md:top-4' : 'top-8 md:top-12'
        }`}
      >
        <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto">
          <nav className="glass-panel rounded-full shadow-[0_8px_32px_rgba(44,34,30,0.08)] border border-[#D1BB9E]/50 flex items-center justify-between px-3 sm:px-6 py-2 sm:py-2.5">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group flex-shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#A79277] flex items-center justify-center text-[#FEFAF6] font-serif-luxury font-bold text-sm sm:text-lg shadow-sm group-hover:scale-105 transition-transform border border-[#FEFAF6]/30">
                SH
              </div>
              <div className="flex flex-col">
                <span className="font-serif-luxury font-bold text-[#2C221E] text-sm sm:text-lg tracking-tight leading-none">
                  Spiritual Home
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.18em] uppercase font-semibold text-[#A79277] leading-none mt-0.5">
                  Bespoke Interiors
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A3E38]">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition-all px-4 py-1.5 rounded-full ${
                      isActive
                        ? 'text-[#A79277] font-bold bg-[#EAD8C0]/50 shadow-xs'
                        : 'hover:text-[#A79277]'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
              {/* Quick Admin Portal Access Icon */}
              <Link
                href="/admin"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#EAD8C0]/40 hover:bg-[#A79277] text-[#2C221E] hover:text-[#FEFAF6] flex items-center justify-center transition-all border border-[#D1BB9E] shadow-2xs group"
                title="Admin Leads Portal"
                aria-label="Admin Leads Portal"
              >
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A79277] group-hover:text-[#FEFAF6] transition-colors" />
              </Link>

              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full text-[11px] sm:text-sm font-semibold bg-[#A79277] text-[#FEFAF6] hover:bg-[#8F795E] transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer border border-[#FEFAF6]/20 whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FEFAF6] animate-pulse" />
                <span className="hidden xs:inline sm:inline">Book Consultation</span>
                <span className="inline xs:hidden sm:hidden">Consult</span>
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 sm:p-2 rounded-full hover:bg-black/5 text-[#2C221E]"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>

          {/* Mobile drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-2 bg-[#FEFAF6]/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-[#D1BB9E] animate-in fade-in slide-in-from-top-4">
              <div className="flex flex-col gap-3 text-base font-medium text-[#4A3E38]">
                <Link
                  href="/why-choose-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 border-b border-[#EAD8C0] flex items-center justify-between ${pathname === '/why-choose-us' ? 'text-[#A79277] font-bold' : 'hover:text-[#A79277]'}`}
                >
                  <span>Why Choose Spiritual Home</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/designs"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 border-b border-[#EAD8C0] flex items-center justify-between ${pathname === '/designs' ? 'text-[#A79277] font-bold' : 'hover:text-[#A79277]'}`}
                >
                  <span>Designs Lookbook</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/how-we-serve"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 border-b border-[#EAD8C0] flex items-center justify-between ${pathname === '/how-we-serve' ? 'text-[#A79277] font-bold' : 'hover:text-[#A79277]'}`}
                >
                  <span>How We Serve You (Process)</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/cost-estimator"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 border-b border-[#EAD8C0] flex items-center justify-between text-[#A79277] font-semibold ${pathname === '/cost-estimator' ? 'font-bold' : ''}`}
                >
                  <span className="flex items-center gap-2">
                    <Calculator className="w-4 h-4" />
                    Instant Cost Estimator
                  </span>
                  <span>→</span>
                </Link>

                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 border-b border-[#EAD8C0] flex items-center justify-between text-[#57483E] hover:text-[#2C221E]"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4 text-[#A79277]" />
                    Admin Leads Portal
                  </span>
                  <span>→</span>
                </Link>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenConsultation();
                    }}
                    className="w-full py-3.5 rounded-xl bg-[#A79277] text-[#FEFAF6] font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:bg-[#8F795E] cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#FEFAF6]" />
                    Book Free 1-on-1 Consultation
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
