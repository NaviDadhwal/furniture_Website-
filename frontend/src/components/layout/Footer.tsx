'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenConsultation: () => void;
  onOpenStudioVisit?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation, onOpenStudioVisit }) => {
  return (
    <footer className="bg-[#241D19] text-[#EAD8C0] pt-16 pb-12 border-t border-[#A79277]/25 w-full">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#A79277] flex items-center justify-center text-[#FEFAF6] font-serif-luxury font-bold text-lg shadow-md border border-[#FEFAF6]/20">
                SH
              </div>
              <span className="font-serif-luxury font-bold text-[#FEFAF6] text-2xl tracking-tight">
                Spiritual Home Solutions
              </span>
            </div>
            <p className="text-sm text-[#EAD8C0]/80 leading-relaxed max-w-sm">
              India's premier bespoke luxury interior design atelier. We transform apartments, penthouses, and villas into sacred, harmonious sanctuaries crafted for generational living.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a 
                href="https://www.instagram.com/spiritualhomesolutions4445/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-[#2C221E] border border-[#A79277]/30 flex items-center justify-center text-[#D1BB9E] hover:bg-[#A79277] hover:text-[#FEFAF6] hover:scale-105 transition-all shadow-sm group" 
                aria-label="Instagram: @spiritualhomesolutions4445"
                title="Instagram: @spiritualhomesolutions4445"
              >
                <svg className="w-4 h-4 fill-current group-hover:text-white" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a 
                href="https://www.facebook.com/spiritualhomesolutions" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-[#2C221E] border border-[#A79277]/30 flex items-center justify-center text-[#D1BB9E] hover:bg-[#A79277] hover:text-[#FEFAF6] hover:scale-105 transition-all shadow-sm group" 
                aria-label="Facebook: Spiritual Home Solutions"
                title="Facebook: Spiritual Home Solutions"
              >
                <svg className="w-4 h-4 fill-current group-hover:text-white" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
              <a 
                href="mailto:Spiritualhomesolutions4445@gmail.com"
                className="w-10 h-10 rounded-full bg-[#2C221E] border border-[#A79277]/30 flex items-center justify-center text-[#D1BB9E] hover:bg-[#A79277] hover:text-[#FEFAF6] hover:scale-105 transition-all shadow-sm group" 
                aria-label="Email Us"
                title="Email: Spiritualhomesolutions4445@gmail.com"
              >
                <Mail className="w-4 h-4 group-hover:text-white" />
              </a>
            </div>

            <div className="mt-4 text-xs text-[#D1BB9E]">
              📸 Instagram: <span className="text-[#FEFAF6] font-medium">@spiritualhomesolutions4445</span>
            </div>
          </div>

          {/* Col 2: Designs & Offerings */}
          <div>
            <h5 className="font-serif-luxury font-bold text-[#FEFAF6] text-base mb-4 tracking-wide">
              Designs & Spaces
            </h5>
            <ul className="space-y-2.5 text-sm text-[#EAD8C0]/80">
              <li><Link href="/designs/modular-kitchen" className="hover:text-[#FEFAF6] transition-colors">Modular Kitchens</Link></li>
              <li><Link href="/designs/living-room" className="hover:text-[#FEFAF6] transition-colors">Living Room Designs</Link></li>
              <li><Link href="/designs/wardrobe" className="hover:text-[#FEFAF6] transition-colors">Wardrobes & Walk-in Suites</Link></li>
              <li><Link href="/designs/bedroom" className="hover:text-[#FEFAF6] transition-colors">Master Bedrooms</Link></li>
              <li><Link href="/designs/bathroom" className="hover:text-[#FEFAF6] transition-colors">Luxury Bathrooms & Vanities</Link></li>
              <li><Link href="/designs/puja-room" className="hover:text-[#FEFAF6] transition-colors">Pooja Mandir Sanctums</Link></li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h5 className="font-serif-luxury font-bold text-[#FEFAF6] text-base mb-4 tracking-wide">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-sm text-[#EAD8C0]/80">
              <li><Link href="/why-choose-us" className="hover:text-[#FEFAF6] transition-colors">Why Choose Us</Link></li>
              <li><Link href="/designs" className="hover:text-[#FEFAF6] transition-colors">Designs Lookbook</Link></li>
              <li><Link href="/cost-estimator" className="hover:text-[#FEFAF6] transition-colors">Interior Cost Estimator</Link></li>
              <li><Link href="/how-we-serve" className="hover:text-[#FEFAF6] transition-colors">Our 6-Step Methodology</Link></li>
              <li><Link href="/process" className="hover:text-[#FEFAF6] transition-colors">45-Day Move-in Guarantee</Link></li>
              <li><button onClick={onOpenConsultation} className="hover:text-[#FEFAF6] text-left transition-colors text-[#D1BB9E] cursor-pointer">Book Free Consultation</button></li>
            </ul>
          </div>

          {/* Col 4: Corporate Headquarters & Manufacturing Hub */}
          <div>
            <h5 className="font-serif-luxury font-bold text-[#FEFAF6] text-base mb-4 tracking-wide">
              Headquarters & Hub
            </h5>
            <ul className="space-y-2.5 text-sm text-[#EAD8C0]/80">
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D1BB9E] mt-0.5 flex-shrink-0" />
                <span><strong>Manufacturing Hub:</strong> D-299 Focal Point, Patiala-147001, Punjab</span>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D1BB9E] mt-0.5 flex-shrink-0" />
                <span><strong>Pan-India Service:</strong> Delivering across all major metropolitan regions</span>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-[#A79277]/20 text-xs text-[#EAD8C0]/80 space-y-1.5">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D1BB9E] flex-shrink-0" /> 
                <a href="tel:18004199999" className="hover:text-[#FEFAF6]">1800-419-9999</a> / <a href="tel:+911752994445" className="hover:text-[#FEFAF6]">+91 175 299 4445</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D1BB9E] flex-shrink-0" /> 
                <a href="mailto:Spiritualhomesolutions4445@gmail.com" className="hover:text-[#FEFAF6] truncate">Spiritualhomesolutions4445@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-[#A79277]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EAD8C0]/60 gap-4">
          <p>© {new Date().getFullYear()} Spiritual Home Solutions Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#FEFAF6] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#FEFAF6] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#FEFAF6] transition-colors">Warranty Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
