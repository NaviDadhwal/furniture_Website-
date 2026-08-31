'use client';

import React, { useState, useMemo } from 'react';
import {
  Crown,
  Sparkles,
  Check,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  RefreshCcw,
  Home,
  Building2,
  Layers,
  FileSpreadsheet,
  Lock,
  Clock,
  Printer,
  Sliders,
  BedDouble,
  Bed,
  Armchair,
  Utensils,
  Bath,
  Coffee,
  Flame,
  Sun,
  DoorOpen,
  Send,
  Phone,
  User,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROPERTY_TYPES, LUXURY_TIERS, CITIES } from '@/lib/constants';
import { calculateLocalEstimate, submitEstimateLead } from '@/lib/api';
import { PropertyType, LuxuryTier, RoomArea, EstimateResult } from '@/types';

interface FullCalculatorProps {
  onOpenConsultation: () => void;
  embeddedMode?: boolean;
}

const ROOM_ITEMS: { id: RoomArea; label: string; iconName: string; category: string; desc: string; standardSize: string }[] = [
  {
    id: 'Modular Kitchen',
    label: 'Modular Kitchen',
    iconName: 'Utensils',
    category: 'Cooking & Dining',
    desc: 'Base & wall units, soft-close tandem boxes, acrylic/PU finish & quartz slab',
    standardSize: '10x8 ft layout',
  },
  {
    id: 'Living Room',
    label: 'Living Room',
    iconName: 'Armchair',
    category: 'Common Areas',
    desc: 'Designer TV console, acoustic louvers, false ceiling with LED cove & foyer screen',
    standardSize: '16x14 ft space',
  },
  {
    id: 'Master Bedroom',
    label: 'Master Bedroom',
    iconName: 'BedDouble',
    category: 'Bedrooms',
    desc: 'Floor-to-ceiling wardrobe, king bed frame, upholstered back wall & vanity',
    standardSize: '14x12 ft suite',
  },
  {
    id: 'Bedroom 2',
    label: 'Guest / Bedroom 2',
    iconName: 'Bed',
    category: 'Bedrooms',
    desc: 'Sliding 2-door wardrobe, study desk, bedside ledge & hydraulic storage bed',
    standardSize: '12x11 ft room',
  },
  {
    id: 'Bedroom 3',
    label: 'Kids / Bedroom 3',
    iconName: 'Sparkles',
    category: 'Bedrooms',
    desc: 'Modular wardrobe, themed study unit, library shelving & accent bed',
    standardSize: '11x10 ft room',
  },
  {
    id: 'Dining Area',
    label: 'Dining Area',
    iconName: 'Coffee',
    category: 'Cooking & Dining',
    desc: 'Crockery & bar display unit with tinted glass, fluted wall accents & chandelier point',
    standardSize: '10x10 ft nook',
  },
  {
    id: 'Bathrooms',
    label: 'Luxury Bathrooms & Vanities',
    iconName: 'Bath',
    category: 'Common Areas',
    desc: 'Floating quartz vanity counter, anti-fog LED mirror & concealed storage cabinet',
    standardSize: '2-3 wet areas',
  },
  {
    id: 'Pooja Unit',
    label: 'Pooja Mandir',
    iconName: 'Flame',
    category: 'Special Spaces',
    desc: 'Custom CNC jali mandir, brass bell inlays, storage drawers & backlit onyx stone',
    standardSize: 'Dedicated sanctum',
  },
  {
    id: 'Balcony',
    label: 'Balcony Deck',
    iconName: 'Sun',
    category: 'Special Spaces',
    desc: 'Weatherproof composite wood decking, vertical garden trellis & coffee counter',
    standardSize: 'Outdoor lounge',
  },
  {
    id: 'Foyer',
    label: 'Entrance Foyer',
    iconName: 'DoorOpen',
    category: 'Common Areas',
    desc: 'Shoe console with cushioned seat, key tray & full-length bronze mirror',
    standardSize: 'Grand entry',
  },
];

export const FullCalculator: React.FC<FullCalculatorProps> = ({
  onOpenConsultation,
  embeddedMode = false,
}) => {
  // Step 1: Level of Luxury | Step 2: Choose the Place | Step 3: Choose the Area | Step 4: Dashboard
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  // Selections
  const [luxuryTier, setLuxuryTier] = useState<LuxuryTier>('Luxury');
  const [propertyType, setPropertyType] = useState<PropertyType>('3 BHK');
  const [selectedAreas, setSelectedAreas] = useState<RoomArea[]>([
    'Living Room',
    'Modular Kitchen',
    'Master Bedroom',
    'Dining Area',
    'Bathrooms',
  ]);

  // Lead capture on Dashboard
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Bangalore');
  const [leadSaved, setLeadSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Real-time live estimate
  const liveEstimate: EstimateResult = useMemo(() => {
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

  const handleSelectAll = () => {
    if (selectedAreas.length === ROOM_ITEMS.length) {
      setSelectedAreas(['Living Room', 'Modular Kitchen', 'Master Bedroom']);
    } else {
      setSelectedAreas(ROOM_ITEMS.map((r) => r.id));
    }
  };

  const handleSendDetailedBOQ = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || phone.length < 10) {
      setErrorMsg('Please enter your full name and 10-digit mobile number.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      await submitEstimateLead({
        name,
        phone,
        email,
        city,
        propertyType,
        selectedAreas,
        luxuryTier,
      });
      setLeadSaved(true);
    } catch {
      setLeadSaved(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderRoomIcon = (iconName: string) => {
    switch (iconName) {
      case 'Utensils':
        return <Utensils className="w-5 h-5" />;
      case 'Armchair':
        return <Armchair className="w-5 h-5" />;
      case 'BedDouble':
        return <BedDouble className="w-5 h-5" />;
      case 'Bed':
        return <Bed className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Coffee':
        return <Coffee className="w-5 h-5" />;
      case 'Bath':
        return <Bath className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      case 'Sun':
        return <Sun className="w-5 h-5" />;
      case 'DoorOpen':
        return <DoorOpen className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <div className={`w-full ${embeddedMode ? 'max-w-6xl mx-auto' : 'max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 py-6'}`}>
      <div className="bg-white rounded-3xl sm:rounded-[2.5rem] shadow-2xl border border-neutral-200 overflow-hidden relative">
        
        <div className="grid grid-cols-4 border-b border-neutral-200 bg-neutral-100/70 text-[11px] sm:text-sm font-semibold">
          {[
            { num: 1, label: '1. Level of Luxury', mobileLabel: '1. Luxury', icon: Crown },
            { num: 2, label: '2. Choose Place', mobileLabel: '2. Place', icon: Home },
            { num: 3, label: `3. Choose Area (${selectedAreas.length})`, mobileLabel: `3. Area (${selectedAreas.length})`, icon: Layers },
            { num: 4, label: '4. Price Dashboard', mobileLabel: '4. Dashboard', icon: FileSpreadsheet },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = currentStep === tab.num;
            const isCompleted = currentStep > tab.num;

            return (
              <button
                key={tab.num}
                onClick={() => setCurrentStep(tab.num as 1 | 2 | 3 | 4)}
                className={`py-3 sm:py-5 px-1 sm:px-4 flex items-center justify-center gap-1 sm:gap-2.5 transition-all cursor-pointer border-b-2 sm:border-b-3 ${
                  isActive
                    ? 'border-[#181B1D] bg-white text-[#181B1D] font-bold shadow-xs'
                    : isCompleted
                    ? 'border-[#7A9E2D] text-[#7A9E2D] hover:bg-white/60'
                    : 'border-transparent text-[#5A625C] hover:bg-white/40'
                }`}
              >
                <div
                  className={`w-5 h-5 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs flex-shrink-0 font-bold transition-transform ${
                    isActive
                      ? 'bg-[#181B1D] text-white scale-105 sm:scale-110 shadow-sm'
                      : isCompleted
                      ? 'bg-[#7A9E2D] text-white'
                      : 'bg-neutral-200 text-[#181B1D]'
                  }`}
                >
                  {isCompleted ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : tab.num}
                </div>
                <div className="text-left hidden md:block">
                  <div className="leading-tight text-[11px] sm:text-xs uppercase tracking-wider text-[#7A9E2D] font-bold">
                    {tab.num === 4 ? 'Dashboard' : `Step 0${tab.num}`}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold truncate">{tab.label}</div>
                </div>
                <span className="md:hidden text-[10px] sm:text-xs font-semibold truncate">{tab.mobileLabel}</span>
              </button>
            );
          })}
        </div>

        {currentStep !== 4 && (
          <div className="bg-[#181B1D] text-white px-4 sm:px-6 py-2.5 sm:py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 text-xs sm:text-sm border-b border-neutral-800">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 text-[#C8DC89] font-bold uppercase tracking-wider text-[10px] sm:text-xs">
                <Sparkles className="w-3 h-3 text-[#7A9E2D]" /> Live Estimate:
              </span>
              <span className="font-serif-luxury font-bold text-sm sm:text-lg text-white">
                {liveEstimate.formattedMin} – {liveEstimate.formattedMax}
              </span>
              <span className="text-neutral-400 text-[10px] sm:text-xs hidden md:inline">
                ({luxuryTier} • {propertyType} • {selectedAreas.length} Spaces)
              </span>
            </div>

            <button
              onClick={() => setCurrentStep(4)}
              className="w-full sm:w-auto px-4 py-1.5 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ml-auto"
            >
              <span>View Full Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="p-6 sm:p-10 lg:p-12">
          {currentStep === 1 && (
            <div>
              <div className="mb-8 sm:mb-10 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[#181B1D] text-xs font-bold uppercase tracking-wider mb-2">
                  <Crown className="w-3.5 h-3.5 text-[#7A9E2D]" /> Step 1: Level of Luxury
                </div>
                <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl lg:text-4xl text-[#181B1D]">
                  Choose Your Desired Luxury & Material Tier
                </h3>
                <p className="text-xs sm:text-sm text-[#5A625C] mt-2 max-w-2xl leading-relaxed">
                  Select the craftsmanship tier for your woodwork, hardware mechanisms, surface laminates, and lighting architecture.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-10">
                {LUXURY_TIERS.map((tier) => {
                  const isSelected = luxuryTier === tier.id;
                  const isPopular = (tier as any).popular;

                  return (
                    <div
                      key={tier.id}
                      onClick={() => setLuxuryTier(tier.id as LuxuryTier)}
                      className={`rounded-3xl border-2 transition-all duration-300 cursor-pointer relative flex flex-col justify-between overflow-hidden group ${
                        isSelected
                          ? 'border-[#181B1D] bg-neutral-50/80 shadow-2xl scale-[1.02] ring-2 ring-[#181B1D]/20'
                          : 'border-neutral-200 bg-white hover:border-neutral-400 hover:bg-neutral-50/40'
                      }`}
                    >
                      {isPopular && (
                        <div className="bg-[#181B1D] text-[#C8DC89] text-[11px] font-bold uppercase tracking-wider text-center py-1.5 border-b border-neutral-800 flex items-center justify-center gap-1.5">
                          <Crown className="w-3.5 h-3.5 text-[#7A9E2D]" /> Most Selected by Homeowners
                        </div>
                      )}

                      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h4 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#181B1D]">
                                {tier.title}
                              </h4>
                              <p className="text-xs text-[#5A625C] font-medium mt-0.5">{tier.tagline}</p>
                            </div>
                            <div
                              className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                                isSelected
                                  ? 'bg-[#7A9E2D] border-[#7A9E2D] text-white shadow-sm'
                                  : 'border-neutral-300 group-hover:border-neutral-400'
                              }`}
                            >
                              {isSelected && <Check className="w-4 h-4" />}
                            </div>
                          </div>

                          <div className="my-5 pt-4 border-t border-neutral-200">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A9E2D] block mb-3">
                              Specifications Included:
                            </span>
                            <ul className="space-y-2.5">
                              {tier.features.map((feat, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-xs text-[#181B1D] leading-snug">
                                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D] flex-shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-xs font-semibold">
                          <span className="text-[#5A625C]">{tier.priceNote}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            isSelected ? 'bg-[#7A9E2D] text-white' : 'bg-neutral-100 text-[#181B1D]'
                          }`}>
                            {isSelected ? 'Selected' : 'Select Tier'}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-neutral-200">
                <div className="text-xs sm:text-sm text-[#5A625C]">
                  Selected Level: <strong className="text-[#181B1D] font-serif-luxury text-base">{luxuryTier}</strong>
                </div>

                <button
                  onClick={() => setCurrentStep(2)}
                  className="w-full sm:w-auto px-8 sm:px-10 py-4 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-white/20"
                >
                  <span>Proceed to Step 2: Choose Place</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <div className="mb-8 sm:mb-10 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[#181B1D] text-xs font-bold uppercase tracking-wider mb-2">
                  <Home className="w-3.5 h-3.5 text-[#7A9E2D]" /> Step 2: Choose the Place
                </div>
                <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl lg:text-4xl text-[#181B1D]">
                  Select Your Property Layout & Size
                </h3>
                <p className="text-xs sm:text-sm text-[#5A625C] mt-2 max-w-2xl leading-relaxed">
                  Choose your configuration (2BHK, 3BHK, Villa, etc.) so we can calibrate room dimensions and structural woodwork area.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10">
                {PROPERTY_TYPES.map((prop) => {
                  const isSelected = propertyType === prop.id;

                  return (
                    <div
                      key={prop.id}
                      onClick={() => setPropertyType(prop.id)}
                      className={`p-6 sm:p-7 rounded-3xl border-2 transition-all duration-300 cursor-pointer text-left relative group flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#181B1D] bg-neutral-50/80 shadow-xl scale-[1.02] ring-2 ring-[#181B1D]/20'
                          : 'border-neutral-200 bg-white hover:border-neutral-400 hover:bg-neutral-50/40'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-10 h-10 rounded-2xl bg-neutral-100 text-[#7A9E2D] flex items-center justify-center font-bold">
                            <Building2 className="w-5 h-5" />
                          </div>
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                              isSelected
                                ? 'bg-[#7A9E2D] border-[#7A9E2D] text-white shadow-sm'
                                : 'border-neutral-300 group-hover:border-neutral-400'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                        </div>

                        <h4 className="font-serif-luxury font-bold text-xl text-[#181B1D] mb-1">
                          {prop.label}
                        </h4>
                        <p className="text-xs text-[#5A625C] mb-4 leading-relaxed">{prop.desc}</p>
                      </div>

                      <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-xs">
                        <span className="px-2.5 py-1 rounded-md bg-neutral-100 text-[#181B1D] font-bold text-[11px] tracking-wider">
                          ~{prop.baseAreaSqft} SQ.FT AVG
                        </span>
                        <span className={`font-semibold ${isSelected ? 'text-[#7A9E2D]' : 'text-[#5A625C]'}`}>
                          {isSelected ? 'Selected' : 'Click to Pick'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-neutral-200">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-neutral-200 hover:bg-neutral-100 text-xs font-semibold text-[#181B1D] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Level of Luxury</span>
                </button>

                <div className="text-xs sm:text-sm text-[#5A625C] text-center">
                  Selected Place: <strong className="text-[#181B1D] font-serif-luxury text-base">{propertyType}</strong>
                </div>

                <button
                  onClick={() => setCurrentStep(3)}
                  className="w-full sm:w-auto px-8 sm:px-10 py-4 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-white/20"
                >
                  <span>Proceed to Step 3: Choose Area</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10 text-center sm:text-left">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[#181B1D] text-xs font-bold uppercase tracking-wider mb-2">
                    <Layers className="w-3.5 h-3.5 text-[#7A9E2D]" /> Step 3: Choose the Area
                  </div>
                  <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl lg:text-4xl text-[#181B1D]">
                    Which Specific Spaces Would You Like Us to Design?
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A625C] mt-2 max-w-2xl leading-relaxed">
                    Pick all the rooms you need (Bedroom, Living Room, Bathroom, Kitchen, etc.). Customize your space list.
                  </p>
                </div>

                <button
                  onClick={handleSelectAll}
                  className="px-5 py-2.5 rounded-full border border-neutral-300 text-[#181B1D] hover:bg-neutral-100 text-xs font-bold transition-all self-center sm:self-auto cursor-pointer shadow-xs"
                >
                  {selectedAreas.length === ROOM_ITEMS.length ? 'Reset to Essentials' : 'Select All 10 Spaces'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 mb-10">
                {ROOM_ITEMS.map((room) => {
                  const isSelected = selectedAreas.includes(room.id);

                  return (
                    <div
                      key={room.id}
                      onClick={() => toggleRoom(room.id)}
                      className={`p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer text-left relative flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#181B1D] bg-neutral-50/80 shadow-md scale-[1.01] ring-1 ring-[#181B1D]/30'
                          : 'border-neutral-200 bg-white hover:border-neutral-400 hover:bg-neutral-50/40'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                            isSelected ? 'bg-[#7A9E2D] text-white' : 'bg-neutral-100 text-[#5A625C]'
                          }`}>
                            {renderRoomIcon(room.iconName)}
                          </div>
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                              isSelected
                                ? 'bg-[#7A9E2D] border-[#7A9E2D] text-white shadow-xs'
                                : 'border-neutral-300'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </div>
                        </div>

                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#7A9E2D] mb-1">
                          {room.category}
                        </div>
                        <h4 className="font-serif-luxury font-bold text-base text-[#181B1D] mb-1.5">
                          {room.label}
                        </h4>
                        <p className="text-xs text-[#5A625C] leading-relaxed mb-3">{room.desc}</p>
                      </div>

                      <div className="pt-3 border-t border-neutral-200 flex items-center justify-between text-[11px]">
                        <span className="text-[#5A625C] font-medium">{room.standardSize}</span>
                        <span className={`font-bold ${isSelected ? 'text-[#7A9E2D]' : 'text-[#6E7A71]'}`}>
                          {isSelected ? '✓ Included' : '+ Add Space'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-neutral-200">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-neutral-200 hover:bg-neutral-100 text-xs font-semibold text-[#181B1D] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Choose Place</span>
                </button>

                <div className="text-xs sm:text-sm text-[#5A625C] text-center">
                  Total Selected: <strong className="text-[#181B1D] font-serif-luxury text-base">{selectedAreas.length} Rooms</strong>
                </div>

                <button
                  onClick={() => setCurrentStep(4)}
                  className="w-full sm:w-auto px-8 sm:px-10 py-4 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-white/20"
                >
                  <span>Generate Price Dashboard & BOQ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-neutral-200">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider mb-2 border border-neutral-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7A9E2D]" /> Official Price Intelligence Report
                  </div>
                  <h3 className="font-serif-luxury font-bold text-2xl sm:text-4xl text-[#181B1D]">
                    Your Customized Interior BOQ Dashboard
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A625C] mt-1">
                    Live itemized quotation configured for your property size, luxury tier, and room selection.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="px-3.5 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-[#181B1D] flex items-center gap-1.5 cursor-pointer transition-colors border border-neutral-200"
                    title="Change Luxury Level"
                  >
                    <span>Tier: {luxuryTier}</span>
                    <Sliders className="w-3 h-3 text-[#7A9E2D]" />
                  </button>
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="px-3.5 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-[#181B1D] flex items-center gap-1.5 cursor-pointer transition-colors border border-neutral-200"
                    title="Change Place/Layout"
                  >
                    <span>Place: {propertyType}</span>
                    <Sliders className="w-3 h-3 text-[#7A9E2D]" />
                  </button>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-3.5 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-[#181B1D] flex items-center gap-1.5 cursor-pointer transition-colors border border-neutral-200"
                    title="Change Rooms"
                  >
                    <span>{selectedAreas.length} Spaces</span>
                    <Sliders className="w-3 h-3 text-[#7A9E2D]" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
                <div className="lg:col-span-2 p-8 sm:p-10 rounded-3xl bg-[#181B1D] text-white shadow-2xl border border-white/10 relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#7A9E2D]/15 blur-3xl pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs uppercase tracking-widest text-neutral-300 font-bold">
                        Estimated Turnkey Price Range
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/15">
                        Fixed-Price Assurance
                      </span>
                    </div>

                    <div className="font-serif-luxury font-bold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-3">
                      {liveEstimate.formattedMin} – {liveEstimate.formattedMax}
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
                      Includes 100% factory-manufactured woodwork, hardware, countertop slabs, electrical ambient lighting, installation labour, GST & 10-year warranty.
                    </p>
                  </div>

                  <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#C8DC89]">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#7A9E2D]" />
                      <span>Zero Price Escalation Guarantee</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#7A9E2D]" />
                      <span>45-Day Handover Assurance</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 rounded-3xl bg-neutral-50 border border-neutral-200 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif-luxury font-bold text-lg text-[#181B1D] mb-2">
                      Ready to Bring This Design to Life?
                    </h4>
                    <p className="text-xs text-[#5A625C] leading-relaxed mb-6">
                      Schedule a complimentary 1-on-1 session with our senior architect for personalized 3D VR renders and site measurements.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={onOpenConsultation}
                      className="w-full py-3.5 px-6 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-white/20"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Book Free 3D Consultation</span>
                    </button>

                    <button
                      onClick={() => window.print()}
                      className="w-full py-3 px-6 rounded-full bg-white hover:bg-neutral-100 text-[#181B1D] border border-neutral-200 font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Printer className="w-4 h-4 text-[#7A9E2D]" />
                      <span>Print / Save BOQ Summary</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                  <h4 className="font-serif-luxury font-bold text-xl sm:text-2xl text-[#181B1D]">
                    Itemized Space-by-Space Cost Breakdown
                  </h4>
                  <span className="text-xs text-[#5A625C]">
                    Showing <strong>{selectedAreas.length}</strong> configured areas
                  </span>
                </div>
                <div className="sm:hidden text-[11px] text-[#7A9E2D] mb-2 font-medium">
                  ← Swipe horizontally to see room inclusions & costs →
                </div>

                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[650px]">
                      <thead>
                        <tr className="bg-[#181B1D] text-white text-xs uppercase tracking-wider">
                          <th className="p-4 font-serif-luxury w-1/4">Space / Room</th>
                          <th className="p-4 font-serif-luxury w-1/2">Standard Inclusions & Modules</th>
                          <th className="p-4 font-serif-luxury w-1/4 text-right">Estimated Cost</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100 text-xs sm:text-sm text-[#3A4145]">
                        {(liveEstimate.roomBreakdown || []).map((item, idx) => (
                          <tr key={idx} className="hover:bg-neutral-50 transition-colors">
                            <td className="p-4 font-bold text-[#181B1D]">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#7A9E2D] flex-shrink-0" />
                                <span>{item.room}</span>
                              </div>
                            </td>
                            <td className="p-4 text-xs text-[#5A625C] leading-relaxed">
                              {item.inclusions}
                            </td>
                            <td className="p-4 font-bold text-[#181B1D] text-right font-serif-luxury text-sm sm:text-base">
                              {item.formattedMin} – {item.formattedMax}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="bg-neutral-100 font-bold text-xs sm:text-sm text-[#181B1D]">
                          <td className="p-4 uppercase tracking-wider font-serif-luxury">
                            Total Turnkey Estimate ({propertyType})
                          </td>
                          <td className="p-4 text-xs text-[#5A625C]">
                            Tier: {luxuryTier} • All materials, installation & warranty included
                          </td>
                          <td className="p-4 text-right font-serif-luxury text-base sm:text-lg text-[#181B1D]">
                            {liveEstimate.formattedMin} – {liveEstimate.formattedMax}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-3xl bg-neutral-50 border border-neutral-200 mb-10">
                <h4 className="font-serif-luxury font-bold text-lg text-[#181B1D] mb-3">
                  Included Material & Hardware Architecture ({luxuryTier} Grade)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                    <span className="text-[10px] uppercase font-bold text-[#7A9E2D] block mb-1">Core Board</span>
                    <strong className="text-[#181B1D] block">
                      {luxuryTier === 'Essentials' ? 'MR-Grade Commercial Ply' : luxuryTier === 'Luxury' ? '100% Calibrated Marine Ply IS 710' : 'Bespoke European Birch Ply'}
                    </strong>
                    <span className="text-[#5A625C] text-[11px]">Borer & Termite Proof</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                    <span className="text-[10px] uppercase font-bold text-[#7A9E2D] block mb-1">Shutter Finish</span>
                    <strong className="text-[#181B1D] block">
                      {luxuryTier === 'Essentials' ? '1mm Anti-Scratch Laminate' : luxuryTier === 'Luxury' ? 'High-Gloss Acrylic / PU Finish' : 'Italian Natural Wood Veneer'}
                    </strong>
                    <span className="text-[#5A625C] text-[11px]">Seamless Edge-Banded</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                    <span className="text-[10px] uppercase font-bold text-[#7A9E2D] block mb-1">Motion Hardware</span>
                    <strong className="text-[#181B1D] block">
                      {luxuryTier === 'Essentials' ? 'Hettich Soft-Close Channels' : luxuryTier === 'Luxury' ? 'Blum Concealed Hinges & Tandem' : 'Blum Servo-Drive Motorized'}
                    </strong>
                    <span className="text-[#5A625C] text-[11px]">German Tested 2,00,000 Cycles</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                    <span className="text-[10px] uppercase font-bold text-[#7A9E2D] block mb-1">Warranty</span>
                    <strong className="text-[#181B1D] block">
                      {luxuryTier === 'Essentials' ? '5-Year Warranty' : luxuryTier === 'Luxury' ? '10-Year Comprehensive' : 'Lifetime Concierge Care'}
                    </strong>
                    <span className="text-[#5A625C] text-[11px]">Direct Atelier Certificate</span>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-10 rounded-3xl bg-[#181B1D] text-white border border-white/10 shadow-xl">
                {!leadSaved ? (
                  <form onSubmit={handleSendDetailedBOQ}>
                    <div className="text-center max-w-xl mx-auto mb-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-neutral-200 text-xs font-bold uppercase tracking-wider mb-2 border border-white/10">
                        <Send className="w-3.5 h-3.5 text-[#7A9E2D]" /> Instant Delivery
                      </div>
                      <h4 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
                        Get Official PDF Quotation on WhatsApp / Email
                      </h4>
                      <p className="text-xs sm:text-sm text-neutral-300 mt-1">
                        We&apos;ll send the detailed architectural specification sheet with CAD 2D plan recommendations.
                      </p>
                    </div>

                    {errorMsg && (
                      <div className="mb-4 p-3 rounded-xl bg-rose-900/40 border border-rose-500 text-rose-200 text-xs text-center">
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">Your Name *</label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#7A9E2D] absolute left-3.5 top-3.5" />
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Rahul Verma"
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141718] border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#7A9E2D] text-sm text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">Mobile Number *</label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#7A9E2D] absolute left-3.5 top-3.5" />
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="10-digit number"
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141718] border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#7A9E2D] text-sm text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">Email Address</label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#7A9E2D] absolute left-3.5 top-3.5" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@domain.com"
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141718] border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#7A9E2D] text-sm text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-300 uppercase mb-1">Project City</label>
                        <div className="relative">
                          <MapPin className="w-4 h-4 text-[#7A9E2D] absolute left-3.5 top-3.5" />
                          <select
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141718] border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#7A9E2D] text-sm text-white"
                          >
                            {CITIES.map((c) => (
                              <option key={c} value={c} className="bg-[#23272A] text-white">
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="text-center">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-10 py-4 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl active:scale-95 inline-flex items-center gap-2 cursor-pointer border border-white/20 disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                        <span>{isSubmitting ? 'Sending Quotation...' : 'Send Detailed BOQ to My WhatsApp & Email'}</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-6">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#7A9E2D]/20 text-[#7A9E2D] mb-4">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="font-serif-luxury font-bold text-2xl text-white mb-2">
                      Quotation Successfully Dispatched!
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto mb-6">
                      We have recorded your specifications for <strong>{propertyType}</strong> ({luxuryTier} Tier). Our architectural lead will connect with your itemized quotation.
                    </p>
                    <button
                      onClick={onOpenConsultation}
                      className="px-8 py-3.5 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Book Free 3D Design Session</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-6 py-3 rounded-full border border-neutral-200 hover:bg-neutral-100 text-xs font-semibold text-[#181B1D] inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <RefreshCcw className="w-4 h-4 text-[#7A9E2D]" />
                  <span>Start Fresh / Recalculate from Step 1</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-6 py-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-[#181B1D] inline-flex items-center gap-2 cursor-pointer transition-colors border border-neutral-200"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Adjust Spaces & Rooms</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
