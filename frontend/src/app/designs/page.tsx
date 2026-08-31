import React from 'react';
import { Metadata } from 'next';
import { LookbookView } from '@/components/designs/LookbookView';

export const metadata: Metadata = {
  title: 'Interior Design Lookbook & Category Gallery | Spiritual Home Solutions',
  description:
    'Explore curated interior design ideas across Modular Kitchens, Living Rooms, Wardrobes, Master Bedrooms, and Pooja Rooms. Bespoke craftsmanship with transparent BOQ.',
};

export default function DesignsPage() {
  return <LookbookView initialSlug="modular-kitchen" />;
}
