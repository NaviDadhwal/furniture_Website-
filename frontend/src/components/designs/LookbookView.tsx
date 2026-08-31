'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingCTA } from '@/components/layout/FloatingCTA';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { MAJOR_CATEGORIES, CategoryData } from '@/lib/categoriesData';
import { CategoryNavSlider } from './CategoryNavSlider';
import { LookbookHeader } from './LookbookHeader';
import { TrendingCarousel } from './TrendingCarousel';
import { LookbookGrid } from './LookbookGrid';
import { DesignConsultationCTA } from './DesignConsultationCTA';

import { DesignShortlistDrawer } from './DesignShortlistDrawer';

interface LookbookViewProps {
  initialSlug?: string;
}

export const LookbookView: React.FC<LookbookViewProps> = ({
  initialSlug = 'modular-kitchen',
}) => {
  const router = useRouter();
  const [currentSlug, setCurrentSlug] = useState<string>(initialSlug);
  const [consultationOpen, setConsultationOpen] = useState(false);

  // Find active category
  const activeCategory: CategoryData = useMemo(() => {
    const found = MAJOR_CATEGORIES.find((c) => c.slug === currentSlug);
    return found || MAJOR_CATEGORIES[0];
  }, [currentSlug]);

  const handleCategoryChange = (newSlug: string) => {
    setCurrentSlug(newSlug);
    // Update URL shallowly for smooth shareability
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', `/designs/${newSlug}`);
    }
  };

  const totalResults = activeCategory.lookbookItems?.length || 0;

  return (
    <main className="min-h-screen bg-[#F9FAF7] text-[#23272A] flex flex-col justify-between">
      {/* 1. Global Navigation */}
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <div className="pt-28 md:pt-32">
        {/* 2. Sticky Category Navigation Slider Pill Bar */}
        <CategoryNavSlider
          activeSlug={activeCategory.slug}
          onSelectCategory={handleCategoryChange}
        />

        {/* 3. Category Header & Results Counter */}
        <LookbookHeader
          category={activeCategory}
          totalResults={totalResults || 119}
        />

        {/* 4. Top Trending Designs Carousel */}
        {activeCategory.trendingItems && activeCategory.trendingItems.length > 0 && (
          <TrendingCarousel
            categoryTitle={activeCategory.shortTitle || activeCategory.title}
            items={activeCategory.trendingItems}
            onOpenConsultation={() => setConsultationOpen(true)}
          />
        )}

        {/* 5. 3-Column Lookbook Grid with Inset Promo Cards & Filter Chips */}
        <LookbookGrid
          category={activeCategory}
          onOpenConsultation={() => setConsultationOpen(true)}
        />

        {/* 6. End of Designs Consultation CTA Banner */}
        <DesignConsultationCTA
          onOpenConsultation={() => setConsultationOpen(true)}
        />
      </div>

      {/* 7. Global Shortlist Floating Widget & Slide-Over Drawer */}
      <DesignShortlistDrawer
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* 8. Global Footer & Modals */}
      <Footer onOpenConsultation={() => setConsultationOpen(true)} />
      <FloatingCTA onOpenConsultation={() => setConsultationOpen(true)} />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </main>
  );
};
