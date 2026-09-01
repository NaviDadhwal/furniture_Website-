'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandIntroSection } from '@/components/home/BrandIntroSection';
import { MarqueeSection } from '@/components/home/MarqueeSection';
import { OfferingsSection } from '@/components/home/OfferingsSection';
import { InteriorSolutionsSection } from '@/components/home/InteriorSolutionsSection';
import { CalculatorSection } from '@/components/home/CalculatorSection';
import { HowWeServeSection } from '@/components/home/HowWeServeSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { PartnersSection } from '@/components/home/PartnersSection';
import { FAQSection } from '@/components/home/FAQSection';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { ProjectDetailModal } from '@/components/modals/ProjectDetailModal';
import { ProjectCaseStudy } from '@/types';

export default function HomePage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <main className="min-h-screen bg-[#F9FAF7] text-[#23272A]">
      {/* Floating Navbar */}
      <Navbar
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 1. Full Screen Cinematic Hero Banner with Video & Action CTAs */}
      <HeroSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 2. Spiritual Home Solutions Brand Story & Core Pillars Intro */}
      <BrandIntroSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 3. Core Product Offerings Showcase */}
      <OfferingsSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 4. Interactive Interior Cost Calculator */}
      <CalculatorSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 5. How We Serve You 6-Step Customer Journey (From Design to Move-In) */}
      <HowWeServeSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 6. Why Choose Us - Infinite Continuous Moving Cards */}
      <MarqueeSection />

      {/* 7. Editorial Quotes & Verified Customer Reviews */}
      <ReviewsSection />

      {/* 8. End-to-End Interior & Modular Woodwork Solutions */}
      <InteriorSolutionsSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 9. Trusted Brand & Material Partners Marquee */}
      <PartnersSection />

      {/* 10. FAQ Section */}
      <FAQSection
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Footer */}
      <Footer
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Floating Expandable Consultation Pill */}
      <FloatingCTA
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Interactive Modals */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookConsultation={() => {
          setSelectedProject(null);
          setConsultationOpen(true);
        }}
      />
    </main>
  );
}
