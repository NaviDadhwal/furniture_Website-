'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, Sparkles, Check, ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, RefreshCcw, Home, Info } from 'lucide-react';
import { PROPERTY_TYPES, ROOM_AREAS, LUXURY_TIERS, CITIES } from '@/lib/constants';
import { calculateLocalEstimate, submitEstimateLead } from '@/lib/api';
import { PropertyType, LuxuryTier, RoomArea, EstimateResult } from '@/types';

interface CalculatorSectionProps {
  onOpenConsultation: () => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({ onOpenConsultation }) => {
  // Wizard steps: 1 = Property, 2 = Rooms, 3 = Tier & Details
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form State
  const [propertyType, setPropertyType] = useState<PropertyType>('3 BHK');
  const [selectedAreas, setSelectedAreas] = useState<RoomArea[]>([
    'Living Room',
    'Modular Kitchen',
    'Master Bedroom',
    'Dining Area',
    'Pooja Unit',
  ]);
  const [luxuryTier, setLuxuryTier] = useState<LuxuryTier>('Luxury');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Bangalore');

  // Submission & Result state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Real-time live estimate preview
  const liveEstimate = useMemo(() => {
    return calculateLocalEstimate(propertyType, selectedAreas, luxuryTier);
  }, [propertyType, selectedAreas, luxuryTier]);

  const toggleRoom = (room: RoomArea) => {
    if (selectedAreas.includes(room)) {
      if (selectedAreas.length > 1) {
        setSelectedAreas(selectedAreas.filter((r) => r !== room));
      }
    } else {
      setSelectedAreas([...selectedAreas, room]);
    }
  };

  const handleSelectAllRooms = () => {
    if (selectedAreas.length === ROOM_AREAS.length) {
      setSelectedAreas(['Living Room', 'Modular Kitchen', 'Master Bedroom']);
    } else {
      setSelectedAreas(ROOM_AREAS.map((r) => r.id));
    }
  };

  const handleCalculateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || phone.length < 10) {
      setErrorMessage('Please provide your name and 10-digit mobile number');
      return;
    }
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const res = await submitEstimateLead({
        name,
        phone,
        email,
        city,
        propertyType,
        selectedAreas,
        luxuryTier,
      });

      if (res.success && res.data?.estimate) {
        setResult(res.data.estimate);
      } else {
        setResult(liveEstimate);
      }
    } catch (err) {
      setResult(liveEstimate);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setStep(1);
  };

  return (
    <section id="calculator" className="py-20 sm:py-28 bg-[#F5EFEB] relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#DFBA73]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#54211B]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#54211B] text-[#FBF3DC] text-xs font-bold uppercase tracking-widest mb-3 shadow-sm">
            <Calculator className="w-3.5 h-3.5 text-[#DFBA73]" /> Instant Transparent Pricing
          </div>
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2B1B18] tracking-tight">
            Estimate Your <span className="italic font-normal text-[#C85038]">Interior Cost</span> in 60 Seconds
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6E5A54] leading-relaxed">
            Select your BHK configuration, choose your spaces, and customize your luxury tier to receive an instant transparent BOQ estimate.
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl sm:rounded-[2.5rem] shadow-xl border border-[#E8DFD8] overflow-hidden">
          {result ? (
            /* Result Screen */
            <div className="p-8 sm:p-14 text-center animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DFBA73]/20 text-[#8C6627] text-xs font-bold uppercase tracking-wider mb-2">
                Estimate Calculated For {propertyType} ({luxuryTier})
              </div>

              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#2B1B18] mb-1">
                Estimated Project Cost Range
              </h3>
              <p className="text-xs sm:text-sm text-[#705E59] max-w-md mx-auto mb-6">
                Based on {selectedAreas.length} selected areas, {luxuryTier} tier finishes, and German hardware in {city}.
              </p>

              {/* Price Display Card */}
              <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#FAF8F5] border-2 border-[#DFBA73] shadow-md mb-8">
                <div className="text-xs uppercase font-bold text-[#8C7A75] tracking-widest mb-1">
                  Approximate Budget Range
                </div>
                <div className="font-serif-luxury font-extrabold text-3xl sm:text-5xl text-[#54211B] tracking-tight">
                  {result.formattedMin} – {result.formattedMax}
                </div>
                <div className="text-xs text-[#7A6964] mt-2 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059]" /> Inclusive of Design, 3D VR, Materials, Hardware & 45-Day Installation
                </div>
              </div>

              {/* Selected Rooms Summary Tags */}
              <div className="max-w-2xl mx-auto mb-8">
                <div className="text-xs font-semibold text-[#8C7A75] uppercase tracking-wider mb-2.5">
                  Included Rooms ({selectedAreas.length})
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-full bg-[#F2ECE4] text-[#54211B] text-xs font-medium border border-[#E2D5CC]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <button
                  onClick={onOpenConsultation}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#54211B] text-[#FBF3DC] font-semibold text-sm hover:bg-[#3D1713] transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#DFBA73]" />
                  <span>Lock In Quote with Free 3D Plan</span>
                </button>

                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#FAF8F5] text-[#54211B] font-semibold text-sm hover:bg-[#EBE4D8] transition-all border border-[#DACDC3] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  <span>Recalculate</span>
                </button>
              </div>
            </div>
          ) : (
            /* Wizard Steps */
            <div>
              {/* Step Navigation Bar */}
              <div className="grid grid-cols-3 border-b border-[#E8DFD8] bg-[#FAF8F5] text-xs sm:text-sm font-semibold">
                <button
                  onClick={() => setStep(1)}
                  className={`py-4 sm:py-5 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 1
                      ? 'bg-white text-[#54211B] border-b-2 border-[#54211B] shadow-sm'
                      : 'text-[#8C7A75] hover:text-[#54211B]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#54211B] text-white text-[11px] flex items-center justify-center font-bold">1</span>
                  <span className="hidden sm:inline">Property Type</span>
                  <span className="sm:hidden">Property</span>
                </button>

                <button
                  onClick={() => setStep(2)}
                  className={`py-4 sm:py-5 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 2
                      ? 'bg-white text-[#54211B] border-b-2 border-[#54211B] shadow-sm'
                      : 'text-[#8C7A75] hover:text-[#54211B]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#54211B] text-white text-[11px] flex items-center justify-center font-bold">2</span>
                  <span className="hidden sm:inline">Select Rooms ({selectedAreas.length})</span>
                  <span className="sm:hidden">Rooms ({selectedAreas.length})</span>
                </button>

                <button
                  onClick={() => setStep(3)}
                  className={`py-4 sm:py-5 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 3
                      ? 'bg-white text-[#54211B] border-b-2 border-[#54211B] shadow-sm'
                      : 'text-[#8C7A75] hover:text-[#54211B]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#54211B] text-white text-[11px] flex items-center justify-center font-bold">3</span>
                  <span className="hidden sm:inline">Finish & Estimate</span>
                  <span className="sm:hidden">Estimate</span>
                </button>
              </div>

              {/* Wizard Step 1: Property Type */}
              {step === 1 && (
                <div className="p-6 sm:p-10 animate-in fade-in">
                  <div className="mb-6">
                    <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#2B1B18]">
                      Step 1: What type of property are you designing?
                    </h3>
                    <p className="text-xs sm:text-sm text-[#705E59] mt-1">
                      Choose your layout to calculate area-based structural and wood volume multipliers.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {PROPERTY_TYPES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPropertyType(p.id)}
                        className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between ${
                          propertyType === p.id
                            ? 'border-[#54211B] bg-[#FBF7EE] shadow-md scale-[1.02]'
                            : 'border-[#E8DFD8] bg-[#FAF8F5] hover:border-[#D5C5B8] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-serif-luxury font-bold text-xl text-[#54211B]">{p.label}</span>
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                            propertyType === p.id ? 'bg-[#54211B] text-white' : 'border border-[#C8B8AC]'
                          }`}>
                            {propertyType === p.id && <Check className="w-3 h-3" />}
                          </div>
                        </div>
                        <p className="text-xs text-[#7A6964] mb-3">{p.desc}</p>
                        <div className="text-[11px] font-semibold text-[#C5A059] uppercase tracking-wider">
                          ~{p.baseAreaSqft} sq.ft Avg Floor Area
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Step 1 Footer */}
                  <div className="mt-8 pt-6 border-t border-[#E8DFD8] flex items-center justify-between">
                    <div className="text-xs text-[#7A6964]">
                      Selected: <strong className="text-[#54211B]">{propertyType}</strong>
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="px-7 py-3 rounded-full bg-[#54211B] text-[#FBF3DC] font-semibold text-sm hover:bg-[#3D1713] transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                    >
                      <span>Next: Select Rooms</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Wizard Step 2: Room Selection */}
              {step === 2 && (
                <div className="p-6 sm:p-10 animate-in fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
                    <div>
                      <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#2B1B18]">
                        Step 2: Which rooms require interior works?
                      </h3>
                      <p className="text-xs sm:text-sm text-[#705E59] mt-1">
                        Select the rooms you want to design for your {propertyType}.
                      </p>
                    </div>
                    <button
                      onClick={handleSelectAllRooms}
                      className="self-start sm:self-auto text-xs font-semibold text-[#C85038] hover:underline cursor-pointer"
                    >
                      {selectedAreas.length === ROOM_AREAS.length ? 'Deselect Extra Rooms' : 'Select All Rooms'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {ROOM_AREAS.map((room) => {
                      const isSelected = selectedAreas.includes(room.id);
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => toggleRoom(room.id)}
                          className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                            isSelected
                              ? 'border-[#54211B] bg-[#FBF7EE] shadow-sm'
                              : 'border-[#E8DFD8] bg-[#FAF8F5] hover:border-[#D5C5B8] opacity-75'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 flex-shrink-0 ${
                            isSelected ? 'bg-[#54211B] text-white' : 'border border-[#C8B8AC]'
                          }`}>
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <div className="font-bold text-sm text-[#54211B]">{room.label}</div>
                            <div className="text-[11px] text-[#7A6964] mt-0.5 leading-snug">{room.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step 2 Footer */}
                  <div className="mt-8 pt-6 border-t border-[#E8DFD8] flex items-center justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#54211B] hover:bg-[#FAF8F5] transition-colors flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>

                    <div className="flex items-center gap-4">
                      <div className="hidden sm:block text-xs text-[#7A6964]">
                        <strong>{selectedAreas.length}</strong> rooms selected
                      </div>
                      <button
                        onClick={() => setStep(3)}
                        className="px-7 py-3 rounded-full bg-[#54211B] text-[#FBF3DC] font-semibold text-sm hover:bg-[#3D1713] transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                      >
                        <span>Next: Luxury Tier</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Wizard Step 3: Luxury Tier & Contact Form */}
              {step === 3 && (
                <div className="p-6 sm:p-10 animate-in fade-in">
                  <div className="mb-6">
                    <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#2B1B18]">
                      Step 3: Select your luxury finish & reveal estimate
                    </h3>
                    <p className="text-xs sm:text-sm text-[#705E59] mt-1">
                      Choose material grade and enter your contact to receive the itemized BOQ report.
                    </p>
                  </div>

                  {/* Tier Selection Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {LUXURY_TIERS.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setLuxuryTier(tier.id as LuxuryTier)}
                        className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                          luxuryTier === tier.id
                            ? 'border-[#54211B] bg-[#FBF7EE] shadow-md scale-[1.02]'
                            : 'border-[#E8DFD8] bg-[#FAF8F5] hover:border-[#D5C5B8]'
                        }`}
                      >
                        {tier.popular && (
                          <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-[#C85038] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                            Most Chosen
                          </div>
                        )}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-serif-luxury font-bold text-lg text-[#54211B]">{tier.title}</h4>
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                              luxuryTier === tier.id ? 'bg-[#54211B] text-white' : 'border border-[#C8B8AC]'
                            }`}>
                              {luxuryTier === tier.id && <Check className="w-2.5 h-2.5" />}
                            </div>
                          </div>
                          <p className="text-xs text-[#C85038] font-medium mb-3">{tier.tagline}</p>
                          <div className="space-y-1.5 mb-4 text-[11px] text-[#63534E]">
                            {tier.features.slice(0, 3).map((f, i) => (
                              <div key={i} className="flex items-start gap-1.5">
                                <Check className="w-3 h-3 text-[#C5A059] flex-shrink-0 mt-0.5" />
                                <span>{f}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="text-[11px] font-bold text-[#54211B] pt-2 border-t border-[#E8DFD8]">
                          {tier.priceNote}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Contact form to reveal exact estimate */}
                  <form onSubmit={handleCalculateSubmit} className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E8DFD8]">
                    <div className="text-xs font-bold text-[#54211B] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#DFBA73]" /> Where should we send your detailed BOQ estimate?
                    </div>

                    {errorMessage && (
                      <div className="mb-4 p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium border border-rose-200">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                      <div>
                        <input
                          type="text"
                          required
                          placeholder="Your Name *"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5C7BD] text-xs sm:text-sm text-[#332523] focus:border-[#54211B] outline-none bg-white"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          required
                          placeholder="Mobile Number *"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5C7BD] text-xs sm:text-sm text-[#332523] focus:border-[#54211B] outline-none bg-white"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          placeholder="Email ID (Optional)"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5C7BD] text-xs sm:text-sm text-[#332523] focus:border-[#54211B] outline-none bg-white"
                        />
                      </div>
                      <div>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5C7BD] text-xs sm:text-sm text-[#332523] focus:border-[#54211B] outline-none bg-white"
                        >
                          {CITIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                      <div className="text-[11px] text-[#7A6964] flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" /> We respect your privacy. No unwanted spam calls.
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#54211B] text-[#FBF3DC] font-semibold text-sm hover:bg-[#3D1713] transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? 'Calculating BOQ...' : 'View Instant Estimate →'}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
