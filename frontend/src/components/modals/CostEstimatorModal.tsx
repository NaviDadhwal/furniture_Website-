'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { X, Sparkles, Check, ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, RefreshCcw, Calculator, Building2, Layers, Phone, User, Mail, MapPin } from 'lucide-react';
import { PROPERTY_TYPES, ROOM_AREAS, LUXURY_TIERS, CITIES } from '@/lib/constants';
import { calculateLocalEstimate, submitEstimateLead } from '@/lib/api';
import { PropertyType, LuxuryTier, RoomArea, EstimateResult } from '@/types';
import { CityAutocompleteInput } from '@/components/ui/CityAutocompleteInput';

interface CostEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation?: () => void;
  initialPropertyType?: PropertyType;
}

export const CostEstimatorModal: React.FC<CostEstimatorModalProps> = ({
  isOpen,
  onClose,
  onOpenConsultation,
  initialPropertyType = '3 BHK',
}) => {
  // Wizard steps: 1 = Property, 2 = Rooms, 3 = Tier & Contact Form
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form State
  const [propertyType, setPropertyType] = useState<PropertyType>(initialPropertyType);
  const [selectedAreas, setSelectedAreas] = useState<RoomArea[]>([
    'Living Room',
    'Modular Kitchen',
    'Master Bedroom',
    'Dining Area',
  ]);
  const [luxuryTier, setLuxuryTier] = useState<LuxuryTier>('Luxury');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Bangalore');
  const [notes, setNotes] = useState('');
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);

  // Calculation & Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Update propertyType if initialPropertyType changes when opening
  useEffect(() => {
    if (initialPropertyType) {
      setPropertyType(initialPropertyType);
    }
  }, [initialPropertyType, isOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Real-time live estimate
  const liveEstimate = useMemo(() => {
    return calculateLocalEstimate(propertyType, selectedAreas, luxuryTier);
  }, [propertyType, selectedAreas, luxuryTier]);

  if (!isOpen) return null;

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
    setErrorMessage('');

    if (!name.trim() || name.trim().length < 2) {
      setErrorMessage('Please provide your full name (min 2 characters).');
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setErrorMessage('Please provide a valid 10-digit Indian mobile number.');
      return;
    }

    if (!city.trim()) {
      setErrorMessage('Please type or select your city.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitEstimateLead({
        name,
        phone: cleanPhone,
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
    } catch {
      setResult(liveEstimate);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setStep(1);
  };

  const handleLockInQuote = () => {
    onClose();
    if (onOpenConsultation) {
      onOpenConsultation();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#FEFAF6] rounded-3xl shadow-2xl overflow-hidden border border-[#D1BB9E]/80 animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-[#2C221E] text-[#FEFAF6] px-6 py-5 sm:px-8 sm:py-6 relative flex items-center justify-between border-b border-[#A79277]/30 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#A79277]/20 border border-[#D1BB9E]/30 flex items-center justify-center text-[#D1BB9E]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#D1BB9E] uppercase tracking-widest">
                <Sparkles className="w-3 h-3" /> 60-Second Instant Pricing Engine
              </div>
              <h2 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#FEFAF6]">
                Interior Cost Calculator
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#FEFAF6] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Container with Scroll */}
        <div className="overflow-y-auto flex-grow">
          {result ? (
            /* Result Screen */
            <div className="p-6 sm:p-10 text-center animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAD8C0] text-[#A79277] text-xs font-bold uppercase tracking-wider mb-2 border border-[#D1BB9E]/60">
                Estimate Calculated For {propertyType} ({luxuryTier})
              </div>

              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#2C221E] mb-1">
                Estimated Project Cost Range
              </h3>
              <p className="text-xs sm:text-sm text-[#57483E] max-w-md mx-auto mb-6">
                Based on {selectedAreas.length} selected spaces, {luxuryTier} grade materials & German hardware in {city}.
              </p>

              {/* Price Display Card */}
              <div className="max-w-lg mx-auto p-6 sm:p-8 rounded-3xl bg-[#EAD8C0]/50 border-2 border-[#A79277] shadow-md mb-6">
                <div className="text-xs uppercase font-bold text-[#8C7A75] tracking-widest mb-1">
                  Approximate Budget Range
                </div>
                <div className="font-serif-luxury font-extrabold text-3xl sm:text-5xl text-[#2C221E] tracking-tight">
                  {result.formattedMin} – {result.formattedMax}
                </div>
                <div className="text-xs text-[#57483E] mt-3 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#A79277]" /> Inclusive of 3D VR, Materials, German Hardware & 45-Day Handover
                </div>
              </div>

              {/* Selected Rooms Summary */}
              <div className="max-w-xl mx-auto mb-8">
                <div className="text-xs font-semibold text-[#8C7A75] uppercase tracking-wider mb-2.5">
                  Included Rooms ({selectedAreas.length})
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-full bg-[#EAD8C0] text-[#2C221E] text-xs font-medium border border-[#D1BB9E]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <button
                  onClick={handleLockInQuote}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#A79277] text-[#FEFAF6] font-semibold text-sm hover:bg-[#8F795E] transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-[#FEFAF6]/20"
                >
                  <Sparkles className="w-4 h-4 text-[#FEFAF6]" />
                  <span>Lock In Quote with Free 3D Plan</span>
                </button>

                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#EAD8C0] text-[#2C221E] font-semibold text-sm hover:bg-[#D1BB9E] transition-all border border-[#D1BB9E] flex items-center justify-center gap-1.5 cursor-pointer"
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
              <div className="grid grid-cols-3 border-b border-[#D1BB9E] bg-[#EAD8C0]/40 text-xs sm:text-sm font-semibold sticky top-0 z-10 backdrop-blur-md">
                <button
                  onClick={() => setStep(1)}
                  className={`py-3.5 sm:py-4 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 1
                      ? 'bg-[#FEFAF6] text-[#2C221E] border-b-2 border-[#A79277] shadow-sm font-bold'
                      : 'text-[#8C7A75] hover:text-[#2C221E]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#A79277] text-[#FEFAF6] text-[11px] flex items-center justify-center font-bold">1</span>
                  <span className="hidden sm:inline">Property Type</span>
                  <span className="sm:hidden">Property</span>
                </button>

                <button
                  onClick={() => setStep(2)}
                  className={`py-3.5 sm:py-4 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 2
                      ? 'bg-[#FEFAF6] text-[#2C221E] border-b-2 border-[#A79277] shadow-sm font-bold'
                      : 'text-[#8C7A75] hover:text-[#2C221E]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#A79277] text-[#FEFAF6] text-[11px] flex items-center justify-center font-bold">2</span>
                  <span className="hidden sm:inline">Select Rooms ({selectedAreas.length})</span>
                  <span className="sm:hidden">Rooms ({selectedAreas.length})</span>
                </button>

                <button
                  onClick={() => setStep(3)}
                  className={`py-3.5 sm:py-4 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 3
                      ? 'bg-[#FEFAF6] text-[#2C221E] border-b-2 border-[#A79277] shadow-sm font-bold'
                      : 'text-[#8C7A75] hover:text-[#2C221E]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#A79277] text-[#FEFAF6] text-[11px] flex items-center justify-center font-bold">3</span>
                  <span className="hidden sm:inline">Finish & Estimate</span>
                  <span className="sm:hidden">Estimate</span>
                </button>
              </div>

              {/* Wizard Step 1: Property Type */}
              {step === 1 && (
                <div className="p-5 sm:p-8 animate-in fade-in">
                  <div className="mb-5">
                    <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#2C221E]">
                      Step 1: What type of property are you designing?
                    </h3>
                    <p className="text-xs sm:text-sm text-[#57483E] mt-1">
                      Choose your layout to calculate area-based structural and wood volume multipliers.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {PROPERTY_TYPES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPropertyType(p.id)}
                        className={`p-4 sm:p-5 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between ${
                          propertyType === p.id
                            ? 'border-[#A79277] bg-[#EAD8C0]/60 shadow-md scale-[1.01]'
                            : 'border-[#D1BB9E]/60 bg-[#FEFAF6] hover:border-[#A79277] hover:bg-[#EAD8C0]/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-serif-luxury font-bold text-lg sm:text-xl text-[#2C221E]">{p.label}</span>
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                            propertyType === p.id ? 'bg-[#A79277] text-[#FEFAF6]' : 'border border-[#D1BB9E]'
                          }`}>
                            {propertyType === p.id && <Check className="w-3 h-3" />}
                          </div>
                        </div>
                        <p className="text-xs text-[#57483E] mb-3">{p.desc}</p>
                        <div className="text-[11px] font-semibold text-[#A79277] uppercase tracking-wider">
                          ~{p.baseAreaSqft} sq.ft Avg Floor Area
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Step 1 Footer */}
                  <div className="mt-6 pt-5 border-t border-[#D1BB9E] flex items-center justify-between">
                    <div className="text-xs text-[#57483E]">
                      Selected: <strong className="text-[#2C221E]">{propertyType}</strong>
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[#A79277] text-[#FEFAF6] font-semibold text-xs sm:text-sm hover:bg-[#8F795E] transition-all flex items-center gap-2 shadow-sm cursor-pointer border border-[#FEFAF6]/20"
                    >
                      <span>Next: Select Rooms</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Wizard Step 2: Room Selection */}
              {step === 2 && (
                <div className="p-5 sm:p-8 animate-in fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-2">
                    <div>
                      <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#2C221E]">
                        Step 2: Which rooms require interior works?
                      </h3>
                      <p className="text-xs sm:text-sm text-[#57483E] mt-1">
                        Select the rooms you want to design for your {propertyType}.
                      </p>
                    </div>
                    <button
                      onClick={handleSelectAllRooms}
                      className="self-start sm:self-auto text-xs font-semibold text-[#A79277] hover:underline cursor-pointer"
                    >
                      {selectedAreas.length === ROOM_AREAS.length ? 'Deselect Extra Rooms' : 'Select All Rooms'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {ROOM_AREAS.map((room) => {
                      const isSelected = selectedAreas.includes(room.id);
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => toggleRoom(room.id)}
                          className={`p-3.5 sm:p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex items-start gap-3 ${
                            isSelected
                              ? 'border-[#A79277] bg-[#EAD8C0]/60 shadow-sm'
                              : 'border-[#D1BB9E]/60 bg-[#FEFAF6] hover:border-[#A79277] opacity-80'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 flex-shrink-0 ${
                            isSelected ? 'bg-[#A79277] text-[#FEFAF6]' : 'border border-[#D1BB9E]'
                          }`}>
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <div className="font-bold text-xs sm:text-sm text-[#2C221E]">{room.label}</div>
                            <div className="text-[11px] text-[#57483E] mt-0.5 leading-snug">{room.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step 2 Footer */}
                  <div className="mt-6 pt-5 border-t border-[#D1BB9E] flex items-center justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="px-4 py-2 rounded-full text-xs font-semibold text-[#2C221E] hover:bg-[#EAD8C0] transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>

                    <div className="flex items-center gap-3">
                      <div className="hidden sm:block text-xs text-[#57483E]">
                        <strong>{selectedAreas.length}</strong> rooms selected
                      </div>
                      <button
                        onClick={() => setStep(3)}
                        className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[#A79277] text-[#FEFAF6] font-semibold text-xs sm:text-sm hover:bg-[#8F795E] transition-all flex items-center gap-2 shadow-sm cursor-pointer border border-[#FEFAF6]/20"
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
                <div className="p-5 sm:p-8 animate-in fade-in">
                  <div className="mb-5">
                    <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#2C221E]">
                      Step 3: Select luxury finish & calculate estimate
                    </h3>
                    <p className="text-xs sm:text-sm text-[#57483E] mt-1">
                      Choose material grade and enter your contact details to generate the itemized BOQ report.
                    </p>
                  </div>

                  {/* Tier Selection Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-6">
                    {LUXURY_TIERS.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setLuxuryTier(tier.id as LuxuryTier)}
                        className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                          luxuryTier === tier.id
                            ? 'border-[#A79277] bg-[#EAD8C0]/60 shadow-md scale-[1.01]'
                            : 'border-[#D1BB9E]/60 bg-[#FEFAF6] hover:border-[#A79277]'
                        }`}
                      >
                        {tier.popular && (
                          <div className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-[#A79277] text-[#FEFAF6] text-[9px] font-bold uppercase tracking-wider shadow-sm">
                            Most Chosen
                          </div>
                        )}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-serif-luxury font-bold text-base text-[#2C221E]">{tier.title}</h4>
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                              luxuryTier === tier.id ? 'bg-[#A79277] text-[#FEFAF6]' : 'border border-[#D1BB9E]'
                            }`}>
                              {luxuryTier === tier.id && <Check className="w-2.5 h-2.5" />}
                            </div>
                          </div>
                          <p className="text-xs text-[#A79277] font-medium mb-2">{tier.tagline}</p>
                          <div className="space-y-1 mb-3 text-[11px] text-[#57483E]">
                            {tier.features.slice(0, 3).map((f, i) => (
                              <div key={i} className="flex items-start gap-1.5">
                                <Check className="w-3 h-3 text-[#A79277] flex-shrink-0 mt-0.5" />
                                <span>{f}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="text-[11px] font-bold text-[#2C221E] pt-2 border-t border-[#D1BB9E]">
                          {tier.priceNote}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Contact form to reveal exact estimate */}
                  <form onSubmit={handleCalculateSubmit} className="p-5 rounded-2xl bg-[#EAD8C0]/40 border border-[#D1BB9E]">
                    <div className="text-xs font-bold text-[#2C221E] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#A79277]" /> Where should we deliver your transparent estimate?
                    </div>

                    {errorMessage && (
                      <div className="mb-3 p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium border border-rose-200">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4 items-end">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#57483E] mb-1">Your Name *</label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          placeholder="e.g. Rahul Sharma"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#D1BB9E] text-xs text-[#2C221E] focus:border-[#A79277] outline-none bg-[#FEFAF6]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#57483E] mb-1">Mobile Number *</label>
                        <div className="flex rounded-xl border border-[#D1BB9E] overflow-hidden focus-within:border-[#A79277] bg-[#FEFAF6]">
                          <div className="flex items-center gap-1 px-2 bg-[#EAD8C0]/40 border-r border-[#D1BB9E] text-[11px] font-bold text-[#2C221E] select-none">
                            <span>🇮🇳</span>
                            <span>+91</span>
                          </div>
                          <input
                            type="tel"
                            required
                            maxLength={10}
                            pattern="[0-9]{10}"
                            placeholder="10-digit mobile"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            className="flex-1 px-2.5 py-2 text-xs text-[#2C221E] outline-none bg-transparent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#57483E] mb-1">Email ID (Optional)</label>
                        <input
                          type="email"
                          placeholder="rahul@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#D1BB9E] text-xs text-[#2C221E] focus:border-[#A79277] outline-none bg-[#FEFAF6]"
                        />
                      </div>
                      <div>
                        <CityAutocompleteInput
                          value={city}
                          onChange={(newCity) => setCity(newCity)}
                          required
                          label="City *"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-4 py-2 rounded-full text-xs font-semibold text-[#2C221E] hover:bg-[#EAD8C0] transition-colors flex items-center gap-1.5 cursor-pointer order-2 sm:order-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Rooms
                      </button>

                      <div className="flex items-center gap-3 w-full sm:w-auto order-1 sm:order-2">
                        <div className="hidden md:flex text-[11px] text-[#57483E] items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#A79277]" /> 100% Privacy Protected.
                        </div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-[#A79277] text-[#FEFAF6] font-semibold text-xs sm:text-sm hover:bg-[#8F795E] transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 border border-[#FEFAF6]/20"
                        >
                          {isSubmitting ? 'Calculating BOQ...' : 'View Instant Estimate →'}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
