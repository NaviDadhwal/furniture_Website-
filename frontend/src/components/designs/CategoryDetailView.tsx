'use client';

import React from 'react';
import { CategoryData } from '@/lib/categoriesData';
import { LookbookView } from './LookbookView';

interface CategoryDetailViewProps {
  category: CategoryData;
}

export const CategoryDetailView: React.FC<CategoryDetailViewProps> = ({ category }) => {
  return <LookbookView initialSlug={category.slug} />;
};
