'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface HowWeServeSectionProps {
  onOpenConsultation: () => void;
}

/* =========================================================================
   CUSTOM CLEAN EDITORIAL ILLUSTRATIONS FOR EACH OF THE 6 STEPS
   ========================================================================= */

// Step 1: Meet Your Designer
const MeetDesignerIllustration = () => (
  <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[300px] object-contain">
    {/* Background room subtle lines */}
    <path d="M50 280 L450 280" stroke="#D2DAC5" strokeWidth="2" strokeLinecap="round" />
    <rect x="360" y="80" width="80" height="140" rx="4" stroke="#D2DAC5" strokeWidth="2" fill="#EEF2E6" fillOpacity="0.5" />
    <line x1="400" y1="80" x2="400" y2="220" stroke="#D2DAC5" strokeWidth="1.5" />
    <line x1="360" y1="150" x2="440" y2="150" stroke="#D2DAC5" strokeWidth="1.5" />
    
    {/* Planter pot */}
    <path d="M375 280 L380 230 L405 230 L410 280 Z" stroke="#23272A" strokeWidth="2" fill="#EEF2E6" />
    <path d="M392 230 Q370 190 385 170 Q400 200 392 230 Z" fill="#7A9E2D" />
    <path d="M392 230 Q415 190 400 170 Q385 200 392 230 Z" fill="#7A9E2D" />

    {/* Designer (Left) */}
    <circle cx="160" cy="110" r="22" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <path d="M140 105 Q160 85 180 105 Q170 115 160 115 Q150 115 140 105 Z" fill="#7A9E2D" />
    <path d="M135 150 C135 135 185 135 185 150 L195 280 L125 280 Z" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    {/* Apron accent */}
    <path d="M145 155 L175 155 L170 230 L150 230 Z" fill="#7A9E2D" />
    <circle cx="160" cy="180" r="4" fill="#FFFFFF" />
    {/* Hand holding blueprint sheet */}
    <path d="M175 170 L220 185" stroke="#23272A" strokeWidth="2.5" strokeLinecap="round" />

    {/* Table & Blueprint */}
    <path d="M190 200 L330 200 L320 280 L200 280 Z" stroke="#23272A" strokeWidth="2" fill="#EEF2E6" fillOpacity="0.6" />
    <rect x="210" y="180" width="100" height="40" rx="2" transform="rotate(-6 210 180)" stroke="#7A9E2D" strokeWidth="2" fill="#FFFFFF" />
    <line x1="220" y1="190" x2="280" y2="183" stroke="#7A9E2D" strokeWidth="1.5" strokeDasharray="3 3" />
    <line x1="220" y1="200" x2="270" y2="194" stroke="#7A9E2D" strokeWidth="1.5" strokeDasharray="3 3" />

    {/* Homeowner (Right) */}
    <circle cx="310" cy="120" r="22" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <path d="M290 115 Q310 95 330 115 Q320 128 310 128 Q300 128 290 115 Z" fill="#23272A" />
    <path d="M285 160 C285 145 335 145 335 160 L345 280 L275 280 Z" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <path d="M295 180 L260 190" stroke="#23272A" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

// Step 2: Book Your Order (Tablet with 3D Quote)
const BookOrderIllustration = () => (
  <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[300px] object-contain">
    {/* Tablet Outline */}
    <rect x="90" y="40" width="320" height="230" rx="20" stroke="#23272A" strokeWidth="3" fill="#FFFFFF" />
    <circle cx="400" cy="155" r="4" fill="#7A9E2D" />
    
    {/* Screen Container */}
    <rect x="110" y="55" width="275" height="200" rx="8" stroke="#D2DAC5" strokeWidth="1.5" fill="#F9FAF7" />
    
    {/* Top Brand bar */}
    <circle cx="125" cy="70" r="5" fill="#7A9E2D" />
    <text x="135" y="73" fill="#23272A" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Spiritual Home Solutions</text>
    <line x1="110" y1="82" x2="385" y2="82" stroke="#E1E8DC" strokeWidth="1" />

    {/* Left 3D Bedroom Isometric Render */}
    <path d="M130 135 L190 105 L250 135 L190 165 Z" stroke="#7A9E2D" strokeWidth="2" fill="#EEF2E6" />
    {/* Bed Box */}
    <path d="M150 145 L200 120 L240 140 L190 165 Z" stroke="#23272A" strokeWidth="1.5" fill="#FFFFFF" />
    {/* Pillows */}
    <rect x="165" y="130" width="22" height="12" rx="2" transform="rotate(-25 165 130)" stroke="#7A9E2D" strokeWidth="1.5" fill="#C8DC89" />
    <rect x="185" y="120" width="22" height="12" rx="2" transform="rotate(-25 185 120)" stroke="#7A9E2D" strokeWidth="1.5" fill="#C8DC89" />
    {/* Side Lamp */}
    <line x1="140" y1="120" x2="140" y2="140" stroke="#23272A" strokeWidth="2" />
    <path d="M133 120 L147 120 L143 110 L137 110 Z" fill="#7A9E2D" />

    {/* Right Instant Quote Card */}
    <rect x="270" y="95" width="105" height="135" rx="6" stroke="#D2DAC5" strokeWidth="1.5" fill="#FFFFFF" />
    <rect x="278" y="103" width="60" height="7" rx="2" fill="#7A9E2D" />
    <text x="280" y="108" fill="#FFFFFF" fontSize="5" fontWeight="bold">INSTANT QUOTE</text>
    
    <text x="278" y="125" fill="#525D54" fontSize="7">Woodwork: <tspan fontWeight="bold" fill="#23272A">₹4,75,000</tspan></text>
    <text x="278" y="140" fill="#525D54" fontSize="7">Hardware: <tspan fontWeight="bold" fill="#23272A">₹85,622</tspan></text>
    <text x="278" y="155" fill="#525D54" fontSize="7">Lighting: <tspan fontWeight="bold" fill="#23272A">₹41,300</tspan></text>
    
    <line x1="278" y1="165" x2="367" y2="165" stroke="#E1E8DC" strokeWidth="1" />
    <text x="278" y="178" fill="#23272A" fontSize="8" fontWeight="bold">Total: ₹6,01,922</text>
    
    {/* Book Button */}
    <rect x="278" y="190" width="89" height="22" rx="4" fill="#7A9E2D" />
    <text x="292" y="204" fill="#FFFFFF" fontSize="7" fontWeight="bold">BOOK YOUR ORDER</text>

    {/* Hand clicking */}
    <path d="M375 220 L350 205 L355 195 L370 205 L385 180 L395 185 L380 215 Z" stroke="#23272A" strokeWidth="2" fill="#FFFFFF" />
  </svg>
);

// Step 3: Finalise Your Design (Wall Grid & Laser Measuring)
const FinaliseDesignIllustration = () => (
  <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[300px] object-contain">
    {/* Floor line */}
    <path d="M40 280 L460 280" stroke="#D2DAC5" strokeWidth="2" strokeLinecap="round" />

    {/* Wall Grid / Window Frame */}
    <rect x="210" y="60" width="130" height="150" stroke="#7A9E2D" strokeWidth="3" fill="#EEF2E6" fillOpacity="0.4" />
    <line x1="275" y1="60" x2="275" y2="210" stroke="#7A9E2D" strokeWidth="2" />
    <line x1="210" y1="110" x2="340" y2="110" stroke="#7A9E2D" strokeWidth="2" />
    <line x1="210" y1="160" x2="340" y2="160" stroke="#7A9E2D" strokeWidth="2" />

    {/* Step Ladder */}
    <path d="M140 280 L180 150 L200 150 L220 280" stroke="#23272A" strokeWidth="3" strokeLinejoin="round" />
    <line x1="155" y1="240" x2="205" y2="240" stroke="#23272A" strokeWidth="2.5" />
    <line x1="165" y1="200" x2="195" y2="200" stroke="#23272A" strokeWidth="2.5" />
    <line x1="175" y1="165" x2="190" y2="165" stroke="#23272A" strokeWidth="2.5" />

    {/* Surveyor / Engineer standing on right measuring */}
    <circle cx="370" cy="120" r="18" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <path d="M358 115 L382 115 L380 105 L360 105 Z" fill="#7A9E2D" />
    
    <path d="M350 155 C350 140 390 140 390 155 L395 280 L345 280 Z" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <path d="M355 170 L340 130 L340 60" stroke="#23272A" strokeWidth="2" strokeLinecap="round" />
    
    {/* Measuring tool line going to wall */}
    <line x1="340" y1="60" x2="210" y2="60" stroke="#7A9E2D" strokeWidth="2" strokeDasharray="4 4" />
    <circle cx="340" cy="60" r="4" fill="#7A9E2D" />
    <circle cx="210" cy="60" r="4" fill="#7A9E2D" />
    <text x="260" y="52" fill="#7A9E2D" fontSize="10" fontWeight="bold">2400 mm</text>
  </svg>
);

// Step 4: Send Designs to Factory (Laptop 3D Rendering)
const FactoryDesignIllustration = () => (
  <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[300px] object-contain">
    {/* Floor line */}
    <path d="M40 280 L460 280" stroke="#D2DAC5" strokeWidth="2" strokeLinecap="round" />

    {/* Background bookshelf & plants */}
    <rect x="220" y="50" width="160" height="150" stroke="#D2DAC5" strokeWidth="2" fill="none" />
    <line x1="220" y1="90" x2="380" y2="90" stroke="#D2DAC5" strokeWidth="1.5" />
    <line x1="220" y1="130" x2="380" y2="130" stroke="#D2DAC5" strokeWidth="1.5" />
    <rect x="235" y="65" width="25" height="25" fill="#EEF2E6" stroke="#23272A" strokeWidth="1" />
    <rect x="270" y="60" width="8" height="30" fill="#7A9E2D" />
    <rect x="280" y="65" width="8" height="25" fill="#C8DC89" />
    <rect x="290" y="60" width="8" height="30" fill="#23272A" />

    {/* Large Central Laptop */}
    <rect x="130" y="100" width="240" height="150" rx="8" stroke="#23272A" strokeWidth="3" fill="#FFFFFF" />
    <rect x="145" y="115" width="210" height="120" rx="4" stroke="#D2DAC5" strokeWidth="1" fill="#FFFFFF" />
    {/* 3D Living Room render inside screen */}
    <path d="M165 190 L250 140 L335 190 L250 220 Z" stroke="#7A9E2D" strokeWidth="2" fill="#EEF2E6" />
    {/* Mini sofa */}
    <rect x="210" y="160" width="80" height="35" rx="4" stroke="#23272A" strokeWidth="1.5" fill="#FFFFFF" />
    <line x1="210" y1="175" x2="290" y2="175" stroke="#7A9E2D" strokeWidth="1" />
    {/* Screen HUD tags */}
    <rect x="155" y="125" width="55" height="12" rx="2" fill="#7A9E2D" />
    <text x="160" y="134" fill="#FFFFFF" fontSize="7" fontWeight="bold">FACTORY CRAFT SYNC</text>

    {/* Laptop Base Keyboard */}
    <path d="M100 250 L400 250 L380 270 L120 270 Z" stroke="#23272A" strokeWidth="3" fill="#EEF2E6" />
    <rect x="220" y="255" width="60" height="10" rx="2" stroke="#23272A" strokeWidth="1" fill="#FFFFFF" />
  </svg>
);

// Step 5: Kick Off Dispatch (Automated Factory Packaging)
const FactoryDispatchIllustration = () => (
  <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[300px] object-contain">
    {/* Floor line */}
    <path d="M40 280 L460 280" stroke="#D2DAC5" strokeWidth="2" strokeLinecap="round" />

    {/* Factory Automation Control Panel & Conveyor */}
    <rect x="140" y="110" width="50" height="170" rx="4" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <circle cx="155" cy="130" r="4" fill="#7A9E2D" />
    <circle cx="170" cy="130" r="4" fill="#7A9E2D" />
    <circle cx="155" cy="145" r="4" fill="#23272A" />
    <circle cx="170" cy="145" r="4" fill="#23272A" />
    <rect x="150" y="165" width="30" height="40" rx="2" stroke="#7A9E2D" strokeWidth="1.5" fill="#EEF2E6" />

    {/* Conveyor Table */}
    <rect x="190" y="180" width="220" height="30" stroke="#23272A" strokeWidth="2.5" fill="#EEF2E6" />
    <line x1="230" y1="210" x2="230" y2="280" stroke="#23272A" strokeWidth="3" />
    <line x1="370" y1="210" x2="370" y2="280" stroke="#23272A" strokeWidth="3" />
    {/* Conveyor rollers */}
    <circle cx="210" cy="195" r="7" stroke="#23272A" strokeWidth="2" fill="#FFFFFF" />
    <circle cx="250" cy="195" r="7" stroke="#23272A" strokeWidth="2" fill="#FFFFFF" />
    <circle cx="290" cy="195" r="7" stroke="#23272A" strokeWidth="2" fill="#FFFFFF" />
    <circle cx="330" cy="195" r="7" stroke="#23272A" strokeWidth="2" fill="#FFFFFF" />
    <circle cx="370" cy="195" r="7" stroke="#23272A" strokeWidth="2" fill="#FFFFFF" />

    {/* Modular Box Package on conveyor */}
    <rect x="255" y="115" width="70" height="65" rx="4" stroke="#7A9E2D" strokeWidth="2.5" fill="#EEF2E6" fillOpacity="0.7" />
    <line x1="255" y1="147" x2="325" y2="147" stroke="#7A9E2D" strokeWidth="2" />
    <line x1="290" y1="115" x2="290" y2="180" stroke="#7A9E2D" strokeWidth="2" />
    <rect x="270" y="130" width="25" height="15" rx="2" fill="#7A9E2D" />
    <text x="273" y="141" fill="#FFFFFF" fontSize="6" fontWeight="bold">PASS QC</text>

    {/* Factory Quality Technician standing on right */}
    <circle cx="400" cy="120" r="18" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <path d="M388 115 L412 115 L410 105 L390 105 Z" fill="#7A9E2D" />
    <path d="M380 155 C380 140 420 140 420 155 L425 280 L375 280 Z" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <path d="M385 180 L350 170" stroke="#23272A" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

// Step 6: Complete Installation & Handover (Fitting Kitchen Overhead Cabinets)
const InstallationHandoverIllustration = () => (
  <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[300px] object-contain">
    {/* Floor line */}
    <path d="M40 280 L460 280" stroke="#D2DAC5" strokeWidth="2" strokeLinecap="round" />

    {/* Kitchen Base Counter on floor */}
    <rect x="180" y="190" width="240" height="90" rx="4" stroke="#23272A" strokeWidth="2.5" fill="#EEF2E6" />
    <line x1="260" y1="190" x2="260" y2="280" stroke="#23272A" strokeWidth="2" />
    <line x1="340" y1="190" x2="340" y2="280" stroke="#23272A" strokeWidth="2" />
    {/* Handles */}
    <line x1="210" y1="205" x2="230" y2="205" stroke="#7A9E2D" strokeWidth="3" strokeLinecap="round" />
    <line x1="290" y1="205" x2="310" y2="205" stroke="#7A9E2D" strokeWidth="3" strokeLinecap="round" />
    <line x1="370" y1="205" x2="390" y2="205" stroke="#7A9E2D" strokeWidth="3" strokeLinecap="round" />

    {/* Kitchen Overhead Wall Cabinets */}
    <rect x="180" y="50" width="240" height="75" rx="4" stroke="#7A9E2D" strokeWidth="2.5" fill="#FFFFFF" />
    <line x1="260" y1="50" x2="260" y2="125" stroke="#7A9E2D" strokeWidth="2" />
    <line x1="340" y1="50" x2="340" y2="125" stroke="#7A9E2D" strokeWidth="2" />
    <rect x="270" y="60" width="60" height="50" rx="2" fill="#EEF2E6" fillOpacity="0.6" stroke="#7A9E2D" strokeWidth="1" />
    <path d="M285 110 L315 110 L325 125 L275 125 Z" fill="#7A9E2D" />

    {/* Master Installer on Ladder on left fitting cabinet */}
    <path d="M90 280 L130 140 L150 140 L180 280" stroke="#23272A" strokeWidth="3" strokeLinejoin="round" />
    <line x1="105" y1="240" x2="165" y2="240" stroke="#23272A" strokeWidth="2.5" />
    <line x1="115" y1="195" x2="155" y2="195" stroke="#23272A" strokeWidth="2.5" />
    <line x1="125" y1="155" x2="145" y2="155" stroke="#23272A" strokeWidth="2.5" />

    {/* Master Installer */}
    <circle cx="140" cy="105" r="16" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <path d="M130 100 L150 100 L148 92 L132 92 Z" fill="#7A9E2D" />
    <path d="M125 135 C125 120 160 120 160 135 L165 240 L120 240 Z" stroke="#23272A" strokeWidth="2.5" fill="#FFFFFF" />
    <path d="M150 130 L180 80" stroke="#23272A" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="180" cy="80" r="4" fill="#7A9E2D" />
  </svg>
);

const STEP_DATA = [
  {
    stepNumber: 1,
    title: 'Meet Your Designer',
    description: 'Share your ideas and floor plan to receive personalised 3D designs and an instant quote.',
    illustration: <MeetDesignerIllustration />,
  },
  {
    stepNumber: 2,
    title: 'Book Your Order',
    description: 'Pay 10% of the woodwork and home decor services to book your order and lock factory slots.',
    illustration: <BookOrderIllustration />,
  },
  {
    stepNumber: 3,
    title: 'Finalise Your Design',
    description: 'Choose your materials, finishes and colours. Pay the next 10% to lock drawings and begin laser site survey.',
    illustration: <FinaliseDesignIllustration />,
  },
  {
    stepNumber: 4,
    title: 'Send Designs to Factory',
    description: 'Pay 30% of woodwork and 80% of decor services to begin factory workshop precision manufacturing.',
    illustration: <FactoryDesignIllustration />,
  },
  {
    stepNumber: 5,
    title: 'Kick Off Dispatch',
    description: 'Pay the remaining 50% of woodwork to dispatch your order post-QC checks and begin on-site installation.',
    illustration: <FactoryDispatchIllustration />,
  },
  {
    stepNumber: 6,
    title: 'Complete Installation & Handover',
    description: 'Our certified master team installs, completes 146-point checks, and hands over your home for a smooth move-in.',
    illustration: <InstallationHandoverIllustration />,
  },
];

export const HowWeServeSection: React.FC<HowWeServeSectionProps> = ({ onOpenConsultation }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const currentStep = STEP_DATA[activeStepIndex];

  const handleNext = () => {
    setActiveStepIndex((prev) => (prev + 1) % STEP_DATA.length);
  };

  const handlePrev = () => {
    setActiveStepIndex((prev) => (prev - 1 + STEP_DATA.length) % STEP_DATA.length);
  };

  return (
    <section id="how-we-serve" className="py-20 sm:py-28 bg-[#FAFAF8] border-t border-neutral-200 w-full">
      <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight">
            From Design to Move-In
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#5A625C]">
            A seamless, milestone-backed journey with complete transparency at every stage.
          </p>
        </div>

        {/* Top Connected Numbered Stepper Line matching reference video */}
        <div className="relative mb-12 max-w-3xl mx-auto px-6">
          {/* Background Connecting Line */}
          <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-0.5 bg-neutral-200 z-0" />

          {/* Numbered Step Circles */}
          <div className="relative z-10 flex items-center justify-between">
            {STEP_DATA.map((item, idx) => {
              const isActive = activeStepIndex === idx;
              const isPast = idx < activeStepIndex;

              return (
                <button
                  key={item.stepNumber}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-300 cursor-pointer shadow-2xs ${
                    isActive
                      ? 'bg-[#181B1D] text-white scale-110 shadow-md ring-4 ring-neutral-200'
                      : isPast
                      ? 'bg-neutral-800 text-white'
                      : 'bg-white text-[#3A4145] border-2 border-neutral-300 hover:border-[#181B1D]'
                  }`}
                  aria-label={`Go to step ${item.stepNumber}: ${item.title}`}
                >
                  {item.stepNumber}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Step Card with Left/Right Arrows */}
        <div className="relative bg-white rounded-3xl p-6 sm:p-12 border border-neutral-200 shadow-lg min-h-[380px] flex items-center">
          {/* Left Arrow Navigation */}
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-[#181B1D] text-[#181B1D] hover:text-white border border-neutral-200 shadow-md flex items-center justify-center transition-all cursor-pointer z-20"
            aria-label="Previous step"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Main Slide Content: Left Text & Right Illustration */}
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center px-4 sm:px-10">
            {/* Left Column: Title & Description */}
            <div className="md:col-span-5 space-y-4 text-left">
              <div className="inline-block px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider border border-neutral-200">
                Step {currentStep.stepNumber} of 6
              </div>
              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#181B1D] leading-tight">
                {currentStep.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A625C] leading-relaxed">
                {currentStep.description}
              </p>
            </div>

            {/* Right Column: Custom Illustration Artwork */}
            <div className="md:col-span-7 flex items-center justify-center h-64 sm:h-72 w-full">
              {currentStep.illustration}
            </div>
          </div>

          {/* Right Arrow Navigation */}
          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-[#181B1D] text-[#181B1D] hover:text-white border border-neutral-200 shadow-md flex items-center justify-center transition-all cursor-pointer z-20"
            aria-label="Next step"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
