'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Calendar, Calculator, Menu, X, ChevronDown, PhoneCall, ShieldCheck } from 'lucide-react';
import { CITIES } from '@/lib/constants';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenStudioVisit: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenStudioVisit }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);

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

  return (
    <>
      {/* Top micro-announcement bar */}
      <div className="bg-[#54211B] text-[#FBF3DC] py-2 px-4 text-xs font-medium tracking-wide text-center flex items-center justify-center gap-4 transition-all">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
          Flat 10-Year Warranty • 45-Day Move-in Guarantee
        </span>
        <span className="hidden md:inline text-white/30">•</span>
        <button 
          onClick={onOpenStudioVisit}
          className="hidden md:inline-flex items-center gap-1 text-[#DFBA73] hover:underline cursor-pointer"
        >
          Visit Experience Centre across 8 Cities →
        </button>
        <span className="hidden lg:inline text-white/30">•</span>
        <a href="tel:18004199999" className="hidden lg:inline-flex items-center gap-1 text-white/90 hover:text-white">
          <PhoneCall className="w-3 h-3 text-[#DFBA73]" /> 1800-419-9999 (Toll Free)
        </a>
      </div>

      {/* Floating Pill Header */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-out px-4 sm:px-6 lg:px-8 ${
          isScrolled ? 'top-3 md:top-4' : 'top-8 md:top-12'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <nav className="glass-panel rounded-full py-2.5 px-4 sm:px-6 flex items-center justify-between shadow-[0_8px_32px_rgba(84,33,27,0.12)] border border-white/60">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-[#54211B] flex items-center justify-center text-[#FBF3DC] font-serif-luxury font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
                SH
              </div>
              <div className="flex flex-col">
                <span className="font-serif-luxury font-bold text-[#54211B] text-base sm:text-lg tracking-tight leading-none">
                  Spiritual Home
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#C5A059] leading-none mt-0.5">
                  Bespoke Interiors
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A3B39]">
              <a href="#offerings" className="hover:text-[#54211B] transition-colors">
                Solutions
              </a>
              <a href="#calculator" className="hover:text-[#54211B] transition-colors flex items-center gap-1">
                <Calculator className="w-3.5 h-3.5 text-[#C85038]" />
                Cost Estimator
              </a>
              <a href="#how-we-serve" className="hover:text-[#54211B] transition-colors">
                How We Serve
              </a>
              <a href="#glimpse" className="hover:text-[#54211B] transition-colors">
                Inspiration Gallery
              </a>
              <a href="#milestones" className="hover:text-[#54211B] transition-colors">
                45-Day Process
              </a>

              {/* Cities Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                  onBlur={() => setTimeout(() => setCityDropdownOpen(false), 200)}
                  className="flex items-center gap-1 hover:text-[#54211B] transition-colors cursor-pointer"
                >
                  Studios <ChevronDown className={`w-3.5 h-3.5 transition-transform ${cityDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {cityDropdownOpen && (
                  <div className="absolute top-full right-0 mt-3 w-52 bg-white rounded-2xl shadow-xl border border-[#E8DFD8] p-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-[#8C7A75] px-3 py-1.5 border-b border-[#F0EAE4]">
                      Experience Centres
                    </div>
                    <div className="py-1">
                      {CITIES.map((city) => (
                        <button
                          key={city}
                          onClick={() => {
                            setCityDropdownOpen(false);
                            onOpenStudioVisit();
                          }}
                          className="w-full text-left px-3 py-2 text-xs text-[#54211B] hover:bg-[#FBF3DC] rounded-lg transition-colors font-medium flex items-center justify-between"
                        >
                          {city} Studio
                          <span className="text-[10px] text-[#C5A059] font-normal">Book Visit →</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="#calculator"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#F5EFEB] text-[#54211B] hover:bg-[#EBE2DA] transition-all border border-[#DACDC3]"
              >
                <Calculator className="w-3.5 h-3.5 text-[#C85038]" />
                Estimate Cost
              </a>

              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#54211B] text-[#FBF3DC] hover:bg-[#3D1713] transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#DFBA73] animate-pulse" />
                <span>Book Consultation</span>
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full hover:bg-black/5 text-[#54211B]"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>

          {/* Mobile drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-2 glass-panel rounded-3xl p-6 shadow-2xl border border-white/80 animate-in fade-in slide-in-from-top-4">
              <div className="flex flex-col gap-4 text-base font-medium text-[#4A3B39]">
                <a
                  href="#offerings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-black/5 flex items-center justify-between"
                >
                  Solutions & Products <span>→</span>
                </a>
                <a
                  href="#calculator"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-black/5 flex items-center justify-between text-[#C85038] font-semibold"
                >
                  Instant Cost Calculator <span>→</span>
                </a>
                <a
                  href="#how-we-serve"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-black/5 flex items-center justify-between"
                >
                  How We Serve (5 Steps) <span>→</span>
                </a>
                <a
                  href="#glimpse"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-black/5 flex items-center justify-between"
                >
                  Inspiration Gallery <span>→</span>
                </a>
                <a
                  href="#milestones"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-black/5 flex items-center justify-between"
                >
                  45-Day Handover Guarantee <span>→</span>
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-black/5 flex items-center justify-between"
                >
                  Frequently Asked Questions <span>→</span>
                </a>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenStudioVisit();
                    }}
                    className="w-full py-3 rounded-xl bg-[#F5EFEB] text-[#54211B] font-semibold text-sm flex items-center justify-center gap-2 border border-[#DACDC3]"
                  >
                    <Calendar className="w-4 h-4 text-[#C5A059]" />
                    Book Studio Experience Visit
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenConsultation();
                    }}
                    className="w-full py-3 rounded-xl bg-[#54211B] text-[#FBF3DC] font-semibold text-sm flex items-center justify-center gap-2 shadow-md"
                  >
                    <Sparkles className="w-4 h-4 text-[#DFBA73]" />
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
