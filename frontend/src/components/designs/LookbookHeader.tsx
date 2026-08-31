'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { CategoryData } from '@/lib/categoriesData';

interface LookbookHeaderProps {
  category: CategoryData;
  totalResults: number;
}

export const LookbookHeader: React.FC<LookbookHeaderProps> = ({
  category,
  totalResults,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="w-full max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 lg:px-10 pt-6 pb-4">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-1.5 text-xs text-[#6E7A71] mb-3">
        <Link href="/" className="hover:text-[#23272A] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/designs" className="hover:text-[#23272A] transition-colors">
          Designs
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#23272A] font-medium">{category.title}</span>
      </nav>

      {/* Results Counter Tag */}
      <div className="text-xs sm:text-sm font-semibold text-[#5A625C] mb-2 tracking-wide">
        Showing <span className="text-[#181B1D] font-bold">{totalResults || 119}</span> Results for {category.title}
      </div>

      {/* Category Heading with Vertical Accent Bar */}
      <div className="flex items-center gap-3">
        <div className="w-1.5 sm:w-2 h-7 sm:h-9 bg-[#7A9E2D] rounded-full flex-shrink-0" />
        <h1 className="font-serif-luxury font-bold text-2xl sm:text-3xl md:text-4xl text-[#181B1D] tracking-tight">
          {category.title}
        </h1>
      </div>

      {/* Description with Expandable "Read More" */}
      <div className="mt-3 max-w-4xl text-xs sm:text-sm text-[#5A625C] leading-relaxed">
        <p className={isExpanded ? '' : 'line-clamp-2'}>
          {category.description}
        </p>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-1 text-xs font-bold text-[#7A9E2D] hover:underline inline-flex items-center gap-1 cursor-pointer transition-colors"
        >
          <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
          {isExpanded ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
};
