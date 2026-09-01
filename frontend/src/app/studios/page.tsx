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
    <main className="min-h-screen bg-[#F9FAF7] text-[#23272A]">
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenStudioVisit={(city?: any) => handleBookVisit(typeof city === 'string' ? city : 'Patiala')}
      />

      {/* Hero Header */}
      <section className="pt-36 sm:pt-44 pb-16 bg-gradient-to-b from-[#181B1D] via-[#23272A] to-[#181B1D] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#7A9E2D]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#C8DC89]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-widest mb-4 border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-[#7A9E2D]" /> Experience Centres Nationwide
          </div>
          <h1 className="font-serif-luxury font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight max-w-4xl mx-auto leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
            Touch, Feel & Experience Luxury <br />
            <span className="text-[#C8DC89] italic font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">At Our Design Experience Studios</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed font-light">
            Step into our architectural studios to test German Blum kitchen lift mechanisms, touch 500+ authentic veneer & quartz finishes, and explore full-scale luxury walk-in wardrobe mockups.
          </p>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-neutral-300 flex-wrap">
            <span className="flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-[#7A9E2D]" /> Free Valet Parking Included
            </span>
            <span className="flex items-center gap-1.5">
              <Coffee className="w-3.5 h-3.5 text-[#7A9E2D]" /> Artisanal Coffee Bar & Lounge
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#7A9E2D]" /> 3D Design Simulation Lounge
            </span>
          </div>
        </div>
      </section>

      {/* Flagship Hub Spotlight (Patiala) */}
      <section className="py-12 bg-neutral-100/70 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7A9E2D] text-white text-xs font-bold uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 fill-white text-[#7A9E2D]" /> Flagship Headquarters & Manufacturing Hub
              </div>
              <h2 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#181B1D]">
                Patiala Innovation Centre & Factory
              </h2>
              <p className="text-xs sm:text-sm text-[#5A625C] leading-relaxed">
                Spanning over 25,000 sq.ft at Focal Point Patiala, our primary flagship atelier combines a 10,000 sq.ft state-of-the-art experiential walk-in gallery with our ISO 9001 German CNC automation facility.
              </p>
              <div className="space-y-2 pt-2 text-xs text-[#3A4145]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#7A9E2D] flex-shrink-0" />
                  <strong>Address:</strong> D-299 Focal Point, Patiala-147001, Punjab
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#7A9E2D] flex-shrink-0" />
                  <strong>Direct Phone:</strong> +91 89880 94445 / +91 175 299 4445
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#7A9E2D] flex-shrink-0" />
                  <strong>Hours:</strong> Open All 7 Days: 10:30 AM – 8:30 PM
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#181B1D] text-white flex flex-col justify-between h-full shadow-md">
              <div>
                <h3 className="font-serif-luxury font-bold text-lg text-white mb-2">Book Patiala VIP Visit</h3>
                <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                  Meet our Principal Architects for a complimentary 1-on-1 space planning and material consultation.
                </p>
                <div className="space-y-1.5 text-xs text-neutral-300 mb-6">
                  <div className="flex items-center gap-1.5">✓ Reserved valet parking stall</div>
                  <div className="flex items-center gap-1.5">✓ Live VR walkthrough of your floor plan</div>
                  <div className="flex items-center gap-1.5">✓ Complete factory tour on request</div>
                </div>
              </div>

              <button
                onClick={() => handleBookVisit('Patiala')}
                className="w-full py-3 rounded-xl bg-[#7A9E2D] text-white hover:bg-[#688723] text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm border border-white/20"
              >
                <Sparkles className="w-3.5 h-3.5 text-white" />
                <span>Reserve VIP Experience Pass</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* City Filter Strip */}
      <section className="py-6 bg-[#FAFAF8] border-b border-neutral-200 sticky top-20 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-[#181B1D] uppercase tracking-wider flex items-center gap-1 mr-2 flex-shrink-0">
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
                      ? 'bg-[#181B1D] text-white shadow-md'
                      : 'bg-white text-[#181B1D] border border-neutral-200 hover:bg-neutral-100'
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
      <section className="py-16 sm:py-24 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStudios.map((studio, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between hover:border-neutral-400 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider border border-neutral-200">
                      {studio.city}
                    </span>
                    <span className="text-[11px] text-[#7A9E2D] font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> 7 Days Open
                    </span>
                  </div>

                  <h3 className="font-serif-luxury font-bold text-xl text-[#181B1D] mb-3 group-hover:text-[#7A9E2D] transition-colors">
                    {studio.name}
                  </h3>

                  <div className="space-y-2.5 text-xs text-[#5A625C] mb-6">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#7A9E2D] mt-0.5 flex-shrink-0" />
                      <span>{studio.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#7A9E2D] flex-shrink-0" />
                      <span>{studio.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#6E7A71]">
                      <Clock className="w-4 h-4 text-[#7A9E2D] flex-shrink-0" />
                      <span>{studio.timings}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs text-[#3A4145] space-y-1 mb-6">
                    <div className="font-semibold text-[#181B1D] text-[11px] uppercase tracking-wider">Studio Highlights:</div>
                    <div className="text-[11px] text-[#5A625C]">• Full modular kitchen & island mockup</div>
                    <div className="text-[11px] text-[#5A625C]">• Walk-in wardrobe suites & 500+ finishes</div>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-neutral-200">
                  <button
                    onClick={() => handleBookVisit(studio.city)}
                    className="w-full py-2.5 rounded-xl bg-[#7A9E2D] hover:bg-[#688723] text-white text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm border border-white/20"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                    <span>Book VIP Valet Pass</span>
                  </button>
                  <a
                    href={`tel:${studio.phone.split('/')[0].trim()}`}
                    className="w-full py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#181B1D] text-xs font-semibold transition-all flex items-center justify-center gap-1.5 border border-neutral-200"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#7A9E2D]" />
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
