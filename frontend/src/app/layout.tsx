import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Spiritual Home Solutions | Luxury Bespoke Interior Design in India',
  description:
    'Award-winning bespoke luxury interior designers in Bangalore, Mumbai, Pune, Delhi NCR & Hyderabad. 45-day move-in guarantee, 5-year warranty, 100% photorealistic 3D design simulation & transparent pricing.',
  keywords: [
    'luxury interior designers',
    'modular kitchens Bangalore',
    'interior designer Mumbai',
    'full home interiors Pune',
    'villa interior design',
    'bespoke furniture',
    'Spiritual Home Solutions',
    '3D interior design'
  ],
  authors: [{ name: 'Spiritual Home Solutions' }],
  openGraph: {
    title: 'Spiritual Home Solutions | Luxury Bespoke Interior Design',
    description: 'Transform your space into a timeless sanctuary. 45-day move-in guarantee & 5-year warranty.',
    url: 'https://spiritualhomesolutions.com',
    siteName: 'Spiritual Home Solutions',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Spiritual Home Solutions Luxury Interiors',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

import { AppProviders } from '@/components/providers/AppProviders';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-[#23272A] selection:text-white bg-[#FAFAF8]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
