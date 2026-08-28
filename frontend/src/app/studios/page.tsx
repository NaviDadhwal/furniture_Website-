'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { StudioVisitModal } from '@/components/modals/StudioVisitModal';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { MapPin, Phone, Clock, Sparkles, Car, Coffee, ShieldCheck, CheckCircle2, Navigation, Star } from 'lucide-react';
import { STUDIO_LOCATIONS, CITIES } from '@/lib/constants';

export default function StudiosPage() {
  const [selectedCity, setSelectedCity] = useState<string>('All Cities');
  const [activeModalCity, setActiveModalCity] = useState<string>('Patiala');
  const [studioVisitOpen, setStudioVisitOpen] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);

  const filteredStudios = selectedCity === 'All Cities'
    ? STUDIO_LOCATIONS
    : STUDIO_LOCATIONS.filter((s) => s.city.toLowerCase() === selectedCity.toLowerCase());

  const handleBookVisit = (cityName: string) => {
    setActiveModalCity(cityName);
    setStudioVisitOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#FEFAF6] text-[#2C221E]">
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={(city?: any) => handleBookVisit(typeof city === 'string' ? city : 'Patiala')}
      />

      {/* Hero Header */}
      <section className="pt-36 sm:pt-44 pb-16 bg-gradient-to-b from-[#2C221E] via-[#241D19] to-[#2C221E] text-[#FEFAF6] relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#A79277]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#D1BB9E]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A79277]/20 text-[#D1BB9E] text-xs font-bold uppercase tracking-widest mb-4 border border-[#D1BB9E]/30">
            <MapPin className="w-3.5 h-3.5 text-[#D1BB9E]" /> Experience Centres Nationwide
          </div>
          <h1 className="font-serif-luxury font-bold text-3xl sm:text-5xl lg:text-6xl text-[#FEFAF6] tracking-tight max-w-4xl mx-auto leading-tight">
            Touch, Feel & Experience Luxury <br />
            <span className="gold-gradient-text italic font-normal">At Our Design Experience Studios</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#EAD8C0] max-w-2xl mx-auto leading-relaxed">
            Step into our architectural studios to test German Blum kitchen lift mechanisms, touch 500+ authentic veneer & quartz finishes, and explore full-scale luxury walk-in wardrobe mockups.
          </p>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-[#D1BB9E] flex-wrap">
            <span className="flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-[#A79277]" /> Free Valet Parking Included
            </span>
            <span className="flex items-center gap-1.5">
              <Coffee className="w-3.5 h-3.5 text-[#A79277]" /> Artisanal Coffee Bar & Lounge
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#A79277]" /> 3D VR Simulation Lounge
            </span>
          </div>
        </div>
      </section>

      {/* Flagship Hub Spotlight (Patiala) */}
      <section className="py-12 bg-[#EAD8C0]/40 border-b border-[#D1BB9E]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FEFAF6] rounded-3xl p-8 sm:p-12 border border-[#D1BB9E]/70 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A79277] text-[#FEFAF6] text-xs font-bold uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 fill-[#FEFAF6]" /> Flagship Headquarters & Manufacturing Hub
              </div>
              <h2 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#2C221E]">
                Patiala Innovation Centre & Factory
              </h2>
              <p className="text-xs sm:text-sm text-[#57483E] leading-relaxed">
                Spanning over 25,000 sq.ft at Focal Point Patiala, our primary flagship atelier combines a 10,000 sq.ft state-of-the-art experiential walk-in gallery with our ISO 9001 German CNC automation facility.
              </p>
              <div className="space-y-2 pt-2 text-xs text-[#4A3E38]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#A79277] flex-shrink-0" />
                  <strong>Address:</strong> D-299 Focal Point, Patiala-147001, Punjab
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#A79277] flex-shrink-0" />
                  <strong>Direct Phone:</strong> +91 175 299 4445 / 1800-419-9999
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#A79277] flex-shrink-0" />
                  <strong>Hours:</strong> Open All 7 Days: 10:30 AM – 8:30 PM
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#2C221E] text-[#FEFAF6] flex flex-col justify-between h-full shadow-md">
              <div>
                <h3 className="font-serif-luxury font-bold text-lg text-[#FEFAF6] mb-2">Book Patiala VIP Visit</h3>
                <p className="text-xs text-[#EAD8C0] leading-relaxed mb-4">
                  Meet our Principal Architects for a complimentary 1-on-1 space planning and material consultation.
                </p>
                <div className="space-y-1.5 text-xs text-[#D1BB9E] mb-6">
                  <div className="flex items-center gap-1.5">✓ Reserved valet parking stall</div>
                  <div className="flex items-center gap-1.5">✓ Live VR walkthrough of your floor plan</div>
                  <div className="flex items-center gap-1.5">✓ Complete factory tour on request</div>
                </div>
              </div>

              <button
                onClick={() => handleBookVisit('Patiala')}
                className="w-full py-3 rounded-xl bg-[#A79277] text-[#FEFAF6] hover:bg-[#8F795E] text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm border border-[#FEFAF6]/20"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FEFAF6]" />
                <span>Reserve VIP Experience Pass</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* City Filter Strip */}
      <section className="py-6 bg-[#FEFAF6] border-b border-[#D1BB9E]/50 sticky top-20 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-[#2C221E] uppercase tracking-wider flex items-center gap-1 mr-2 flex-shrink-0">
              Filter By City:
            </span>
            {['All Cities', ...CITIES].map((city) => {
              const active = selectedCity === city;
              return (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#A79277] text-[#FEFAF6] shadow-md border border-[#FEFAF6]/20'
                      : 'bg-[#EAD8C0]/50 text-[#2C221E] border border-[#D1BB9E] hover:bg-[#EAD8C0]'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio Directory Cards Grid */}
      <section className="py-16 sm:py-24 bg-[#FEFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStudios.map((studio, idx) => (
              <div
                key={idx}
                className="bg-[#FEFAF6] rounded-3xl p-6 sm:p-8 border border-[#D1BB9E]/60 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between hover:border-[#A79277] group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#EAD8C0] text-[#2C221E] text-xs font-bold uppercase tracking-wider border border-[#D1BB9E]">
                      {studio.city}
                    </span>
                    <span className="text-[11px] text-[#A79277] font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> 7 Days Open
                    </span>
                  </div>

                  <h3 className="font-serif-luxury font-bold text-xl text-[#2C221E] mb-3 group-hover:text-[#A79277] transition-colors">
                    {studio.name}
                  </h3>

                  <div className="space-y-2.5 text-xs text-[#57483E] mb-6">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#A79277] mt-0.5 flex-shrink-0" />
                      <span>{studio.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#A79277] flex-shrink-0" />
                      <span>{studio.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#8C7A75]">
                      <Clock className="w-4 h-4 text-[#A79277] flex-shrink-0" />
                      <span>{studio.timings}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#EAD8C0]/30 border border-[#D1BB9E]/60 text-xs text-[#4A3E38] space-y-1 mb-6">
                    <div className="font-semibold text-[#2C221E] text-[11px] uppercase tracking-wider">Studio Highlights:</div>
                    <div className="text-[11px] text-[#57483E]">• Full modular kitchen & island mockup</div>
                    <div className="text-[11px] text-[#57483E]">• Walk-in wardrobe suites & 500+ finishes</div>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-[#EAD8C0]">
                  <button
                    onClick={() => handleBookVisit(studio.city)}
                    className="w-full py-2.5 rounded-xl bg-[#A79277] hover:bg-[#8F795E] text-[#FEFAF6] text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm border border-[#FEFAF6]/20"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FEFAF6]" />
                    <span>Book VIP Valet Pass</span>
                  </button>
                  <a
                    href={`tel:${studio.phone.split('/')[0].trim()}`}
                    className="w-full py-2 rounded-xl bg-[#EAD8C0]/50 hover:bg-[#EAD8C0] text-[#2C221E] text-xs font-semibold transition-all flex items-center justify-center gap-1.5 border border-[#D1BB9E]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#A79277]" />
                    <span>Call Studio Reception</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />

      <FloatingCTA
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={() => setStudioVisitOpen(true)}
      />

      <StudioVisitModal
        isOpen={studioVisitOpen}
        onClose={() => setStudioVisitOpen(false)}
        selectedCity={activeModalCity}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </main>
  );
}
