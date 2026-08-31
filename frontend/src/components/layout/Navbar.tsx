'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Calculator, Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';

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
      <div className="bg-[#181B1D] text-[#F9FAF7] py-2 px-4 text-xs font-medium tracking-wide text-center flex items-center justify-center gap-4 transition-all border-b border-white/10">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#7A9E2D]" />
          Flat 10-Year Warranty • 45-Day Move-in Guarantee
        </span>
        <span className="hidden md:inline text-white/30">•</span>
        <span className="hidden md:inline-flex items-center gap-1 text-[#C8DC89]">
          Direct Factory Precision • 100% Transparent BOQ
        </span>
        <span className="hidden lg:inline text-white/30">•</span>
        <a href="tel:18004199999" className="hidden lg:inline-flex items-center gap-1 text-neutral-300 hover:text-[#7A9E2D] transition-colors">
          <PhoneCall className="w-3 h-3 text-[#7A9E2D]" /> 1800-419-9999 (Toll Free)
        </a>
      </div>

      {/* Floating Header Spanning Full Canvas Width */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-out px-2 sm:px-4 lg:px-6 ${
          isScrolled ? 'top-3 md:top-4' : 'top-8 md:top-12'
        }`}
      >
        <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto">
          <nav className="glass-panel rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-black/10 flex items-center justify-between px-3 sm:px-6 py-2 sm:py-2.5 bg-white/95">
            {/* Brand Logo */}
            <BrandLogo href="/" size="md" />

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-5 text-sm font-semibold text-[#3A4145]">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition-all px-4 py-1.5 rounded-full ${
                      isActive
                        ? 'text-[#181B1D] font-bold bg-neutral-100 border border-neutral-200 shadow-2xs'
                        : 'hover:text-[#181B1D] hover:bg-neutral-100/60'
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
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-neutral-100 hover:bg-[#181B1D] text-[#23272A] hover:text-white flex items-center justify-center transition-all border border-neutral-200 shadow-2xs group"
                title="Admin Leads Portal"
                aria-label="Admin Leads Portal"
              >
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#525D54] group-hover:text-white transition-colors" />
              </Link>

              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full text-[11px] sm:text-sm font-semibold bg-[#181B1D] hover:bg-[#7A9E2D] text-white transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer border border-white/10 whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C8DC89] animate-pulse" />
                <span className="hidden xs:inline sm:inline">Book Consultation</span>
                <span className="inline xs:hidden sm:hidden">Consult</span>
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 sm:p-2 rounded-full hover:bg-black/5 text-[#23272A]"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>

          {/* Mobile drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-2 bg-white/98 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-neutral-200 animate-in fade-in slide-in-from-top-4">
              <div className="flex flex-col gap-3 text-base font-medium text-[#3A4145]">
                <Link
                  href="/why-choose-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 border-b border-neutral-100 flex items-center justify-between ${pathname === '/why-choose-us' ? 'text-[#181B1D] font-bold' : 'hover:text-[#7A9E2D]'}`}
                >
                  <span>Why Choose Spiritual Home</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/designs"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 border-b border-neutral-100 flex items-center justify-between ${pathname === '/designs' ? 'text-[#181B1D] font-bold' : 'hover:text-[#7A9E2D]'}`}
                >
                  <span>Designs Lookbook</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/how-we-serve"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 border-b border-neutral-100 flex items-center justify-between ${pathname === '/how-we-serve' ? 'text-[#181B1D] font-bold' : 'hover:text-[#7A9E2D]'}`}
                >
                  <span>How We Serve You (Process)</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/cost-estimator"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 border-b border-neutral-100 flex items-center justify-between text-[#7A9E2D] font-semibold ${pathname === '/cost-estimator' ? 'font-bold' : ''}`}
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
                  className="py-2.5 border-b border-neutral-100 flex items-center justify-between text-[#3A4145] hover:text-[#181B1D]"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4 text-[#7A9E2D]" />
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
                    className="w-full py-3.5 rounded-xl bg-[#7A9E2D] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:bg-[#688723] cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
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
