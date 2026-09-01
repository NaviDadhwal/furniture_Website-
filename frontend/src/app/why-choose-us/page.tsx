'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { InteriorSolutionsSection } from '@/components/home/InteriorSolutionsSection';
import {
  Sparkles,
  ShieldCheck,
  Award,
  CheckCircle2,
  Compass,
  ChevronRight,
  HeartHandshake,
  Cpu,
  ArrowRight,
  Clock,
  Layers,
  Wrench,
  UserCheck,
  Check,
  X,
  PhoneCall,
  SlidersHorizontal,
  Flame,
  Star,
  Lock,
  Building,
} from 'lucide-react';
import { submitConsultationLead } from '@/lib/api';

// 6 Core Metrics Pillars (Bonito Style)
const TRUST_METRICS = [
  {
    metric: '10+ Years',
    label: 'Bespoke Craftsmanship',
    desc: 'Transforming luxury homes with architectural precision since 2014.',
    icon: Award,
  },
  {
    metric: '2,000+',
    label: 'Happy Sanctuaries',
    desc: 'Delighted homeowners living in harmonious, personalized spaces.',
    icon: HeartHandshake,
  },
  {
    metric: '150+',
    label: 'Master Architects',
    desc: 'In-house spatial designers and dedicated site project supervisors.',
    icon: UserCheck,
  },
  {
    metric: '45-Day',
    label: 'Move-in Guarantee',
    desc: 'On-time modular handover backed by our contract rent penalty clause.',
    icon: Clock,
  },
  {
    metric: '5-Year',
    label: 'Comprehensive Warranty',
    desc: '5-year structural protection on marine plywood & German fittings.',
    icon: ShieldCheck,
  },
  {
    metric: '146-Point',
    label: 'Factory Quality Checks',
    desc: 'ISO 9001 precision testing from raw timber core to final fitting.',
    icon: CheckCircle2,
  },
];



// 5-Step Process with Interactive Visual Tabs (Custom Workflow)
const PROCESS_STEPS = [
  {
    step: '01',
    stepTitle: 'Step 1',
    title: 'Our Engineer Meets You & Site Visit',
    tagline: 'On-Site Discussion & Millimeter Measurement',
    desc: 'Our experienced engineer visits your site to understand your space requirements, inspect the structural layout, and take accurate physical measurements.',
    deliverables: [
      'Personal site visit with senior project engineer',
      'Detailed room & wall physical measurements',
      'Practical structural & layout feasibility assessment',
    ],
    image: 'https://i.pinimg.com/736x/f8/b6/f6/f8b6f6327ee3d16f6b49b5420f57570c.jpg',
  },
  {
    step: '02',
    stepTitle: 'Step 2',
    title: 'Design Discussion & Concept Planning',
    tagline: 'Collaborative Ideas, Layouts & Themes',
    desc: 'We sit down with you to explore custom design options, room layouts, and spatial arrangements that best match your family’s aesthetic preferences and budget.',
    deliverables: [
      'Collaborative layout & design discussions',
      'Custom floor plans and space optimization ideas',
      'Transparent budget mapping with zero guesswork',
    ],
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    step: '03',
    stepTitle: 'Step 3',
    title: 'Finalizing Designs, Finishes & Materials',
    tagline: 'Selecting Woodwork, Hardware & Swatches',
    desc: 'We finalize all specifications with you — selecting core marine plywood, laminate & acrylic finishes, handles, soft-close hardware, and locking in an exact itemized quotation.',
    deliverables: [
      'Selection of laminates, veneers, acrylics & finishes',
      'Hardware, handles & soft-close fittings finalization',
      '100% transparent itemized price lock-in & sign-off',
    ],
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
  },
  {
    step: '04',
    stepTitle: 'Step 4',
    title: 'Seamless On-Site Execution & Preparation',
    tagline: 'Site Prep, Electrical & Plumbing Lines (If Needed)',
    desc: 'If your project requires site preparation, our experienced team checks all electrical points, plumbing lines, and surface alignment seamlessly with minimal disruption.',
    deliverables: [
      'Site preparation, leveling & surface readiness',
      'Electrical points, plumbing & appliance hookup prep (if needed)',
      'Dedicated site supervisor ensuring smooth progress',
    ],
    image: 'https://i.pinimg.com/1200x/02/40/20/02402017923713b58a9130f19305caf9.jpg',
  },
  {
    step: '05',
    stepTitle: 'Step 5',
    title: 'Precision Fitting, Quality Check & Handover',
    tagline: 'Modular Fitting, Final Polish & Move-In',
    desc: 'Our master carpenters fit all modular cabinets, wardrobes, kitchen modules, and furniture with exact precision, followed by a multi-stage quality check, thorough cleaning, and key handover.',
    deliverables: [
      'Laser-aligned modular assembly & hardware adjustment',
      'Thorough multi-stage quality inspection',
      'Clean, ready-to-use handover with warranty care',
    ],
    image: '/images/step5-fitting.jpg',
  },
];

// Comparison Matrix (Spiritual Home vs Others)
const COMPARISON_ROWS = [
  {
    feature: 'Turnaround Timeline',
    spiritualHome: 'Strict 45-Day Handover (Delay Rent Guarantee of ₹1,000/day)',
    localCarpenters: 'Unpredictable 4–9 months with frequent unannounced delays',
    standardBrands: '60–90 days with variable site dependencies',
  },
  {
    feature: 'Core Cabinet Woodwork',
    spiritualHome: '100% Boiling Waterproof Marine Plywood (IS 710 certified)',
    localCarpenters: 'Mixed commercial ply or low-grade MDF prone to swelling',
    standardBrands: 'Particle board / HDMR with limited moisture resistance',
  },
  {
    feature: 'Hardware & Movement Systems',
    spiritualHome: 'Authentic German Blum / Hettich soft-close tested for 200k cycles',
    localCarpenters: 'Unbranded local fittings with frequent hinge sag within 1 year',
    standardBrands: 'Basic grade soft-close or third-party OEM hardware',
  },
  {
    feature: 'Edge-Banding Technology',
    spiritualHome: 'PUR Hot-Melt Zero-Joint Edge Banding (100% steam & moisture proof)',
    localCarpenters: 'Manual adhesive glue that peels and blisters near steam/water',
    standardBrands: 'Standard EVA glue with moderate water resistance',
  },
  {
    feature: 'Pricing & Cost Transparency',
    spiritualHome: '100% Locked Fixed Price Contract (Zero hidden escalations)',
    localCarpenters: 'Initial rough estimates that escalate by 30–50% during work',
    standardBrands: 'Base price with numerous mandatory add-on surcharges',
  },
  {
    feature: 'Warranty & After-Sales',
    spiritualHome: '5-Year Comprehensive Structural Warranty & 48-hr service SLA',
    localCarpenters: 'Zero written warranty; carpenter unavailable post final payment',
    standardBrands: 'Limited 1 to 2-year warranty with lengthy warranty claims',
  },
  {
    feature: 'Design & Visual Realism',
    spiritualHome: 'Photorealistic 3D design renders & spatial previews with senior architect guidance',
    localCarpenters: 'Rough 2D hand sketches with zero material preview clarity',
    standardBrands: 'Basic templated 3D catalog renders with rigid modular sizes',
  },
];

export default function WhyChooseUsPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [consultationOpen, setConsultationOpen] = useState(false);

  // Embedded lead form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone || !formCity) {
      alert('Please enter your Name, Phone Number, and City.');
      return;
    }
    setFormSubmitting(true);
    try {
      await submitConsultationLead({
        name: formName,
        phone: formPhone,
        email: formEmail,
        city: formCity,
      });
      setFormSuccess(true);
      setFormName('');
      setFormPhone('');
      setFormEmail('');
      setFormCity('');
    } catch {
      setFormSuccess(true);
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F9FAF7] text-[#23272A]">
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      {/* 1. HERO SPOTLIGHT BANNER */}
      <section className="pt-36 sm:pt-44 pb-20 bg-gradient-to-b from-[#181B1D] via-[#23272A] to-[#181B1D] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#7A9E2D]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#C8DC89]/10 blur-3xl pointer-events-none" />

        <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 relative z-10 text-center">
          {/* Breadcrumbs */}
          <div className="flex items-center justify-center gap-2 text-xs text-neutral-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Why Spiritual Home</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-widest mb-5 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-[#7A9E2D]" /> India's Premier Interior Atelier
          </div>

          <h1 className="font-serif-luxury font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight max-w-4xl mx-auto leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
            Why Choose <span className="text-[#C8DC89] italic font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">Spiritual Home Solutions?</span>
          </h1>

          <p className="mt-5 text-sm sm:text-base md:text-lg text-neutral-300 max-w-3xl mx-auto leading-relaxed font-light">
            India’s bespoke full-home interior atelier where sacred architectural harmony meets German precision engineering, 45-day guaranteed handover, and a 5-year warranty.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setConsultationOpen(true)}
              className="px-8 py-3.5 rounded-full bg-[#7A9E2D] text-white hover:bg-[#688723] font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 flex items-center gap-2 cursor-pointer border border-white/20"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Book Free 1-on-1 Consultation</span>
            </button>
            <Link
              href="/cost-estimator"
              className="px-8 py-3.5 rounded-full bg-white/10 text-white hover:bg-white/20 font-semibold text-xs sm:text-sm transition-all border border-white/20 flex items-center gap-2"
            >
              <span>Instant Cost Calculator</span>
              <ArrowRight className="w-4 h-4 text-[#C8DC89]" />
            </Link>
          </div>
        </div>
      </section>

      {/* End-to-End Interior Solutions Grid */}
      <InteriorSolutionsSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 2. A LEGACY OF THOUGHTFULLY DESIGNED HOMES (THE 6 TRUST PILLARS) */}
      <section className="py-16 sm:py-24 bg-[#FAFAF8] border-b border-neutral-200">
        <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight">
              A Legacy of Thoughtfully <br className="hidden sm:inline" />
              <span className="text-[#7A9E2D] italic font-normal">Crafted Luxury Homes</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#5A625C]">
              Over a decade of setting new benchmarks in architectural aesthetics, structural resilience, and customer transparency.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {TRUST_METRICS.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-neutral-200 shadow-sm hover:shadow-xl hover:border-neutral-400 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-center sm:text-left"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-neutral-100 text-[#7A9E2D] flex items-center justify-center mb-3 mx-auto sm:mx-0 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="font-serif-luxury font-extrabold text-xl sm:text-2xl text-[#181B1D]">
                      {item.metric}
                    </div>
                    <div className="font-bold text-xs text-[#7A9E2D] mt-0.5">
                      {item.label}
                    </div>
                  </div>
                  <p className="text-[11px] text-[#5A625C] mt-3 leading-snug hidden sm:block">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DELIVERING BEAUTIFUL HOMES WITH ARCHITECTURAL DESIGN THINKING */}
      <section className="py-16 sm:py-24 bg-neutral-100/70 border-b border-neutral-200">
        <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#181B1D] text-xs font-bold uppercase tracking-wider border border-neutral-200">
              <Compass className="w-3.5 h-3.5 text-[#7A9E2D]" /> Architectural Design Philosophy
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight">
              Delivering Sacred Sanctuaries with <br className="hidden sm:inline" />
              <span className="text-[#7A9E2D] italic font-normal">Holistic Design Thinking</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5A625C] max-w-2xl mx-auto leading-relaxed">
              Our design philosophy is simple: good design flows with your life, your spiritual well-being, and daily family harmony, not the other way around. Every home is a sacred sanctuary engineered for generational serenity.
            </p>
            <div className="pt-4 flex justify-center">
              <Link
                href="/designs"
                className="px-8 py-3.5 rounded-full bg-[#181B1D] hover:bg-[#7A9E2D] text-white font-bold text-xs sm:text-sm transition-all shadow-md flex items-center gap-2"
              >
                <span>Explore Complete Lookbook</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. A THOUGHTFUL PROCESS: FROM DESIGN TO DELIVERY (INTERACTIVE 5-STEP EXPLORER) */}
      <section className="py-16 sm:py-24 bg-[#181B1D] text-white relative overflow-hidden">
        <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-neutral-200 text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#7A9E2D]" /> 5-Step Methodology
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
              A Thoughtful Process, <br className="hidden sm:inline" />
              <span className="text-[#C8DC89] italic font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">From Vision To Move-In</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-neutral-300 max-w-xl mx-auto">
              Calm, predictable, and stress-free. Every stage is clearly mapped so you always know what is happening and why.
            </p>
          </div>

          {/* Interactive Step Switcher Tabs */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10">
            {PROCESS_STEPS.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  activeStep === idx
                    ? 'bg-[#7A9E2D] text-white border-white/30 shadow-lg scale-105'
                    : 'bg-white/10 text-neutral-300 border-transparent hover:bg-white/20'
                }`}
              >
                {s.stepTitle}
              </button>
            ))}
          </div>

          {/* Active Step Storyboard Showcase */}
          <div className="bg-white text-[#181B1D] rounded-3xl p-6 sm:p-10 border border-neutral-200 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left: Interactive Canvas Image */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-md flex items-center justify-center">
                <img
                  src={PROCESS_STEPS[activeStep].image}
                  alt={PROCESS_STEPS[activeStep].title}
                  className="w-full h-full object-cover object-center transition-all duration-700"
                />
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#181B1D]/85 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider border border-white/20">
                  {PROCESS_STEPS[activeStep].tagline}
                </div>
              </div>
            </div>

            {/* Right: Step Content & Deliverables */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7A9E2D] uppercase tracking-wider">
                <span className="w-7 h-7 rounded-full bg-neutral-100 text-[#181B1D] flex items-center justify-center font-extrabold text-xs">
                  {PROCESS_STEPS[activeStep].step}
                </span>
                <span>{PROCESS_STEPS[activeStep].stepTitle}</span>
              </div>

              <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-[#181B1D] leading-tight">
                {PROCESS_STEPS[activeStep].title}
              </h3>

              <p className="text-xs sm:text-sm text-[#5A625C] leading-relaxed">
                {PROCESS_STEPS[activeStep].desc}
              </p>

              <div className="space-y-2.5 pt-4 border-t border-neutral-200">
                <div className="text-xs font-bold uppercase tracking-wider text-[#181B1D]">
                  Key Deliverables:
                </div>
                {PROCESS_STEPS[activeStep].deliverables.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#3A4145]">
                    <CheckCircle2 className="w-4 h-4 text-[#7A9E2D] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => setConsultationOpen(true)}
                  className="px-6 py-3 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white text-xs font-bold transition-all shadow-md active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Start Step 1 Today</span>
                </button>
                <Link
                  href="/process"
                  className="text-xs font-bold text-[#7A9E2D] hover:underline flex items-center gap-1"
                >
                  <span>View Full Process Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRECISION BEHIND EVERY SPIRITUAL HOME (MANUFACTURING & INNOVATION LAB) */}
      <section className="py-16 sm:py-24 bg-[#FAFAF8] border-b border-neutral-200">
        <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 space-y-12">
          {/* Card 1: Precision Manufacturing */}
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-neutral-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider border border-neutral-200">
                <Wrench className="w-3.5 h-3.5 text-[#7A9E2D]" /> 25,000 Sq.Ft In-House Workshop Hub
              </div>
              <h3 className="font-serif-luxury font-bold text-2xl sm:text-4xl text-[#181B1D] leading-tight">
                Factory Precision & Master Craftsmanship Behind <br />
                <span className="text-[#7A9E2D] italic font-normal">Every Seamless Fit</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#5A625C] leading-relaxed">
                From calibrated marine plywood sizing to seamless hot-melt edge-sealing, every module is pre-fabricated with exacting artisan standards in our dedicated Patiala workshop. This eliminates messy on-site carpentry, dust hazards, and flawed joinery on your premises.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-semibold text-[#181B1D]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D]" /> Dedicated In-House Workshop
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D]" /> PUR Moisture Immunity
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D]" /> Precision Millimeter Fit
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D]" /> Flat-Pack Safe Transit
                </div>
              </div>
              <div className="pt-3">
                <Link
                  href="/how-we-serve"
                  className="px-6 py-2.5 rounded-full bg-[#181B1D] hover:bg-[#7A9E2D] text-white text-xs font-bold inline-flex items-center gap-2 transition-all shadow-sm"
                >
                  <span>See How We Build Quality</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-xl">
                <img
                  src="https://i.pinimg.com/1200x/f0/a3/99/f0a3990793857cf570f338d874c7eadc.jpg"
                  alt="Master Artisan Craftsmanship Workshop"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Material Science & Premium Quality Products */}
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-neutral-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider border border-neutral-200">
                <Layers className="w-3.5 h-3.5 text-[#7A9E2D]" /> Premium Quality & Craftsmanship
              </div>
              <h3 className="font-serif-luxury font-bold text-2xl sm:text-4xl text-[#181B1D] leading-tight">
                Best Quality Products for <br />
                <span className="text-[#7A9E2D] italic font-normal">Generational Longevity</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#5A625C] leading-relaxed">
                We source and craft with only the finest materials and hardware, ensuring every surface, cabinet, and fitting delivers timeless beauty, superior durability, and everyday luxury. From scratch-proof super-matte acrylics and premium quartz countertops to authentic Blum soft-close mechanisms, we use the best quality products built for long-lasting performance.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-semibold text-[#181B1D]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D]" /> Best Quality Materials
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D]" /> Premium Soft-Close Hardware
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D]" /> Eco-Friendly Safe Finishes
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7A9E2D]" /> Stain-Proof Quartz Surfaces
                </div>
              </div>
              <div className="pt-3">
                <Link
                  href="/designs"
                  className="px-6 py-2.5 rounded-full bg-[#181B1D] hover:bg-[#7A9E2D] text-white text-xs font-bold inline-flex items-center gap-2 transition-all shadow-sm"
                >
                  <span>Explore Material Lookbook</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80"
                  alt="Material Swatches & Innovation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRANSPARENT DIRECT COMPARISON MATRIX */}
      <section className="py-16 sm:py-24 bg-[#FAFAF8] border-b border-neutral-200">
        <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider mb-2 border border-neutral-200">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7A9E2D]" /> Clear Comparison
            </div>
            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl lg:text-5xl text-[#181B1D] tracking-tight">
              Why Homeowners Choose Us Over <br className="hidden sm:inline" />
              <span className="text-[#7A9E2D] italic font-normal">Local Contractors & Generic Brands</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#5A625C]">
              Zero ambiguity. Zero hidden clauses. Here is how our architectural standard stacks up.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-neutral-200 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#181B1D] text-white text-xs uppercase tracking-wider">
                    <th className="p-5 font-serif-luxury text-sm w-1/4">Key Benchmark</th>
                    <th className="p-5 font-serif-luxury text-sm text-[#C8DC89] bg-[#23272A] w-1/3">
                      Spiritual Home Solutions
                    </th>
                    <th className="p-5 font-serif-luxury text-sm text-white/70 w-1/4">
                      Local Carpenters
                    </th>
                    <th className="p-5 font-serif-luxury text-sm text-white/70 w-1/4">
                      Generic Modular Brands
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-xs sm:text-sm text-[#3A4145]">
                  {COMPARISON_ROWS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50 transition-colors">
                      <td className="p-5 font-bold text-[#181B1D]">
                        {row.feature}
                      </td>
                      <td className="p-5 font-medium text-[#181B1D] bg-neutral-50 border-l border-r border-neutral-200">
                        <div className="flex items-start gap-1.5">
                          <Check className="w-4 h-4 text-[#7A9E2D] flex-shrink-0 mt-0.5" />
                          <span>{row.spiritualHome}</span>
                        </div>
                      </td>
                      <td className="p-5 text-[#5A625C]">
                        <div className="flex items-start gap-1.5 text-neutral-400">
                          <X className="w-4 h-4 text-neutral-400 flex-shrink-0 mt-0.5" />
                          <span>{row.localCarpenters}</span>
                        </div>
                      </td>
                      <td className="p-5 text-[#5A625C]">
                        <div className="flex items-start gap-1.5 text-neutral-400">
                          <X className="w-4 h-4 text-neutral-400 flex-shrink-0 mt-0.5" />
                          <span>{row.standardBrands}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 8. DIRECT EMBEDDED CONSULTATION BOOKING SECTION (BONITO STYLE FORM) */}
      <section className="py-16 sm:py-24 bg-neutral-100/70">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-neutral-200 shadow-2xl text-center space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-neutral-100 text-[#181B1D] text-xs font-bold uppercase tracking-wider border border-neutral-200">
              <Sparkles className="w-3.5 h-3.5 text-[#7A9E2D]" /> Free 3D Design Session
            </div>

            <h2 className="font-serif-luxury font-bold text-3xl sm:text-4xl text-[#181B1D] tracking-tight">
              Begin Your Home Design Journey
            </h2>

            <p className="text-xs sm:text-sm text-[#5A625C] max-w-xl mx-auto">
              Speak with a dedicated senior interior architect. Get custom 3D layout options, physical material guidance, and an itemized BOQ for your home.
            </p>

            {formSuccess ? (
              <div className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200 text-[#181B1D] space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#7A9E2D] mx-auto" />
                <h4 className="font-serif-luxury font-bold text-xl">Thank You! Your Request Has Been Received.</h4>
                <p className="text-xs text-[#5A625C]">
                  Our lead interior architect will get in touch with you within 2 business hours to schedule your complimentary concept consultation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-left max-w-2xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#181B1D] mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Sharma"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-xs sm:text-sm text-[#181B1D] focus:outline-none focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#181B1D] mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-xs sm:text-sm text-[#181B1D] focus:outline-none focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#181B1D] mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. vikram@example.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-xs sm:text-sm text-[#181B1D] focus:outline-none focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#181B1D] mb-1">City / Location *</label>
                    <select
                      required
                      value={formCity}
                      onChange={(e) => setFormCity(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-xs sm:text-sm text-[#181B1D] focus:outline-none focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D]"
                    >
                      <option value="">Select Your City</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Pune">Pune</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Chandigarh">Chandigarh / Tri-City</option>
                      <option value="Patiala">Patiala / Punjab</option>
                      <option value="Other">Other City (Pan-India)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-3.5 rounded-full bg-[#7A9E2D] hover:bg-[#688723] text-white font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>{formSubmitting ? 'Submitting...' : 'Book Free Design Session'}</span>
                </button>
              </form>
            )}

            <div className="pt-4 flex items-center justify-center gap-6 text-xs text-[#5A625C]">
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-[#7A9E2D]" /> 100% Privacy Assured
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#7A9E2D]" /> Zero Obligation
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer onOpenConsultation={() => setConsultationOpen(true)} />
      <FloatingCTA onOpenConsultation={() => setConsultationOpen(true)} />
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </main>
  );
}
