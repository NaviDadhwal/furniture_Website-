import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MAJOR_CATEGORIES } from '@/lib/categoriesData';
import { LookbookView } from '@/components/designs/LookbookView';

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  return MAJOR_CATEGORIES.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const category = MAJOR_CATEGORIES.find((c) => c.slug === resolvedParams.category);

  if (!category) {
    return {
      title: 'Design Lookbook | Spiritual Home Solutions',
    };
  }

  return {
    title: `${category.title} - Best Modern Design Ideas | Spiritual Home`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const category = MAJOR_CATEGORIES.find((c) => c.slug === resolvedParams.category);

  if (!category) {
    notFound();
  }

  return <LookbookView initialSlug={resolvedParams.category} />;
}
