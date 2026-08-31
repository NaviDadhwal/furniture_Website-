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
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#8DB633]/30 animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-[#181B1D] text-white px-6 py-5 sm:px-8 sm:py-6 relative flex items-center justify-between border-b border-[#8DB633]/30 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#8DB633]/20 border border-[#8DB633]/30 flex items-center justify-center text-[#C8DC89]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#C8DC89] uppercase tracking-widest">
                <Sparkles className="w-3 h-3 text-[#8DB633]" /> 60-Second Instant Pricing Engine
              </div>
              <h2 className="font-serif-luxury font-bold text-lg sm:text-xl text-white">
                Interior Cost Calculator
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Container with Scroll */}
        <div className="overflow-y-auto flex-grow bg-white">
          {result ? (
            /* Result Screen */
            <div className="p-6 sm:p-10 text-center animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-[#F0F5E5] text-[#8DB633] flex items-center justify-center mx-auto mb-4 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F0F5E5] text-[#8DB633] text-xs font-bold uppercase tracking-wider mb-2 border border-[#8DB633]/30">
                Estimate Calculated For {propertyType} ({luxuryTier})
              </div>

              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#23272A] mb-1">
                Estimated Project Cost Range
              </h3>
              <p className="text-xs sm:text-sm text-[#525D54] max-w-md mx-auto mb-6">
                Based on {selectedAreas.length} selected spaces, {luxuryTier} grade materials & German hardware in {city}.
              </p>

              {/* Price Display Card */}
              <div className="max-w-lg mx-auto p-6 sm:p-8 rounded-3xl bg-[#F0F5E5]/60 border-2 border-[#8DB633] shadow-md mb-6">
                <div className="text-xs uppercase font-bold text-[#6E7A71] tracking-widest mb-1">
                  Approximate Budget Range
                </div>
                <div className="font-serif-luxury font-extrabold text-3xl sm:text-5xl text-[#23272A] tracking-tight">
                  {result.formattedMin} – {result.formattedMax}
                </div>
                <div className="text-xs text-[#525D54] mt-3 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8DB633]" /> Inclusive of 3D VR, Materials, German Hardware & 45-Day Handover
                </div>
              </div>

              {/* Selected Rooms Summary */}
              <div className="max-w-xl mx-auto mb-8">
                <div className="text-xs font-semibold text-[#6E7A71] uppercase tracking-wider mb-2.5">
                  Included Rooms ({selectedAreas.length})
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-full bg-[#F0F5E5] text-[#23272A] text-xs font-medium border border-[#8DB633]/30"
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
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#8DB633] text-white font-semibold text-sm hover:bg-[#759C20] transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-white/20"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Lock In Quote with Free 3D Plan</span>
                </button>

                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#F0F5E5] text-[#23272A] font-semibold text-sm hover:bg-[#E5EED3] transition-all border border-[#8DB633]/30 flex items-center justify-center gap-1.5 cursor-pointer"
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
              <div className="grid grid-cols-3 border-b border-[#8DB633]/25 bg-[#F0F5E5]/50 text-xs sm:text-sm font-semibold sticky top-0 z-10 backdrop-blur-md">
                <button
                  onClick={() => setStep(1)}
                  className={`py-3.5 sm:py-4 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 1
                      ? 'bg-white text-[#23272A] border-b-2 border-[#8DB633] shadow-sm font-bold'
                      : 'text-[#6E7A71] hover:text-[#23272A]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#8DB633] text-white text-[11px] flex items-center justify-center font-bold">1</span>
                  <span className="hidden sm:inline">Property Type</span>
                  <span className="sm:hidden">Property</span>
                </button>

                <button
                  onClick={() => setStep(2)}
                  className={`py-3.5 sm:py-4 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 2
                      ? 'bg-white text-[#23272A] border-b-2 border-[#8DB633] shadow-sm font-bold'
                      : 'text-[#6E7A71] hover:text-[#23272A]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#8DB633] text-white text-[11px] flex items-center justify-center font-bold">2</span>
                  <span className="hidden sm:inline">Select Rooms ({selectedAreas.length})</span>
                  <span className="sm:hidden">Rooms ({selectedAreas.length})</span>
                </button>

                <button
                  onClick={() => setStep(3)}
                  className={`py-3.5 sm:py-4 px-3 text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    step === 3
                      ? 'bg-white text-[#23272A] border-b-2 border-[#8DB633] shadow-sm font-bold'
                      : 'text-[#6E7A71] hover:text-[#23272A]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#8DB633] text-white text-[11px] flex items-center justify-center font-bold">3</span>
                  <span className="hidden sm:inline">Finish & Estimate</span>
                  <span className="sm:hidden">Estimate</span>
                </button>
              </div>

              {/* Wizard Step 1: Property Type */}
              {step === 1 && (
                <div className="p-5 sm:p-8 animate-in fade-in">
                  <div className="mb-5">
                    <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#23272A]">
                      Step 1: What type of property are you designing?
                    </h3>
                    <p className="text-xs sm:text-sm text-[#525D54] mt-1">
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
                            ? 'border-[#8DB633] bg-[#F0F5E5]/60 shadow-md scale-[1.01]'
                            : 'border-[#8DB633]/25 bg-white hover:border-[#8DB633] hover:bg-[#F0F5E5]/20'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-serif-luxury font-bold text-lg sm:text-xl text-[#23272A]">{p.label}</span>
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                            propertyType === p.id ? 'bg-[#8DB633] text-white' : 'border border-[#8DB633]/40'
                          }`}>
                            {propertyType === p.id && <Check className="w-3 h-3" />}
                          </div>
                        </div>
                        <p className="text-xs text-[#525D54] mb-3">{p.desc}</p>
                        <div className="text-[11px] font-semibold text-[#8DB633] uppercase tracking-wider">
                          ~{p.baseAreaSqft} sq.ft Avg Floor Area
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Step 1 Footer */}
                  <div className="mt-6 pt-5 border-t border-[#8DB633]/20 flex items-center justify-between">
                    <div className="text-xs text-[#525D54]">
                      Selected: <strong className="text-[#23272A]">{propertyType}</strong>
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[#8DB633] text-white font-semibold text-xs sm:text-sm hover:bg-[#759C20] transition-all flex items-center gap-2 shadow-sm cursor-pointer border border-white/20"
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
                      <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#23272A]">
                        Step 2: Which rooms require interior works?
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525D54] mt-1">
                        Select the rooms you want to design for your {propertyType}.
                      </p>
                    </div>
                    <button
                      onClick={handleSelectAllRooms}
                      className="self-start sm:self-auto text-xs font-semibold text-[#8DB633] hover:underline cursor-pointer"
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
                              ? 'border-[#8DB633] bg-[#F0F5E5]/60 shadow-sm'
                              : 'border-[#8DB633]/25 bg-white hover:border-[#8DB633] opacity-80'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 flex-shrink-0 ${
                            isSelected ? 'bg-[#8DB633] text-white' : 'border border-[#8DB633]/40'
                          }`}>
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <div className="font-bold text-xs sm:text-sm text-[#23272A]">{room.label}</div>
                            <div className="text-[11px] text-[#525D54] mt-0.5 leading-snug">{room.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step 2 Footer */}
                  <div className="mt-6 pt-5 border-t border-[#8DB633]/20 flex items-center justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="px-4 py-2 rounded-full text-xs font-semibold text-[#23272A] hover:bg-[#F0F5E5] transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </button>

                    <div className="flex items-center gap-3">
                      <div className="hidden sm:block text-xs text-[#525D54]">
                        <strong>{selectedAreas.length}</strong> rooms selected
                      </div>
                      <button
                        onClick={() => setStep(3)}
                        className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[#8DB633] text-white font-semibold text-xs sm:text-sm hover:bg-[#759C20] transition-all flex items-center gap-2 shadow-sm cursor-pointer border border-white/20"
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
                    <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-[#23272A]">
                      Step 3: Select luxury finish & calculate estimate
                    </h3>
                    <p className="text-xs sm:text-sm text-[#525D54] mt-1">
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
                            ? 'border-[#8DB633] bg-[#F0F5E5]/60 shadow-md scale-[1.01]'
                            : 'border-[#8DB633]/25 bg-white hover:border-[#8DB633]'
                        }`}
                      >
                        {tier.popular && (
                          <div className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-[#8DB633] text-white text-[9px] font-bold uppercase tracking-wider shadow-sm">
                            Most Chosen
                          </div>
                        )}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-serif-luxury font-bold text-base text-[#23272A]">{tier.title}</h4>
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                              luxuryTier === tier.id ? 'bg-[#8DB633] text-white' : 'border border-[#8DB633]/40'
                            }`}>
                              {luxuryTier === tier.id && <Check className="w-2.5 h-2.5" />}
                            </div>
                          </div>
                          <p className="text-xs text-[#8DB633] font-medium mb-2">{tier.tagline}</p>
                          <div className="space-y-1 mb-3 text-[11px] text-[#525D54]">
                            {tier.features.slice(0, 3).map((f, i) => (
                              <div key={i} className="flex items-start gap-1.5">
                                <Check className="w-3 h-3 text-[#8DB633] flex-shrink-0 mt-0.5" />
                                <span>{f}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="text-[11px] font-bold text-[#23272A] pt-2 border-t border-[#8DB633]/20">
                          {tier.priceNote}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Contact form to reveal exact estimate */}
                  <form onSubmit={handleCalculateSubmit} className="p-5 rounded-2xl bg-[#F0F5E5]/40 border border-[#8DB633]/30">
                    <div className="text-xs font-bold text-[#23272A] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#8DB633]" /> Where should we deliver your transparent estimate?
                    </div>

                    {errorMessage && (
                      <div className="mb-3 p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium border border-rose-200">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4 items-end">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#525D54] mb-1">Your Name *</label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          placeholder="e.g. Rahul Sharma"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#8DB633]/30 text-xs text-[#23272A] focus:border-[#8DB633] outline-none bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#525D54] mb-1">Mobile Number *</label>
                        <div className="flex rounded-xl border border-[#8DB633]/30 overflow-hidden focus-within:border-[#8DB633] bg-white">
                          <div className="flex items-center gap-1 px-2 bg-[#F0F5E5] border-r border-[#8DB633]/30 text-[11px] font-bold text-[#23272A] select-none">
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
                            className="flex-1 px-2.5 py-2 text-xs text-[#23272A] outline-none bg-transparent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#525D54] mb-1">Email ID (Optional)</label>
                        <input
                          type="email"
                          placeholder="rahul@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#8DB633]/30 text-xs text-[#23272A] focus:border-[#8DB633] outline-none bg-white"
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
                        className="px-4 py-2 rounded-full text-xs font-semibold text-[#23272A] hover:bg-[#F0F5E5] transition-colors flex items-center gap-1.5 cursor-pointer order-2 sm:order-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Rooms
                      </button>

                      <div className="flex items-center gap-3 w-full sm:w-auto order-1 sm:order-2">
                        <div className="hidden md:flex text-[11px] text-[#525D54] items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#8DB633]" /> 100% Privacy Protected.
                        </div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-[#8DB633] text-white font-semibold text-xs sm:text-sm hover:bg-[#759C20] transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 border border-white/20"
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
