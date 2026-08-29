export interface LookbookDesignItem {
  id: string;
  title: string;
  dimensions?: string;
  styleTag?: string;
  tags?: string[];
  priceEst?: string;
  image: string;
  isTrending?: boolean;
  likesCount?: number;
}

export interface CategorySubItem {
  id: string;
  name: string;
  tag: string;
  priceRange: string;
  description: string;
  heroImage: string;
  galleryImages: string[];
  features: string[];
  popularFinishes: string[];
  dimensions?: string;
  image?: string;
}

export interface CategoryFaqItem {
  q: string;
  a: string;
}

export interface CategoryData {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  heroImage: string;
  startingPrice: string;
  filterTags?: string[];
  previewImages?: { title: string; subTitle: string; image: string }[];
  trendingItems?: LookbookDesignItem[];
  lookbookItems?: LookbookDesignItem[];
  subCategories?: CategorySubItem[];
  faqs?: CategoryFaqItem[];
  seoGuide?: {
    overviewTitle: string;
    overviewText: string;
    tableHeaders: string[];
    tableRows: {
      material: string;
      pricePerSqft: string;
      durability: string;
      bestFor: string;
    }[];
  };
}

export interface CategoryNavItem {
  id: string;
  slug: string;
  name: string;
  iconName?: string;
}

export const CATEGORY_NAV_ITEMS: CategoryNavItem[] = [
  { id: 'cat-false-ceiling', slug: 'false-ceiling', name: 'False Ceilings' },
  { id: 'cat-modular-kitchen', slug: 'modular-kitchen', name: 'Modular Kitchens' },
  { id: 'cat-living-room', slug: 'living-room', name: 'Living Rooms' },
  { id: 'cat-wardrobe', slug: 'wardrobe', name: 'Wardrobes' },
  { id: 'cat-bedroom', slug: 'bedroom', name: 'Master Bedrooms' },
  { id: 'cat-bathroom', slug: 'bathroom', name: 'Bathrooms' },
  { id: 'cat-puja-room', slug: 'puja-room', name: 'Pooja Rooms' },
  { id: 'cat-balcony', slug: 'balcony', name: 'Balconies' },
  { id: 'cat-home-office', slug: 'home-office', name: 'Home Offices' }
];

export const MAJOR_CATEGORIES: CategoryData[] = [
  {
    slug: 'false-ceiling',
    title: 'Modern False Ceiling Designs',
    shortTitle: 'False Ceiling',
    tagline: 'Gypsum Board • Wooden Rafters • Architectural LED Cove Lighting',
    description: 'Transform your living space with bespoke false ceiling designs tailored for Indian homes. From minimal perimeter drop coves with recessed spotlights to grand wooden rafters and layered gypsum installations, our precision engineered ceilings add height, ambient luxury, and thermal insulation to every room.',
    heroImage: '/images/false-ceiling/fc-3.jpg',
    startingPrice: 'From ₹90 / sq.ft',
    filterTags: [
      'All Designs',
      'Minimalist',
      'Contemporary',
      'Luxury'
    ],
    previewImages: [
{
        title: 'Modern Warm Living Room False Ceiling',
        subTitle: 'Amber Backlit Coves & Spotlights',
        image: '/images/false-ceiling/fc-3.jpg'
      },
{
        title: 'Artisanal Natural Wood Rafter Ceiling',
        subTitle: 'Natural Wood & Ambient Profile Strips',
        image: '/images/false-ceiling/fc-12.jpg'
      },
{
        title: 'Luxury Fluted Paneling Ceiling',
        subTitle: 'Integrated Warm Edge LED Channels',
        image: '/images/false-ceiling/fc-17.jpg'
      },
{
        title: 'Sculptural Curved Spiral Ceiling',
        subTitle: 'Architectural Centerpiece Lighting',
        image: '/images/false-ceiling/fc-51.jpg'
      }
    ],
    trendingItems: [
{
        id: 'fc-trend-1',
        title: 'Sculptural Curved Spiral LED False Ceiling Centerpiece',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹195 / sq.ft',
        image: '/images/false-ceiling/fc-51.jpg',
        isTrending: true,
        likesCount: 620
      },
{
        id: 'fc-trend-2',
        title: 'Rustic Modern Penthouse Ceiling with Dark Walnut Exposed Beams',
        dimensions: 'Size: 18x22 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹210 / sq.ft',
        image: '/images/false-ceiling/fc-25.jpg',
        isTrending: true,
        likesCount: 560
      },
{
        id: 'fc-trend-3',
        title: 'Luxury Fluted Paneling Ceiling with Warm Edge LED Channels',
        dimensions: 'Size: 14x17 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹195 / sq.ft',
        image: '/images/false-ceiling/fc-17.jpg',
        isTrending: true,
        likesCount: 520
      },
{
        id: 'fc-trend-4',
        title: 'Modern Warm Living Room False Ceiling with Amber Backlit Coves',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹140 / sq.ft',
        image: '/images/false-ceiling/fc-3.jpg',
        isTrending: true,
        likesCount: 420
      },
{
        id: 'fc-trend-5',
        title: 'Trending Curved Multi-Layer Gypsum False Ceiling with Starlight Insets',
        dimensions: 'Size: 15x17 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹175 / sq.ft',
        image: '/images/false-ceiling/fc-46.jpg',
        isTrending: true,
        likesCount: 530
      }
    ],
    lookbookItems: [
{
        id: 'fc-pin-1',
        title: 'Modern Geometric Gypsum False Ceiling with Warm LED Glow',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹115 / sq.ft',
        image: '/images/false-ceiling/fc-1.jpg',
        likesCount: 284
      },
{
        id: 'fc-pin-2',
        title: 'Contemporary Perimeter Recessed Ceiling with Linear Light Slits',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹125 / sq.ft',
        image: '/images/false-ceiling/fc-2.jpg',
        likesCount: 318
      },
{
        id: 'fc-pin-3',
        title: 'Modern Warm Living Room False Ceiling with Amber Backlit Coves',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹140 / sq.ft',
        image: '/images/false-ceiling/fc-3.jpg',
        likesCount: 420
      },
{
        id: 'fc-pin-4',
        title: 'Architectural Geometric POP Drop Ceiling with Symmetrical Insets',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹110 / sq.ft',
        image: '/images/false-ceiling/fc-4.jpg',
        likesCount: 265
      },
{
        id: 'fc-pin-5',
        title: 'Minimalist Flush Tray Ceiling with Integrated Spotlights',
        dimensions: 'Size: 11x13 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹95 / sq.ft',
        image: '/images/false-ceiling/fc-5.jpg',
        likesCount: 198
      },
{
        id: 'fc-pin-6',
        title: 'High-End Floating Island False Ceiling with Multi-Zone Dimmers',
        dimensions: 'Size: 16x20 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹165 / sq.ft',
        image: '/images/false-ceiling/fc-6.jpg',
        likesCount: 372
      },
{
        id: 'fc-pin-7',
        title: 'Luxurious Dual-Tone Living Room Ceiling with Chandelier Cutout',
        dimensions: 'Size: 15x17 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹155 / sq.ft',
        image: '/images/false-ceiling/fc-7.jpg',
        likesCount: 450
      },
{
        id: 'fc-pin-8',
        title: 'Modern Linear Slit Ceiling Design with Concealed Magnetic Profile',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹130 / sq.ft',
        image: '/images/false-ceiling/fc-8.jpg',
        likesCount: 235
      },
{
        id: 'fc-pin-9',
        title: 'Designer POP False Ceiling with Dual-Tone Warm Perimeter Glow',
        dimensions: 'Size: 14x15 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹120 / sq.ft',
        image: '/images/false-ceiling/fc-9.jpg',
        likesCount: 310
      },
{
        id: 'fc-pin-10',
        title: 'Nordic Clean Gypsum Ceiling with Soft Curved Perimeter Coves',
        dimensions: 'Size: 11x14 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹105 / sq.ft',
        image: '/images/false-ceiling/fc-10.jpg',
        likesCount: 212
      },
{
        id: 'fc-pin-11',
        title: 'Modern Master Suite Drop Ceiling with Concealed AC Ducts & LED Profiles',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹145 / sq.ft',
        image: '/images/false-ceiling/fc-11.jpg',
        likesCount: 289
      },
{
        id: 'fc-pin-12',
        title: 'Artisanal Natural Wood Rafter & Backlit Acrylic Ceiling Panel',
        dimensions: 'Size: 12x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹185 / sq.ft',
        image: '/images/false-ceiling/fc-12.jpg',
        likesCount: 504
      },
{
        id: 'fc-pin-13',
        title: 'Curvilinear Wave Pattern Gypsum Ceiling for Living & Dining Zones',
        dimensions: 'Size: 15x19 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹170 / sq.ft',
        image: '/images/false-ceiling/fc-13.jpg',
        likesCount: 462
      },
{
        id: 'fc-pin-14',
        title: 'Contemporary Multi-Layered Bedroom Ceiling with Indirect Mood Strips',
        dimensions: 'Size: 13x14 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹135 / sq.ft',
        image: '/images/false-ceiling/fc-14.jpg',
        likesCount: 326
      },
{
        id: 'fc-pin-15',
        title: 'Sleek Monolithic Gypsum Drywall Ceiling with Anti-Glare Downlights',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹98 / sq.ft',
        image: '/images/false-ceiling/fc-15.jpg',
        likesCount: 184
      },
{
        id: 'fc-pin-16',
        title: 'Modern Gypsum Board False Ceiling for Living Room with Center Medallion',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹125 / sq.ft',
        image: '/images/false-ceiling/fc-16.jpg',
        likesCount: 395
      },
{
        id: 'fc-pin-17',
        title: 'Luxury Fluted Paneling Ceiling with Warm Edge LED Channels',
        dimensions: 'Size: 14x17 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹195 / sq.ft',
        image: '/images/false-ceiling/fc-17.jpg',
        likesCount: 520
      },
{
        id: 'fc-pin-18',
        title: 'Modern Minimal Floating Island Ceiling with Neutral Finish',
        dimensions: 'Size: 11x13 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹110 / sq.ft',
        image: '/images/false-ceiling/fc-18.jpg',
        likesCount: 215
      },
{
        id: 'fc-pin-19',
        title: 'Trending Teak Wood Slatted False Ceiling with Recessed Spotlights',
        dimensions: 'Size: 15x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹175 / sq.ft',
        image: '/images/false-ceiling/fc-19.jpg',
        likesCount: 480
      },
{
        id: 'fc-pin-20',
        title: 'Architectural Step-Down False Ceiling with Integrated Curtain Pelmet',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹115 / sq.ft',
        image: '/images/false-ceiling/fc-20.jpg',
        likesCount: 240
      },
{
        id: 'fc-pin-21',
        title: 'Contemporary Coffered Grid False Ceiling with Diffused Warm Panels',
        dimensions: 'Size: 16x19 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹160 / sq.ft',
        image: '/images/false-ceiling/fc-21.jpg',
        likesCount: 355
      },
{
        id: 'fc-pin-22',
        title: 'Warm Beige Living Hall False Ceiling with Symmetrical Drop Wings',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹120 / sq.ft',
        image: '/images/false-ceiling/fc-22.jpg',
        likesCount: 290
      },
{
        id: 'fc-pin-23',
        title: 'Modern Seamless PVC & Gypsum Hybrid Ceiling with Golden Inlay Trim',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹135 / sq.ft',
        image: '/images/false-ceiling/fc-23.jpg',
        likesCount: 310
      },
{
        id: 'fc-pin-24',
        title: 'Sleek Recessed Magnetic Track Light Ceiling for Open Concept Layouts',
        dimensions: 'Size: 15x20 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹140 / sq.ft',
        image: '/images/false-ceiling/fc-24.jpg',
        likesCount: 368
      },
{
        id: 'fc-pin-25',
        title: 'Rustic Modern Penthouse Ceiling with Dark Walnut Exposed Beams',
        dimensions: 'Size: 18x22 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹210 / sq.ft',
        image: '/images/false-ceiling/fc-25.jpg',
        likesCount: 560
      },
{
        id: 'fc-pin-26',
        title: 'Soft Ambient Floating Island Ceiling with Rounded Edge Coves',
        dimensions: 'Size: 12x13 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹125 / sq.ft',
        image: '/images/false-ceiling/fc-26.jpg',
        likesCount: 275
      },
{
        id: 'fc-pin-27',
        title: 'Exposed Wooden Beam Grid Ceiling with Integrated Hanging Pendants',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹190 / sq.ft',
        image: '/images/false-ceiling/fc-27.jpg',
        likesCount: 415
      },
{
        id: 'fc-pin-28',
        title: 'Architectural Ceiling Cloud Installation with Diffused Sky Glow',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹180 / sq.ft',
        image: '/images/false-ceiling/fc-28.jpg',
        likesCount: 388
      },
{
        id: 'fc-pin-29',
        title: 'Modern Radial Inset False Ceiling for Grand Entryway & Foyer',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹140 / sq.ft',
        image: '/images/false-ceiling/fc-29.jpg',
        likesCount: 230
      },
{
        id: 'fc-pin-30',
        title: 'Clean Minimalist Master Suite Ceiling with Hidden Ambient Glow',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹105 / sq.ft',
        image: '/images/false-ceiling/fc-30.jpg',
        likesCount: 260
      },
{
        id: 'fc-pin-31',
        title: 'TV Unit & Media Wall Integrated L-Shaped False Ceiling Transition',
        dimensions: 'Size: 12x16 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹130 / sq.ft',
        image: '/images/false-ceiling/fc-31.jpg',
        likesCount: 345
      },
{
        id: 'fc-pin-32',
        title: 'Modern False Ceiling Bedroom with Dual Tone Cove & Star Micro LEDs',
        dimensions: 'Size: 13x14 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹150 / sq.ft',
        image: '/images/false-ceiling/fc-32.jpg',
        likesCount: 410
      },
{
        id: 'fc-pin-33',
        title: 'Indirect Ambient Glow Dropped Ceiling Cove for Luxury Living Rooms',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹115 / sq.ft',
        image: '/images/false-ceiling/fc-33.jpg',
        likesCount: 475
      },
{
        id: 'fc-pin-34',
        title: 'Circular Drop Island Ceiling Design with Statement Chandelier Ring',
        dimensions: 'Size: 14x14 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹165 / sq.ft',
        image: '/images/false-ceiling/fc-34.jpg',
        likesCount: 490
      },
{
        id: 'fc-pin-35',
        title: 'Budget-Friendly Elegant Gypsum False Ceiling for Modern Apartments',
        dimensions: 'Size: 11x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹95 / sq.ft',
        image: '/images/false-ceiling/fc-35.jpg',
        likesCount: 220
      },
{
        id: 'fc-pin-36',
        title: 'Ultra-Sleek Linear Cove Lighting False Ceiling for Corridor & Dining',
        dimensions: 'Size: 9x18 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹120 / sq.ft',
        image: '/images/false-ceiling/fc-36.jpg',
        likesCount: 295
      },
{
        id: 'fc-pin-37',
        title: 'Bespoke Master Bedroom False Ceiling with Headboard Wall Extension',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹180 / sq.ft',
        image: '/images/false-ceiling/fc-37.jpg',
        likesCount: 512
      },
{
        id: 'fc-pin-38',
        title: 'Contemporary Living Room False Ceiling with Symmetrical Wing Insets',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹135 / sq.ft',
        image: '/images/false-ceiling/fc-38.jpg',
        likesCount: 370
      },
{
        id: 'fc-pin-39',
        title: 'Modern Minimalist Villa False Ceiling with Flushed Perimeter Slots',
        dimensions: 'Size: 15x20 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹125 / sq.ft',
        image: '/images/false-ceiling/fc-39.jpg',
        likesCount: 305
      },
{
        id: 'fc-pin-40',
        title: 'Nordic Birch Wood Paneled Accent Ceiling with Spot Directional Lights',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹170 / sq.ft',
        image: '/images/false-ceiling/fc-40.jpg',
        likesCount: 340
      },
{
        id: 'fc-pin-41',
        title: 'POP False Ceiling with Geometric Tray Profile for Drawing Room',
        dimensions: 'Size: 13x16 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹110 / sq.ft',
        image: '/images/false-ceiling/fc-41.jpg',
        likesCount: 280
      },
{
        id: 'fc-pin-42',
        title: 'Scandinavian Soft White False Ceiling with Inset Warm Glow Perimeter',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹105 / sq.ft',
        image: '/images/false-ceiling/fc-42.jpg',
        likesCount: 245
      },
{
        id: 'fc-pin-43',
        title: 'Grand Formal Living Room False Ceiling with Multi-Tier Step Drops',
        dimensions: 'Size: 18x22 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹165 / sq.ft',
        image: '/images/false-ceiling/fc-43.jpg',
        likesCount: 440
      },
{
        id: 'fc-pin-44',
        title: 'Precision POP False Ceiling with Linear Diffusers & Fan Mounting Slab',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹115 / sq.ft',
        image: '/images/false-ceiling/fc-44.jpg',
        likesCount: 260
      },
{
        id: 'fc-pin-45',
        title: 'Industrial Contemporary Living Ceiling with Charcoal Drop Accent',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹140 / sq.ft',
        image: '/images/false-ceiling/fc-45.jpg',
        likesCount: 315
      },
{
        id: 'fc-pin-46',
        title: 'Trending Curved Multi-Layer Gypsum False Ceiling with Starlight Insets',
        dimensions: 'Size: 15x17 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹175 / sq.ft',
        image: '/images/false-ceiling/fc-46.jpg',
        likesCount: 530
      },
{
        id: 'fc-pin-47',
        title: 'Modern Warm Beige Ceiling with Crystal Chandelier Accent Ring',
        dimensions: 'Size: 16x20 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹185 / sq.ft',
        image: '/images/false-ceiling/fc-47.jpg',
        likesCount: 495
      },
{
        id: 'fc-pin-48',
        title: 'Dual Perimeter Step Ceiling with Warm 3000K Indirect Backlight',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹110 / sq.ft',
        image: '/images/false-ceiling/fc-48.jpg',
        likesCount: 250
      },
{
        id: 'fc-pin-49',
        title: 'Low-Cost Modern POP False Ceiling with Crisp Corner Profiles',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹90 / sq.ft',
        image: '/images/false-ceiling/fc-49.jpg',
        likesCount: 195
      },
{
        id: 'fc-pin-50',
        title: 'Bespoke Master Bedroom False Ceiling with Soft Ambient Headboard Canopy',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹155 / sq.ft',
        image: '/images/false-ceiling/fc-50.jpg',
        likesCount: 380
      },
{
        id: 'fc-pin-51',
        title: 'Sculptural Curved Spiral LED False Ceiling Centerpiece',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹195 / sq.ft',
        image: '/images/false-ceiling/fc-51.jpg',
        likesCount: 620
      },
{
        id: 'fc-pin-52',
        title: 'High-End Architectural Ceiling with Vertical Louver Texture',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹200 / sq.ft',
        image: '/images/false-ceiling/fc-52.jpg',
        likesCount: 540
      },
{
        id: 'fc-pin-53',
        title: 'Contemporary Layered Tray Ceiling for Dining Room & Breakfast Island',
        dimensions: 'Size: 12x16 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹125 / sq.ft',
        image: '/images/false-ceiling/fc-53.jpg',
        likesCount: 290
      },
{
        id: 'fc-pin-54',
        title: 'Stunning Decorative Geometric Ceiling with Ambient Perimeter Inlay',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹145 / sq.ft',
        image: '/images/false-ceiling/fc-54.jpg',
        likesCount: 360
      },
{
        id: 'fc-pin-55',
        title: 'Arabic Royal Floral Inset Gypsum Ceiling with Warm Concealed Coves',
        dimensions: 'Size: 16x20 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹210 / sq.ft',
        image: '/images/false-ceiling/fc-55.jpg',
        likesCount: 510
      },
{
        id: 'fc-pin-56',
        title: 'Ultra-Modern Minimalist Living Room Drop Ceiling with Track Spots',
        dimensions: 'Size: 14x17 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹130 / sq.ft',
        image: '/images/false-ceiling/fc-56.jpg',
        likesCount: 330
      },
{
        id: 'fc-pin-57',
        title: 'Premium Heavy-Duty Buildwell Gypsum Ceiling with Symmetrical Trays',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹135 / sq.ft',
        image: '/images/false-ceiling/fc-57.jpg',
        likesCount: 375
      }
    ],
    seoGuide: {
      overviewTitle: "Everything You Need to Know About False Ceiling Designs",
      overviewText: "A well-designed false ceiling transforms the proportions of a room, optimizes acoustics, conceals wiring, provides thermal insulation, and allows for sophisticated layered lighting schemes. Whether you prefer clean gypsum boards with warm LED coves or artisanal wooden rafters, here is a detailed breakdown of costs and materials.",
      tableHeaders: ['Material Type', 'Price per Sq.Ft', 'Durability & Lifespan', 'Best Suited For'],
      tableRows: [
        {
          material: 'Gypsum Board (Saint-Gobain Gypboard)',
          pricePerSqft: '₹95 – ₹130 / sq.ft',
          durability: '15+ Years (Moisture & Sag Resistant)',
          bestFor: 'Living Rooms, Bedrooms & Clean Modern Coves'
        },
        {
          material: 'POP (Plaster of Paris) Custom Craft',
          pricePerSqft: '₹110 – ₹155 / sq.ft',
          durability: '12–15 Years (High Mouldability)',
          bestFor: 'Intricate Curves, Geometric Mouldings & Trays'
        },
        {
          material: 'Teak / Oak Wood Rafters & Slats',
          pricePerSqft: '₹220 – ₹450 / sq.ft',
          durability: '20+ Years (Termite-Treated Hardwood)',
          bestFor: 'Dining Areas, Foyer Accents & Luxury Lounges'
        },
        {
          material: 'PVC & WPC Water-Proof Panels',
          pricePerSqft: '₹120 – ₹180 / sq.ft',
          durability: '15+ Years (100% Water & Steam Proof)',
          bestFor: 'Bathrooms, Kitchens & Covered Balconies'
        },
        {
          material: 'Backlit CNC Acrylic / Polycarbonate Jali',
          pricePerSqft: '₹280 – ₹550 / sq.ft',
          durability: '10–12 Years (UV-Stable Diffuser)',
          bestFor: 'Pooja Rooms, Foyer Ceilings & Center Medallions'
        }
      ]
    },
    subCategories: [
      {
        id: 'fc-gypsum',
        name: 'Gypsum Board Ceilings',
        tag: 'Clean & Thermal Efficient',
        priceRange: '₹95 – ₹130 / sq.ft',
        description: 'Smooth monolithic finish with seamless tape-and-joint treatment, ideal for perimeter drops and LED profile lights.',
        heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        galleryImages: [
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80'
        ],
        features: ['Saint-Gobain Gypboard core', 'Zero-sag G.I. framing', 'Concealed LED cove channels'],
        popularFinishes: ['Velvet Matte White', 'Soft Cream', 'Warm Off-White']
      },
      {
        id: 'fc-wood',
        name: 'Wooden Rafter & Slat Ceilings',
        tag: 'Warm Architectural Luxury',
        priceRange: '₹220 – ₹450 / sq.ft',
        description: 'Natural veneer or solid hardwood rafters mounted on hidden channels for an organic, timeless statement.',
        heroImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        galleryImages: [
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=800&q=80'
        ],
        features: ['Kiln-dried hardwood core', 'PU Matte protective coat', 'Integrated magnetic track channels'],
        popularFinishes: ['Honey Teak', 'Smoked Walnut', 'Natural Light Oak']
      }
    ],
    faqs: [
      {
        q: 'How much height does a false ceiling reduce in a room?',
        a: 'A standard perimeter drop or cove false ceiling requires only 4 to 5 inches (10–12 cm) of vertical drop. If your ceiling height is 9.5 feet or more, the reduction is visually unnoticeable while dramatically enhancing ambient lighting.'
      },
      {
        q: 'Which material is better: POP or Gypsum Board?',
        a: 'Gypsum boards (such as Saint-Gobain) are factory-manufactured boards that offer uniform thickness, faster installation, and zero water mess on-site. POP is applied manually as a paste, which allows for intricate organic curves but takes longer to dry and finish.'
      },
      {
        q: 'How are ceiling fans and heavy chandeliers mounted with a false ceiling?',
        a: 'Fans and heavy chandeliers are never attached to the false ceiling sheet. We anchor heavy-duty threaded rods directly into the RCC ceiling slab above, ensuring 100% structural safety and vibration-free fan operation.'
      },
      {
        q: 'What is the estimated cost of false ceiling for a standard 3BHK flat in India?',
        a: 'For a standard 3BHK (approx. 1,400 to 1,600 sq.ft built-up area), a complete false ceiling package with cove channels, wiring, and high-lumen LED drivers typically ranges between ₹85,000 to ₹1,45,000 depending on the design complexity.'
      }
    ]
  },
  {
    slug: 'modular-kitchen',
    title: 'Modular Kitchen Designs',
    shortTitle: 'Modular Kitchen',
    tagline: 'German Blum Mechanisms • 100% Boiling Waterproof Marine Ply • Scratch-Resistant Quartz',
    description: 'Precision-engineered modular kitchen layouts crafted for Indian cooking. Featuring scratch-resistant quartz counters, electric lift cabinetry, LeMans corner carousels, and anti-fingerprint acrylic finishes.',
    heroImage: '/images/kitchen/kitchen-20.jpg',
    startingPrice: 'From ₹2.2 Lakhs',
    filterTags: [
      'All Designs',
      'Minimalist',
      'Contemporary',
      'Luxury'
    ],
    previewImages: [
{
        title: 'Grand Villa Island Suite',
        subTitle: 'Built-in Appliances & Fluted Wood',
        image: '/images/kitchen/kitchen-20.jpg'
      },
{
        title: 'Contemporary Luxury Island Kitchen',
        subTitle: 'Wine Chiller & Quartz Waterfall',
        image: '/images/kitchen/kitchen-12.jpg'
      },
{
        title: 'High-Gloss L-Shaped Suite',
        subTitle: 'LeMans Carousels & Soft Coves',
        image: '/images/kitchen/kitchen-38.jpg'
      },
{
        title: 'Sleek Monochromatic Parallel Galley',
        subTitle: 'Blum Aventos & Anti-Fingerprint',
        image: '/images/kitchen/kitchen-11.jpg'
      }
    ],
    trendingItems: [
{
        id: 'kitch-trend-1',
        title: 'Grand Villa Island Kitchen with Double Oven Tower & Fluted Wood Accents',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹6.2 Lakhs',
        image: '/images/kitchen/kitchen-20.jpg',
        isTrending: true,
        likesCount: 670
      },
{
        id: 'kitch-trend-2',
        title: 'Luxury Freestanding Marble Island Kitchen with Overhanging Breakfast Bar',
        dimensions: 'Size: 14x17 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹5.6 Lakhs',
        image: '/images/kitchen/kitchen-16.jpg',
        isTrending: true,
        likesCount: 640
      },
{
        id: 'kitch-trend-3',
        title: 'Grand Family Island Kitchen with Integrated Breakfast Niche & Display Shelves',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹5.4 Lakhs',
        image: '/images/kitchen/kitchen-34.jpg',
        isTrending: true,
        likesCount: 620
      },
{
        id: 'kitch-trend-4',
        title: 'Ultra-Modern Open Island Kitchen with Built-in Appliance Wall',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹5.2 Lakhs',
        image: '/images/kitchen/kitchen-5.jpg',
        isTrending: true,
        likesCount: 610
      },
{
        id: 'kitch-trend-5',
        title: 'Sleek Monolithic Marble Island Kitchen with Floating Linear Chandelier',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹5.0 Lakhs',
        image: '/images/kitchen/kitchen-36.jpg',
        isTrending: true,
        likesCount: 570
      }
    ],
    lookbookItems: [
{
        id: 'kitch-pin-1',
        title: 'Modern Straight-Line Modular Kitchen with Full Front Cabinets & Quartz Ledge',
        dimensions: 'Size: 10x8 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.15 Lakhs',
        image: '/images/kitchen/kitchen-1.jpg',
        likesCount: 380
      },
{
        id: 'kitch-pin-2',
        title: 'Contemporary Anthracite Grey L-Shaped Kitchen with Fluted Wood Loft',
        dimensions: 'Size: 11x12 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.4 Lakhs',
        image: '/images/kitchen/kitchen-2.jpg',
        likesCount: 420
      },
{
        id: 'kitch-pin-3',
        title: 'Warm Alabaster & Natural Walnut Island Gourmet Kitchen with Pendant Drop',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.8 Lakhs',
        image: '/images/kitchen/kitchen-3.jpg',
        likesCount: 560
      },
{
        id: 'kitch-pin-4',
        title: 'Minimalist Monochromatic White & Oak Parallel Kitchen with Breakfast Niche',
        dimensions: 'Size: 9x13 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.9 Lakhs',
        image: '/images/kitchen/kitchen-4.jpg',
        likesCount: 340
      },
{
        id: 'kitch-pin-5',
        title: 'Ultra-Modern Open Island Kitchen with Built-in Appliance Wall',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹5.2 Lakhs',
        image: '/images/kitchen/kitchen-5.jpg',
        likesCount: 610
      },
{
        id: 'kitch-pin-6',
        title: 'Compact High-Efficiency Apartment L-Shaped Modular Kitchen',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.45 Lakhs',
        image: '/images/kitchen/kitchen-6.jpg',
        likesCount: 310
      },
{
        id: 'kitch-pin-7',
        title: 'Sleek 8x6 Compact Modular Kitchen with High-Gloss Acrylic Finish',
        dimensions: 'Size: 8x6 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.95 Lakhs',
        image: '/images/kitchen/kitchen-7.jpg',
        likesCount: 290
      },
{
        id: 'kitch-pin-8',
        title: 'Sleek Modern Kitchen with Warm Wood Accents & Profile Handleless Shutters',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.1 Lakhs',
        image: '/images/kitchen/kitchen-8.jpg',
        likesCount: 440
      },
{
        id: 'kitch-pin-9',
        title: 'U-Shaped Chef-Inspired Kitchen with Statuario Quartz Waterfall Edge',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹4.2 Lakhs',
        image: '/images/kitchen/kitchen-9.jpg',
        likesCount: 490
      },
{
        id: 'kitch-pin-10',
        title: 'Nordic Scandinavian Kitchen with Sage Matte Cabinets & Terrazzo Backsplash',
        dimensions: 'Size: 10x11 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.8 Lakhs',
        image: '/images/kitchen/kitchen-10.jpg',
        likesCount: 375
      },
{
        id: 'kitch-pin-11',
        title: 'Bespoke Charcoal & Champagne Gold Modular Kitchen with Lift-Up Aventos Loft',
        dimensions: 'Size: 11x13 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹3.65 Lakhs',
        image: '/images/kitchen/kitchen-11.jpg',
        likesCount: 450
      },
{
        id: 'kitch-pin-12',
        title: 'Contemporary Luxury Kitchen with Integrated Wine Rack & Coffee Bar',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.9 Lakhs',
        image: '/images/kitchen/kitchen-12.jpg',
        likesCount: 530
      },
{
        id: 'kitch-pin-13',
        title: 'Architectural Galley Kitchen with Under-Cabinet LED Strip & Fluted Glass Doors',
        dimensions: 'Size: 8x14 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.2 Lakhs',
        image: '/images/kitchen/kitchen-13.jpg',
        likesCount: 395
      },
{
        id: 'kitch-pin-14',
        title: 'Modern Minimalist Pure White High-Gloss Kitchen with Sintered Counter',
        dimensions: 'Size: 9x12 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹2.95 Lakhs',
        image: '/images/kitchen/kitchen-14.jpg',
        likesCount: 360
      },
{
        id: 'kitch-pin-15',
        title: 'Warm Teak Wood & Matte Grey U-Shaped Kitchen with Pullout Spice Pantry',
        dimensions: 'Size: 11x13 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.85 Lakhs',
        image: '/images/kitchen/kitchen-15.jpg',
        likesCount: 470
      },
{
        id: 'kitch-pin-16',
        title: 'Luxury Freestanding Marble Island Kitchen with Overhanging Breakfast Bar',
        dimensions: 'Size: 14x17 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹5.6 Lakhs',
        image: '/images/kitchen/kitchen-16.jpg',
        likesCount: 640
      },
{
        id: 'kitch-pin-17',
        title: 'Space-Optimized Urban Straight Kitchen with Ceiling-Height Lofts',
        dimensions: 'Size: 8x9 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.2 Lakhs',
        image: '/images/kitchen/kitchen-17.jpg',
        likesCount: 310
      },
{
        id: 'kitch-pin-18',
        title: 'Boutique European Style Kitchen with Tinted Glass & Backlit Spice Shelves',
        dimensions: 'Size: 10x13 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.5 Lakhs',
        image: '/images/kitchen/kitchen-18.jpg',
        likesCount: 415
      },
{
        id: 'kitch-pin-19',
        title: 'Timeless Monochromatic Grey Kitchen with Seamless Quartz Undermount Sink',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹3.15 Lakhs',
        image: '/images/kitchen/kitchen-19.jpg',
        likesCount: 385
      },
{
        id: 'kitch-pin-20',
        title: 'Grand Villa Island Kitchen with Double Oven Tower & Fluted Wood Accents',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹6.2 Lakhs',
        image: '/images/kitchen/kitchen-20.jpg',
        likesCount: 670
      },
{
        id: 'kitch-pin-21',
        title: 'Streamlined Parallel Kitchen with Fingerprint-Proof Acrylic Shutters',
        dimensions: 'Size: 9x14 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.3 Lakhs',
        image: '/images/kitchen/kitchen-21.jpg',
        likesCount: 355
      },
{
        id: 'kitch-pin-22',
        title: 'Scandinavian Birch Wood L-Shaped Kitchen with Open Hanging Racks',
        dimensions: 'Size: 10x11 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.75 Lakhs',
        image: '/images/kitchen/kitchen-22.jpg',
        likesCount: 330
      },
{
        id: 'kitch-pin-23',
        title: 'Luxury Sintered Stone Waterfall Island Kitchen with Integrated Bar Stools',
        dimensions: 'Size: 13x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹5.1 Lakhs',
        image: '/images/kitchen/kitchen-23.jpg',
        likesCount: 580
      },
{
        id: 'kitch-pin-24',
        title: 'Warm Sand Dune U-Shaped Kitchen with Ambient Kickboard Lighting',
        dimensions: 'Size: 11x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.7 Lakhs',
        image: '/images/kitchen/kitchen-24.jpg',
        likesCount: 425
      },
{
        id: 'kitch-pin-25',
        title: 'Industrial Contemporary Kitchen with Matte Black Hardware & Concrete Top',
        dimensions: 'Size: 10x14 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹3.4 Lakhs',
        image: '/images/kitchen/kitchen-25.jpg',
        likesCount: 390
      },
{
        id: 'kitch-pin-26',
        title: 'Airy Pastel Mint & Warm Wood Modular Kitchen with Roller Shutter Garage',
        dimensions: 'Size: 9x11 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.85 Lakhs',
        image: '/images/kitchen/kitchen-26.jpg',
        likesCount: 345
      },
{
        id: 'kitch-pin-27',
        title: 'Executive Gourmet Kitchen with Dual-Sided Glass Cabinets & Brass Inlays',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.75 Lakhs',
        image: '/images/kitchen/kitchen-27.jpg',
        likesCount: 520
      },
{
        id: 'kitch-pin-28',
        title: 'Ergonomic Straight Kitchen with Deep Tandembox Soft-Close Drawers',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.35 Lakhs',
        image: '/images/kitchen/kitchen-28.jpg',
        likesCount: 300
      },
{
        id: 'kitch-pin-29',
        title: 'Modern Dark Walnut & Quartz Kitchen with Built-in Hob & Hidden Chimney',
        dimensions: 'Size: 11x13 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.6 Lakhs',
        image: '/images/kitchen/kitchen-29.jpg',
        likesCount: 460
      },
{
        id: 'kitch-pin-30',
        title: 'Luxury Peninsula Kitchen with Fluted Wood Breakfast Counter Ledge',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹4.3 Lakhs',
        image: '/images/kitchen/kitchen-30.jpg',
        likesCount: 510
      },
{
        id: 'kitch-pin-31',
        title: 'Compact Minimalist Single-Wall Kitchen with Vertical Storage Pantry',
        dimensions: 'Size: 7x9 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.85 Lakhs',
        image: '/images/kitchen/kitchen-31.jpg',
        likesCount: 280
      },
{
        id: 'kitch-pin-32',
        title: 'Modern High-End Parallel Kitchen with Full Sintered Stone Backsplash',
        dimensions: 'Size: 9x13 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹3.45 Lakhs',
        image: '/images/kitchen/kitchen-32.jpg',
        likesCount: 395
      },
{
        id: 'kitch-pin-33',
        title: 'Organic Modern Kitchen with Natural Oak Slats & Brushed Brass Pulls',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.25 Lakhs',
        image: '/images/kitchen/kitchen-33.jpg',
        likesCount: 410
      },
{
        id: 'kitch-pin-34',
        title: 'Grand Family Island Kitchen with Integrated Breakfast Niche & Display Shelves',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹5.4 Lakhs',
        image: '/images/kitchen/kitchen-34.jpg',
        likesCount: 620
      },
{
        id: 'kitch-pin-35',
        title: 'Matte Forest Green & Brass Accents Kitchen with Fluted Glass Shutters',
        dimensions: 'Size: 11x12 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.95 Lakhs',
        image: '/images/kitchen/kitchen-35.jpg',
        likesCount: 480
      },
{
        id: 'kitch-pin-36',
        title: 'Sleek Monolithic Marble Island Kitchen with Floating Linear Chandelier',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹5.0 Lakhs',
        image: '/images/kitchen/kitchen-36.jpg',
        likesCount: 570
      },
{
        id: 'kitch-pin-37',
        title: 'Urban Apartment Parallel Modular Kitchen with Dedicated Wet-Dry Zones',
        dimensions: 'Size: 8x12 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.85 Lakhs',
        image: '/images/kitchen/kitchen-37.jpg',
        likesCount: 340
      },
{
        id: 'kitch-pin-38',
        title: 'High-Gloss Acrylic L-Shaped Kitchen with LeMans Corner Pullouts & Soft Lighting',
        dimensions: 'Size: 10x13 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.35 Lakhs',
        image: '/images/kitchen/kitchen-38.jpg',
        likesCount: 430
      }
    ],
    subCategories: [
      {
        id: 'l-shaped',
        name: 'L-Shaped Modular Kitchen',
        tag: 'Most Popular for Apartments',
        priceRange: '₹2.4L – ₹4.5L',
        description: 'Maximizes corner efficiency with dedicated cooking and prep zones. Perfect for open-concept apartments and medium sized homes.',
        heroImage: '/images/kitchen/kitchen-38.jpg',
        galleryImages: [
          '/images/kitchen/kitchen-38.jpg',
          '/images/kitchen/kitchen-2.jpg',
          '/images/kitchen/kitchen-8.jpg',
          '/images/kitchen/kitchen-10.jpg',
        ],
        features: ['LeMans Corner Carousel Storage', 'Under-cabinet LED Task Lighting', 'Integrated Chimney & Hob Ducting'],
        dimensions: 'Suitable for 8x10 ft to 12x14 ft spaces',
        popularFinishes: ['High-Gloss Acrylic', 'PU Matte Lacquer', 'Anti-Scratch Laminate'],
      },
      {
        id: 'u-shaped',
        name: 'U-Shaped Gourmet Kitchen',
        tag: 'Maximum Countertop & Storage',
        priceRange: '₹3.8L – ₹7.2L',
        description: 'Encloses three walls with extensive storage, pantry tall-units, and unbroken granite or quartz prep countertops.',
        heroImage: '/images/kitchen/kitchen-9.jpg',
        galleryImages: [
          '/images/kitchen/kitchen-9.jpg',
          '/images/kitchen/kitchen-15.jpg',
          '/images/kitchen/kitchen-24.jpg',
          '/images/kitchen/kitchen-35.jpg',
        ],
        features: ['Full-Height Pantry Pullout (150kg)', 'Dual Corner Carousel Units', 'Built-in Microwave & Oven Tower'],
        dimensions: 'Ideal for 10x12 ft or larger kitchens',
        popularFinishes: ['Smoked Oak Veneer', 'Super-Matte Ceramic', 'German Acrylic'],
      },
      {
        id: 'island',
        name: 'Island Luxury Kitchen',
        tag: 'Grandeur & Social Entertaining',
        priceRange: '₹4.5L – ₹9.5L',
        description: 'Features a central freestanding island that serves as breakfast counter, prep station, and wine chiller alcove.',
        heroImage: '/images/kitchen/kitchen-20.jpg',
        galleryImages: [
          '/images/kitchen/kitchen-20.jpg',
          '/images/kitchen/kitchen-16.jpg',
          '/images/kitchen/kitchen-34.jpg',
          '/images/kitchen/kitchen-5.jpg',
        ],
        features: ['Calacatta Sintered Stone Waterfall Edge', 'Pop-Up Electrical & USB Dock', 'Concealed Bar Stool Seating'],
        dimensions: 'Requires minimum 12x15 ft room area',
        popularFinishes: ['Italian Fluted Veneer', 'Matte Charcoal & Champagne Gold', 'Statuario Quartz'],
      },
      {
        id: 'parallel',
        name: 'Parallel / Galley Kitchen',
        tag: 'Chef-Grade Efficiency',
        priceRange: '₹2.8L – ₹5.0L',
        description: 'Two parallel counters providing the shortest ergonomic triangle between cooking, sink, and refrigerator.',
        heroImage: '/images/kitchen/kitchen-11.jpg',
        galleryImages: [
          '/images/kitchen/kitchen-11.jpg',
          '/images/kitchen/kitchen-13.jpg',
          '/images/kitchen/kitchen-18.jpg',
          '/images/kitchen/kitchen-21.jpg',
        ],
        features: ['Dedicated Wet & Dry Counter Split', 'Tandembox Soft-Close Deep Drawers', 'Roll-Up Tambour Appliance Garage'],
        dimensions: 'Optimized for long narrow spaces (min 7 ft width)',
        popularFinishes: ['Sage Green Matte PU', 'Textured Walnut Laminate', 'Backlit Profile Glass'],
      },
      {
        id: 'straight',
        name: 'Straight Single-Wall Kitchen',
        tag: 'Urban Compact & Studio',
        priceRange: '₹1.8L – ₹3.2L',
        description: 'Linear space-saving layout placing all storage, cooktop, and sink along a single accent wall.',
        heroImage: '/images/kitchen/kitchen-1.jpg',
        galleryImages: [
          '/images/kitchen/kitchen-1.jpg',
          '/images/kitchen/kitchen-7.jpg',
          '/images/kitchen/kitchen-17.jpg',
          '/images/kitchen/kitchen-28.jpg',
        ],
        features: ['Full Loft Storage to Ceiling', 'Magnetic Splashback Spice Racks', 'Integrated Dishwasher Provision'],
        dimensions: 'Perfect for compact 8 to 12 ft linear walls',
        popularFinishes: ['Warm Alabaster Gloss', 'Nordic Pine', 'Monochrome Charcoal'],
      },
    ],
    seoGuide: {
      overviewTitle: "Complete Guide to Modular Kitchen Layouts, Materials & Costs",
      overviewText: "Designing an efficient modular kitchen requires balancing the ergonomic work triangle (sink, hob, refrigerator) with heavy-duty moisture resistance. Learn how Spiritual Home Solutions constructs boiling waterproof, lifetime-durable kitchens for Indian culinary needs.",
      tableHeaders: ['Kitchen Material / Component', 'Estimated Price Range', 'Material Grade', 'Key Performance Feature'],
      tableRows: [
        {
          material: 'Base & Wall Carcass Cabinets',
          pricePerSqft: '₹1,200 – ₹2,400 / sq.ft',
          durability: 'IS:710 Marine Grade BWP Plywood',
          bestFor: '100% Boiling Waterproof Core with PUR Edge-Banding'
        },
        {
          material: 'Countertop Surface (Quartz / Sintered)',
          pricePerSqft: '₹400 – ₹1,200 / sq.ft',
          durability: '93% Natural Quartz / Non-Porous Sintered Slab',
          bestFor: 'Turmeric, Oil & Acid Stain Resistance with Zero Porosity'
        },
        {
          material: 'German Blum / Hettich Soft-Close Hardware',
          pricePerSqft: '₹18,000 – ₹45,000 / kitchen',
          durability: '200,000 Cycle Tested Mechanisms',
          bestFor: 'Effortless Soft-Close Tandem Drawers & Lift Systems'
        },
        {
          material: 'LeMans / Magic Corner Carousel Unit',
          pricePerSqft: '₹22,000 – ₹42,000 / unit',
          durability: 'Chrome-Plated Solid Steel Trays (25kg/tray)',
          bestFor: 'Zero Dead Corner Space in L-Shaped & U-Shaped Kitchens'
        }
      ]
    },
    faqs: [
      {
        q: 'What wood material is used in your modular kitchens to prevent water damage?',
        a: 'We exclusively use 100% Boiling Waterproof (BWP) IS:710 certified Marine Grade Plywood with PUR hot-melt edge-banding for absolute moisture and steam immunity around sinks and dishwashers.',
      },
      {
        q: 'Are German hardware and soft-close hinges included in the quote?',
        a: 'Yes, all kitchen drawers and lift cabinets are fitted with authentic Blum or Hettich soft-close mechanisms tested for 200,000 cycles with a 10-year replacement warranty.',
      },
      {
        q: 'How do you prevent turmeric and cooking oil stains on the countertop?',
        a: 'We recommend non-porous engineered Quartz or Sintered Stone countertops, which have zero microscopic pores, making them completely impervious to turmeric, lemon juice, wine, and hot oil stains.',
      }
    ],
  },
  {
    slug: 'living-room',
    title: 'Living Room Designs',
    shortTitle: 'Living Room',
    tagline: 'Acoustic TV Theatres • Italian Marble Feature Walls • Bespoke Ambient Lighting',
    description: 'Transform your primary entertaining sanctuary with floor-to-ceiling bookmatched marble consoles, acoustic fluted slats, floating media credenzas, and integrated smart LED scenes.',
    heroImage: '/images/living-room/lr-17.jpg',
    startingPrice: 'From ₹1.4 Lakhs',
    filterTags: [
      'All Designs',
      'Minimalist',
      'Contemporary',
      'Luxury'
    ],
    previewImages: [
{
        title: 'Grand Villa Open Living Suite',
        subTitle: 'Marble Feature Wall & Floor-to-Ceiling Windows',
        image: '/images/living-room/lr-17.jpg'
      },
{
        title: 'Modern Minimalist Floating TV Console',
        subTitle: 'Acoustic Fluted Louvers & Hidden Cable Ducts',
        image: '/images/living-room/lr-1.jpg'
      },
{
        title: 'Warm Japandi Organic Lounge',
        subTitle: 'Cream Bouclé & Travertine Slabs',
        image: '/images/living-room/lr-2.jpg'
      },
{
        title: 'Architectural Dual-Tone Living & Dining',
        subTitle: 'Fluted Divider & Recessed Track Lighting',
        image: '/images/living-room/lr-10.jpg'
      }
    ],
    trendingItems: [
{
        id: 'lr-trend-1',
        title: 'Grand Villa Open Living & Lounge Room with Floor-to-Ceiling Glass Doors',
        dimensions: 'Size: 20x26 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹6.5 Lakhs',
        image: '/images/living-room/lr-17.jpg',
        isTrending: true,
        likesCount: 710
      },
{
        id: 'lr-trend-2',
        title: 'Sun-Drenched High-Ceiling Living Hall with Magnetic 48V Track Light System',
        dimensions: 'Size: 18x24 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹5.1 Lakhs',
        image: '/images/living-room/lr-12.jpg',
        isTrending: true,
        likesCount: 650
      },
{
        id: 'lr-trend-3',
        title: 'Modern Classic Living Room Suite with French Boiserie & Grand Chandelier',
        dimensions: 'Size: 18x22 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹4.5 Lakhs',
        image: '/images/living-room/lr-5.jpg',
        isTrending: true,
        likesCount: 620
      },
{
        id: 'lr-trend-4',
        title: 'Luxury Hotel-Inspired Living Suite with Full Acoustic Wall Paneling',
        dimensions: 'Size: 17x22 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.8 Lakhs',
        image: '/images/living-room/lr-26.jpg',
        isTrending: true,
        likesCount: 600
      },
{
        id: 'lr-trend-5',
        title: 'Contemporary Luxury Media Room Suite with Bookmatched Statuario Marble',
        dimensions: 'Size: 16x20 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.6 Lakhs',
        image: '/images/living-room/lr-15.jpg',
        isTrending: true,
        likesCount: 580
      }
    ],
    lookbookItems: [
{
        id: 'lr-pin-1',
        title: 'Modern Minimalist Living Room with Floating Console & Fluted Acoustic Wall',
        dimensions: 'Size: 14x18 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.8 Lakhs',
        image: '/images/living-room/lr-1.jpg',
        likesCount: 480
      },
{
        id: 'lr-pin-2',
        title: 'Curved Cream Bouclé Sofa Lounge with Calacatta Marble Coffee Table',
        dimensions: 'Size: 16x20 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹3.9 Lakhs',
        image: '/images/living-room/lr-2.jpg',
        likesCount: 560
      },
{
        id: 'lr-pin-3',
        title: 'Contemporary Luxury Media Suite with Sintered Stone Backing & Ambient Halo',
        dimensions: 'Size: 15x19 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹3.4 Lakhs',
        image: '/images/living-room/lr-3.jpg',
        likesCount: 510
      },
{
        id: 'lr-pin-4',
        title: 'Beige Pantone Style Living Room with Natural Teak Paneling & Warm Sconces',
        dimensions: 'Size: 13x17 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.65 Lakhs',
        image: '/images/living-room/lr-4.jpg',
        likesCount: 430
      },
{
        id: 'lr-pin-5',
        title: 'Modern Classic Living Room Suite with French Boiserie & Grand Chandelier',
        dimensions: 'Size: 18x22 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹4.5 Lakhs',
        image: '/images/living-room/lr-5.jpg',
        likesCount: 620
      },
{
        id: 'lr-pin-6',
        title: 'Bespoke Textured Plaster Living Sanctuary with Floor-to-Ceiling Sheers',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.95 Lakhs',
        image: '/images/living-room/lr-6.jpg',
        likesCount: 390
      },
{
        id: 'lr-pin-7',
        title: 'Serene White Scandinavian Living Room with Built-in Library Wall & Recessed TV',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.2 Lakhs',
        image: '/images/living-room/lr-7.jpg',
        likesCount: 465
      },
{
        id: 'lr-pin-8',
        title: 'Compact High-Utility Apartment Living Room with Multi-Functional Storage Wall',
        dimensions: 'Size: 11x14 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.95 Lakhs',
        image: '/images/living-room/lr-8.jpg',
        likesCount: 340
      },
{
        id: 'lr-pin-9',
        title: 'Warm Walnut & Italian Travertine Media Feature Wall with Ambient Under-Glow',
        dimensions: 'Size: 14x17 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.6 Lakhs',
        image: '/images/living-room/lr-9.jpg',
        likesCount: 520
      },
{
        id: 'lr-pin-10',
        title: 'Architectural Dual-Tone Living & Dining Room with Fluted Glass Partition',
        dimensions: 'Size: 16x22 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.2 Lakhs',
        image: '/images/living-room/lr-10.jpg',
        likesCount: 590
      },
{
        id: 'lr-pin-11',
        title: 'Minimalist Monolithic Black Granite & Slatted Oak Entertainment Hub',
        dimensions: 'Size: 13x16 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.85 Lakhs',
        image: '/images/living-room/lr-11.jpg',
        likesCount: 410
      },
{
        id: 'lr-pin-12',
        title: 'Sun-Drenched High-Ceiling Living Hall with Magnetic 48V Track Light System',
        dimensions: 'Size: 18x24 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹5.1 Lakhs',
        image: '/images/living-room/lr-12.jpg',
        likesCount: 650
      },
{
        id: 'lr-pin-13',
        title: 'Luxury Velvet Sectional Lounge with Brushed Brass Accent Inlays',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.75 Lakhs',
        image: '/images/living-room/lr-13.jpg',
        likesCount: 495
      },
{
        id: 'lr-pin-14',
        title: 'Organic Modern Living Room with Rounded Plaster Niches & Floating Benches',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.4 Lakhs',
        image: '/images/living-room/lr-14.jpg',
        likesCount: 370
      },
{
        id: 'lr-pin-15',
        title: 'Contemporary Luxury Media Room Suite with Bookmatched Statuario Marble',
        dimensions: 'Size: 16x20 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.6 Lakhs',
        image: '/images/living-room/lr-15.jpg',
        likesCount: 580
      },
{
        id: 'lr-pin-16',
        title: 'Nordic Inspired Living Hall with Natural Euro Ash Rafters & Linen Upholstery',
        dimensions: 'Size: 14x19 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.1 Lakhs',
        image: '/images/living-room/lr-16.jpg',
        likesCount: 440
      },
{
        id: 'lr-pin-17',
        title: 'Grand Villa Open Living & Lounge Room with Floor-to-Ceiling Glass Doors',
        dimensions: 'Size: 20x26 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹6.5 Lakhs',
        image: '/images/living-room/lr-17.jpg',
        likesCount: 710
      },
{
        id: 'lr-pin-18',
        title: 'Earthy Modern Living Room with Natural Limestone Texture & Matte Sconces',
        dimensions: 'Size: 13x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹2.75 Lakhs',
        image: '/images/living-room/lr-18.jpg',
        likesCount: 385
      },
{
        id: 'lr-pin-19',
        title: 'Urban Chic Media Lounge with Smoked Glass Display Shelves & Linear Fireplace',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹3.8 Lakhs',
        image: '/images/living-room/lr-19.jpg',
        likesCount: 530
      },
{
        id: 'lr-pin-20',
        title: 'Sophisticated Charcoal & Champagne Gold Living Suite with Plush Carpet Area',
        dimensions: 'Size: 16x19 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.1 Lakhs',
        image: '/images/living-room/lr-20.jpg',
        likesCount: 475
      },
{
        id: 'lr-pin-21',
        title: 'Minimalist Japandi Living Room with Low-Slung Wood Platform & Tatami Accents',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.3 Lakhs',
        image: '/images/living-room/lr-21.jpg',
        likesCount: 350
      },
{
        id: 'lr-pin-22',
        title: 'Warm Ambient Living Room with Concealed LED Cove Perimeter & Fluted Pillars',
        dimensions: 'Size: 14x17 feet',
        styleTag: 'Luxury',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹3.05 Lakhs',
        image: '/images/living-room/lr-22.jpg',
        likesCount: 415
      },
{
        id: 'lr-pin-23',
        title: 'Artisanal Curved Architecture Living Room with Integrated Display Niches',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹3.55 Lakhs',
        image: '/images/living-room/lr-23.jpg',
        likesCount: 460
      },
{
        id: 'lr-pin-24',
        title: 'Modern High-Rise Living Hall with Panoramic Window Seating Ledge',
        dimensions: 'Size: 16x21 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹4.4 Lakhs',
        image: '/images/living-room/lr-24.jpg',
        likesCount: 540
      },
{
        id: 'lr-pin-25',
        title: 'Streamlined Scandinavian Living Lounge with Birch Storage Pedestals',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.1 Lakhs',
        image: '/images/living-room/lr-25.jpg',
        likesCount: 320
      },
{
        id: 'lr-pin-26',
        title: 'Luxury Hotel-Inspired Living Suite with Full Acoustic Wall Paneling',
        dimensions: 'Size: 17x22 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.8 Lakhs',
        image: '/images/living-room/lr-26.jpg',
        likesCount: 600
      },
{
        id: 'lr-pin-27',
        title: 'Bespoke Fluted Oak & Black Marble TV Unit with Zero Visible Wires',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.15 Lakhs',
        image: '/images/living-room/lr-27.jpg',
        likesCount: 450
      },
{
        id: 'lr-pin-28',
        title: 'Warm Sandstone Texture Media Room with Recessed Soundbar Niche',
        dimensions: 'Size: 13x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹2.9 Lakhs',
        image: '/images/living-room/lr-28.jpg',
        likesCount: 395
      },
{
        id: 'lr-pin-29',
        title: 'Modern Industrial Living Loft with Exposed Slat Rafters & Leather Seating',
        dimensions: 'Size: 15x19 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.7 Lakhs',
        image: '/images/living-room/lr-29.jpg',
        likesCount: 480
      },
{
        id: 'lr-pin-30',
        title: 'Clean Minimalist White Living Hall with Floor-Length Sheer Drapes & Art Wall',
        dimensions: 'Size: 14x18 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.7 Lakhs',
        image: '/images/living-room/lr-30.jpg',
        likesCount: 360
      },
{
        id: 'lr-pin-31',
        title: 'Boutique Apartment Living Room with Curved Fluted Wood Partition & Bar Unit',
        dimensions: 'Size: 13x17 feet',
        styleTag: 'Luxury',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹3.3 Lakhs',
        image: '/images/living-room/lr-31.jpg',
        likesCount: 425
      },
{
        id: 'lr-pin-32',
        title: 'Zen Sanctuary Living Room with Floating TV Ledge & Indoor Japanese Rock Bed',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹3.65 Lakhs',
        image: '/images/living-room/lr-32.jpg',
        likesCount: 510
      }
    ],
    subCategories: [
      {
        id: 'tv-consoles',
        name: 'Acoustic TV Feature Consoles',
        tag: 'Architectural Media Center',
        priceRange: '₹1.2L – ₹3.5L',
        description: 'Floor-to-ceiling feature consoles with hidden trunking raceways, sound-absorbing louvered panels, and floating storage drawers.',
        heroImage: '/images/living-room/lr-1.jpg',
        galleryImages: [
          '/images/living-room/lr-1.jpg',
          '/images/living-room/lr-3.jpg',
          '/images/living-room/lr-9.jpg',
          '/images/living-room/lr-15.jpg',
        ],
        features: ['Bookmatched Italian Marble Backing', 'Zero Visible Cables & Raceways', 'Push-to-Open Floating Drawers'],
        popularFinishes: ['Smoked Charcoal Slat', 'Italian Statuario', 'Champagne Metal Trims'],
      },
      {
        id: 'partitions',
        name: 'Living & Dining Room Partitions',
        tag: 'Open-Concept Divider',
        priceRange: '₹85,000 – ₹2.2L',
        description: 'Semi-transparent architectural partitions separating living spaces while preserving airiness and natural sunlight.',
        heroImage: '/images/living-room/lr-10.jpg',
        galleryImages: [
          '/images/living-room/lr-10.jpg',
          '/images/living-room/lr-17.jpg',
          '/images/living-room/lr-24.jpg',
          '/images/living-room/lr-31.jpg',
        ],
        features: ['Reeded Fluted Glass Insets', 'Rose Gold Stainless Steel Frame', 'Integrated Planter Boxes'],
        popularFinishes: ['Brushed Brass', 'Fluted Glass', 'Matte Black Aluminum'],
      },
      {
        id: 'ceilings-lighting',
        name: 'Designer False Ceilings & Lighting',
        tag: 'Ambient Luminescence',
        priceRange: '₹95,000 – ₹2.8L',
        description: 'Gypsum false ceilings with magnetic recessed tracks, warm cove lighting channels, and acoustic ceiling baffles.',
        heroImage: '/images/living-room/lr-12.jpg',
        galleryImages: [
          '/images/living-room/lr-12.jpg',
          '/images/living-room/lr-5.jpg',
          '/images/living-room/lr-22.jpg',
          '/images/living-room/lr-26.jpg',
        ],
        features: ['Magnetic 48V Low-Voltage Spot Tracks', 'Shadow-Gap Peripheral Reveals', 'Smart Dimming & Scene Automation'],
        popularFinishes: ['Saint-Gobain Gyproc', 'Warm 3000K LED Coves', 'Wood-Lined Perimeter Inlays'],
      },
    ],
    seoGuide: {
      overviewTitle: "Complete Guide to Luxury Living Room Interiors & TV Media Walls",
      overviewText: "The living room is the architectural centerpiece of any modern residence. From acoustic sound-dampening wall panels and stone cladding to glare-free magnetic track lighting, explore how Spiritual Home Solutions crafts bespoke entertaining spaces.",
      tableHeaders: ['Living Room Component', 'Estimated Price Range', 'Material Grade', 'Key Performance Feature'],
      tableRows: [
        {
          material: 'Floor-to-Ceiling Media TV Wall Unit',
          pricePerSqft: '₹1,200 – ₹2,800 / sq.ft',
          durability: 'Commercial BWP Plywood + Sintered Slab',
          bestFor: '100% Zero-Wire Cable Concealment & Large Screens (65-85")'
        },
        {
          material: 'Acoustic Fluted Soundproof Louvers',
          pricePerSqft: '₹350 – ₹650 / sq.ft',
          durability: 'High-Density PET Acoustic Core + Euro Veneer',
          bestFor: 'Echo Elimination & Home Theatre Audio Quality'
        },
        {
          material: 'Architectural Room Divider Partition',
          pricePerSqft: '₹850 – ₹1,800 / sq.ft',
          durability: 'PVD Coated SS-304 + 10mm Fluted Glass',
          bestFor: 'Living-Dining Separation without Blocking Light'
        },
        {
          material: 'Magnetic 48V Architectural Track Lights',
          pricePerSqft: '₹18,000 – ₹45,000 / room',
          durability: 'Low-Voltage Aluminum Tracks + Bridgelux LEDs',
          bestFor: 'Flexible Spotlight Repositioning & Dim-to-Warm Scenes'
        }
      ]
    },
    faqs: [
      {
        q: 'How do you ensure no TV or set-top box cables are visible?',
        a: 'We construct internal 4-inch wall raceways with brush-grommet access boxes directly behind the TV mount down to the low-profile media credenza, concealing all HDMI, power, and ethernet cables completely.',
      },
      {
        q: 'What materials work best for high-end feature walls behind the television?',
        a: 'We combine large-format bookmatched sintered stone or Italian marble slabs with wood-veneered acoustic fluted slats to balance dramatic luxury aesthetics with superior acoustic absorption.',
      },
      {
        q: 'Can living room lighting be controlled via smartphone and voice assistants?',
        a: 'Yes, all our LED cove and track systems are compatible with Philips Wiz, Tuya Smart, Apple HomeKit, and Alexa for seamless dimming and mood scene presets.',
      }
    ],
  },
  {
    slug: 'wardrobe',
    title: 'Modern Wardrobe & Walk-in Suite Designs',
    shortTitle: 'Wardrobes',
    tagline: 'Tinted Glass Walk-In Suites • Soft-Closing Sliding Systems • Sensor LED Illumination',
    description: 'Bespoke master wardrobes designed with floor-to-ceiling tinted glass, jewelry organizers, integrated sensor LED lighting, saree pullout trays, and Italian lacquer finishes.',
    heroImage: '/images/wardrobe/wardrobe-27.jpg',
    startingPrice: 'From ₹1.8 Lakhs',
    filterTags: [
      'All Designs',
      'Minimalist',
      'Contemporary',
      'Luxury'
    ],
    previewImages: [
{
        title: 'Hotel-Grade Master Dressing Island',
        subTitle: 'Symmetrical Bronze Glass & Marble',
        image: '/images/wardrobe/wardrobe-27.jpg'
      },
{
        title: 'Sculpted Fluted Sliding Wardrobe',
        subTitle: 'Soft-Closing Dampers & Curved Corner',
        image: '/images/wardrobe/wardrobe-2.jpg'
      },
{
        title: 'Boutique Walk-In Apparel Gallery',
        subTitle: 'Velvet Jewelry Trays & LED Sensors',
        image: '/images/wardrobe/wardrobe-13.jpg'
      },
{
        title: 'Bespoke Wardrobe with Embedded Vanity',
        subTitle: 'Touch Dimmer Ring & Fluted Panels',
        image: '/images/wardrobe/wardrobe-26.jpg'
      }
    ],
    trendingItems: [
{
        id: 'ward-trend-1',
        title: 'Hotel-Grade Master Dressing Room with Symmetrical Glass Closets & Marble Island',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹6.2 Lakhs',
        image: '/images/wardrobe/wardrobe-27.jpg',
        isTrending: true,
        likesCount: 720
      },
{
        id: 'ward-trend-2',
        title: 'Boutique Walk-In Dressing Gallery with Center Island & Illuminated Shoe Racks',
        dimensions: 'Size: 15x17 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹5.8 Lakhs',
        image: '/images/wardrobe/wardrobe-13.jpg',
        isTrending: true,
        likesCount: 680
      },
{
        id: 'ward-trend-3',
        title: 'Grand Walk-In Dressing Suite with Velvet Jewelry Trays & Smoked Glass',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹5.4 Lakhs',
        image: '/images/wardrobe/wardrobe-9.jpg',
        isTrending: true,
        likesCount: 630
      },
{
        id: 'ward-trend-4',
        title: 'Luxury Suede & Wood Dressing Walk-In with Concealed Accessory Organizers',
        dimensions: 'Size: 13x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹5.1 Lakhs',
        image: '/images/wardrobe/wardrobe-24.jpg',
        isTrending: true,
        likesCount: 610
      },
{
        id: 'ward-trend-5',
        title: 'Luxury Bronze Glass Walk-In Wardrobe with Touch-Activated Dehumidifier',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹4.9 Lakhs',
        image: '/images/wardrobe/wardrobe-17.jpg',
        isTrending: true,
        likesCount: 590
      }
    ],
    lookbookItems: [
{
        id: 'ward-pin-1',
        title: 'Minimalist Floor-to-Ceiling Wardrobe with Built-in Illuminated Dressing Island',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.8 Lakhs',
        image: '/images/wardrobe/wardrobe-1.jpg',
        likesCount: 520
      },
{
        id: 'ward-pin-2',
        title: 'Sculpted Fluted Wood Sliding Wardrobe with Curved Corner Shelving',
        dimensions: 'Size: 10x10 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.75 Lakhs',
        image: '/images/wardrobe/wardrobe-2.jpg',
        likesCount: 460
      },
{
        id: 'ward-pin-3',
        title: 'Contemporary Champagne Trim Wardrobe with Integrated LED Sensor Profiles',
        dimensions: 'Size: 11x11 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.9 Lakhs',
        image: '/images/wardrobe/wardrobe-3.jpg',
        likesCount: 410
      },
{
        id: 'ward-pin-4',
        title: 'Slido Soft-Closing Sliding Wardrobe with Bronze Mirror & Lacquered Glass',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.2 Lakhs',
        image: '/images/wardrobe/wardrobe-4.jpg',
        likesCount: 490
      },
{
        id: 'ward-pin-5',
        title: 'Modern Linear Sliding Door Bedroom Wardrobe with Dual Soft-Closing Dampers',
        dimensions: 'Size: 9x11 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.6 Lakhs',
        image: '/images/wardrobe/wardrobe-5.jpg',
        likesCount: 380
      },
{
        id: 'ward-pin-6',
        title: 'Bespoke Master Bedroom Wardrobe with Extended Loft & Hidden Vanity Desk',
        dimensions: 'Size: 12x13 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.45 Lakhs',
        image: '/images/wardrobe/wardrobe-6.jpg',
        likesCount: 440
      },
{
        id: 'ward-pin-7',
        title: 'Sophisticated Matte Charcoal Wardrobe with Fluted Glass Doors & Interior Spotlights',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.1 Lakhs',
        image: '/images/wardrobe/wardrobe-7.jpg',
        likesCount: 475
      },
{
        id: 'ward-pin-8',
        title: 'Warm Beige Pantone Wardrobe Suite with Rose Gold Recessed Profile Handles',
        dimensions: 'Size: 11x12 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.8 Lakhs',
        image: '/images/wardrobe/wardrobe-8.jpg',
        likesCount: 395
      },
{
        id: 'ward-pin-9',
        title: 'Grand Walk-In Dressing Suite with Velvet Jewelry Trays & Smoked Glass',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹5.4 Lakhs',
        image: '/images/wardrobe/wardrobe-9.jpg',
        likesCount: 630
      },
{
        id: 'ward-pin-10',
        title: 'Modern Minimalist Sliding Wardrobe with Integrated Fluted Wood Insets',
        dimensions: 'Size: 10x11 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.95 Lakhs',
        image: '/images/wardrobe/wardrobe-10.jpg',
        likesCount: 420
      },
{
        id: 'ward-pin-11',
        title: 'Nordic Oak & White Lacquer Wardrobe with Hydraulic Pull-Down Clothes Rail',
        dimensions: 'Size: 11x13 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.15 Lakhs',
        image: '/images/wardrobe/wardrobe-11.jpg',
        likesCount: 360
      },
{
        id: 'ward-pin-12',
        title: 'Floor-To-Ceiling Tinted Glass Wardrobe with Sensor Backlit Shelf Strips',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹4.2 Lakhs',
        image: '/images/wardrobe/wardrobe-12.jpg',
        likesCount: 570
      },
{
        id: 'ward-pin-13',
        title: 'Boutique Walk-In Dressing Gallery with Center Island & Illuminated Shoe Racks',
        dimensions: 'Size: 15x17 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹5.8 Lakhs',
        image: '/images/wardrobe/wardrobe-13.jpg',
        likesCount: 680
      },
{
        id: 'ward-pin-14',
        title: 'Streamlined Matte Taupe Sliding Wardrobe with Silent Floor Bearings',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.05 Lakhs',
        image: '/images/wardrobe/wardrobe-14.jpg',
        likesCount: 405
      },
{
        id: 'ward-pin-15',
        title: 'Space-Saving Corner Wardrobe Unit with Integrated Dressing Mirror & Drawers',
        dimensions: 'Size: 9x11 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.45 Lakhs',
        image: '/images/wardrobe/wardrobe-15.jpg',
        likesCount: 350
      },
{
        id: 'ward-pin-16',
        title: 'Contemporary Grey & Wood Hinged Wardrobe with Full 165° Wide Opening',
        dimensions: 'Size: 11x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.85 Lakhs',
        image: '/images/wardrobe/wardrobe-16.jpg',
        likesCount: 375
      },
{
        id: 'ward-pin-17',
        title: 'Luxury Bronze Glass Walk-In Wardrobe with Touch-Activated Dehumidifier',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹4.9 Lakhs',
        image: '/images/wardrobe/wardrobe-17.jpg',
        likesCount: 590
      },
{
        id: 'ward-pin-18',
        title: 'Fluted Panel Accent Wardrobe with Integrated Bedside Niche & Spotlights',
        dimensions: 'Size: 10x13 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.3 Lakhs',
        image: '/images/wardrobe/wardrobe-18.jpg',
        likesCount: 435
      },
{
        id: 'ward-pin-19',
        title: 'Modern Monochromatic Charcoal Sliding Door Wardrobe with Mirror Stripe',
        dimensions: 'Size: 9x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.9 Lakhs',
        image: '/images/wardrobe/wardrobe-19.jpg',
        likesCount: 390
      },
{
        id: 'ward-pin-20',
        title: 'European Master Wardrobe with Saree Pull-Out Trays & Digital Security Locker',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹3.6 Lakhs',
        image: '/images/wardrobe/wardrobe-20.jpg',
        likesCount: 470
      },
{
        id: 'ward-pin-21',
        title: 'Minimalist Off-White Sliding Wardrobe with Brushed Champagne Aluminum Rim',
        dimensions: 'Size: 10x11 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.7 Lakhs',
        image: '/images/wardrobe/wardrobe-21.jpg',
        likesCount: 360
      },
{
        id: 'ward-pin-22',
        title: 'Architectural Dressing Suite with Floor-to-Ceiling Tinted Reflective Glass',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹4.7 Lakhs',
        image: '/images/wardrobe/wardrobe-22.jpg',
        likesCount: 540
      },
{
        id: 'ward-pin-23',
        title: 'Urban Chic Compact Bedroom Wardrobe with Open Display Bookshelf Ledge',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.1 Lakhs',
        image: '/images/wardrobe/wardrobe-23.jpg',
        likesCount: 310
      },
{
        id: 'ward-pin-24',
        title: 'Luxury Suede & Wood Dressing Walk-In with Concealed Accessory Organizers',
        dimensions: 'Size: 13x16 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹5.1 Lakhs',
        image: '/images/wardrobe/wardrobe-24.jpg',
        likesCount: 610
      },
{
        id: 'ward-pin-25',
        title: 'Sleek 3-Door Sliding Wardrobe with Geometric Wood Grain & Frosted Glass',
        dimensions: 'Size: 11x12 feet',
        styleTag: 'Minimalist',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹3.35 Lakhs',
        image: '/images/wardrobe/wardrobe-25.jpg',
        likesCount: 445
      },
{
        id: 'ward-pin-26',
        title: 'Bespoke Wardrobe with Embedded Vanity Mirror & Touch Dimming Ring',
        dimensions: 'Size: 11x13 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹3.5 Lakhs',
        image: '/images/wardrobe/wardrobe-26.jpg',
        likesCount: 485
      },
{
        id: 'ward-pin-27',
        title: 'Hotel-Grade Master Dressing Room with Symmetrical Glass Closets & Marble Island',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹6.2 Lakhs',
        image: '/images/wardrobe/wardrobe-27.jpg',
        likesCount: 720
      }
    ],
    subCategories: [
      {
        id: 'walk-in',
        name: 'Tinted Glass Walk-In Wardrobes',
        tag: 'Haute Luxury Boutique',
        priceRange: '₹3.5L – ₹8.0L',
        description: 'Boutique walk-in dressing suites with bronze or grey tinted glass, motion-activated interior LEDs, and leather-lined jewelry drawers.',
        heroImage: '/images/wardrobe/wardrobe-27.jpg',
        galleryImages: [
          '/images/wardrobe/wardrobe-27.jpg',
          '/images/wardrobe/wardrobe-13.jpg',
          '/images/wardrobe/wardrobe-9.jpg',
          '/images/wardrobe/wardrobe-17.jpg',
        ],
        features: ['Slim 18mm Aluminum Profiles', 'Integrated Smart Dehumidifier Ports', 'Full-Length Pull-Out Swivel Mirror'],
        popularFinishes: ['Bronze Tinted Glass', 'Velvet Jewelry Trays', 'Smoked Walnut'],
      },
      {
        id: 'sliding',
        name: 'Sliding Door Wardrobes',
        tag: 'Space-Saving Elegance',
        priceRange: '₹1.9L – ₹4.2L',
        description: 'Smooth-glide sliding wardrobes that operate flush to your bedroom walkway with dual soft-closing dampers.',
        heroImage: '/images/wardrobe/wardrobe-2.jpg',
        galleryImages: [
          '/images/wardrobe/wardrobe-2.jpg',
          '/images/wardrobe/wardrobe-4.jpg',
          '/images/wardrobe/wardrobe-14.jpg',
          '/images/wardrobe/wardrobe-25.jpg',
        ],
        features: ['Silent Heavy-Duty Floor Bearings', 'Zero Dust Ingress Seal Strips', 'Mirror & Lacquer Panel Fusion'],
        popularFinishes: ['Super-Matte PU Lacquer', 'Champagne Gold Trims', 'Grey Mirror'],
      },
      {
        id: 'hinged',
        name: 'Floor-To-Ceiling Hinged Wardrobes',
        tag: 'Timeless Full Access',
        priceRange: '₹1.5L – ₹3.2L',
        description: 'Classic full-height hinged doors with 165-degree wide opening hinges for unobstructed access to all shelves and lofts.',
        heroImage: '/images/wardrobe/wardrobe-3.jpg',
        galleryImages: [
          '/images/wardrobe/wardrobe-3.jpg',
          '/images/wardrobe/wardrobe-8.jpg',
          '/images/wardrobe/wardrobe-16.jpg',
          '/images/wardrobe/wardrobe-20.jpg',
        ],
        features: ['Full Loft Ceiling Extension', 'Hydraulic Wardrobe Lift Rails', 'Soft-Close Blum 165° Hinges'],
        popularFinishes: ['Shaker Style Grooves', 'Natural Oak Veneer', 'Warm Ivory Matte'],
      },
    ],
    seoGuide: {
      overviewTitle: "Complete Guide to Modular Wardrobe Styles, Materials & Custom Organizers",
      overviewText: "A luxury wardrobe combines high-density storage ergonomics with stunning aesthetic presence. From bronze tinted glass walk-in closets to space-saving sliding systems, discover how Spiritual Home Solutions optimizes bedroom storage for Indian lifestyles.",
      tableHeaders: ['Wardrobe Type / System', 'Typical Price Range', 'Material Grade', 'Key Performance Feature'],
      tableRows: [
        {
          material: 'Tinted Glass Walk-In Wardrobe (18mm Slim Profile)',
          pricePerSqft: '₹1,800 – ₹3,500 / sq.ft',
          durability: 'Anodized Aluminum + 5mm Toughened Glass',
          bestFor: 'Boutique Apparel Display & Moisture/Dust Resistance'
        },
        {
          material: 'Sliding Door Wardrobe (Hafele / Hettich Mechanism)',
          pricePerSqft: '₹1,400 – ₹2,600 / sq.ft',
          durability: 'Commercial BWP Marine Ply + Dual Dampers',
          bestFor: 'Tight Bedroom Walkways with Zero Door Swing'
        },
        {
          material: 'Floor-to-Ceiling Hinged Shutter Wardrobe',
          pricePerSqft: '₹1,100 – ₹2,200 / sq.ft',
          durability: 'IS:710 Marine Core + 165° Blum Hinges',
          bestFor: '100% Full Open Access to Deep Shelves & Lofts'
        },
        {
          material: 'Velvet Jewelry & Digital Locker Drawer Unit',
          pricePerSqft: '₹15,000 – ₹35,000 / unit',
          durability: 'High-Density Velvet Foam + Biometric Lock',
          bestFor: 'Secure Valuables, Watches & Saree Organization'
        }
      ]
    },
    faqs: [
      {
        q: 'How do you prevent sliding wardrobe doors from jumping off their tracks?',
        a: 'We exclusively use German Hafele Slido or Hettich TopLine heavy-duty floor and top tracks with anti-jump safety clips and dual hydraulic soft-closing dampers rated for 100,000 sliding cycles.',
      },
      {
        q: 'Are your wardrobe interiors customizable for ethnic wear like heavy sarees and suits?',
        a: 'Yes, our modular internal layout includes pull-out saree organizing trays with velvet linings, hydraulic drop-down hanger rails for tall sherwanis/gowns, and digital biometric security lockers.',
      },
      {
        q: 'Does internal LED lighting turn on automatically when opening doors?',
        a: 'Yes, we integrate concealed infrared proximity sensors along the door jambs that automatically illuminate the warm 3000K LED interior strips the moment doors slide or swing open.',
      }
    ],
  },
  {
    slug: 'bedroom',
    title: 'Master Bedroom Designs',
    shortTitle: 'Master Bedroom',
    tagline: 'Master Suites • Upholstered Headboards • Integrated Walk-in Closets & Lounges',
    description: 'Create a calming, restful master bedroom sanctuary tailored for relaxation, seamless storage, and quiet focus. From bespoke acoustic fluted headboards and floating cantilevered nightstands to ambient cove lighting schemes and integrated wardrobe transitions, our master bedroom designs elevate everyday living.',
    heroImage: '/images/bedroom/bed-21.jpg',
    startingPrice: 'From ₹1.8 Lakhs',
    filterTags: [
      'All Designs',
      'Minimalist',
      'Contemporary',
      'Luxury'
    ],
    previewImages: [
{
        title: 'Minimalist Elegance Master Suite',
        subTitle: 'Fluted Acoustic Wall & Floating Bed',
        image: '/images/bedroom/bed-1.jpg'
      },
{
        title: 'Luxury Walk-In Dressing Master Suite',
        subTitle: 'Connected Wardrobes & Soft Glow',
        image: '/images/bedroom/bed-18.jpg'
      },
{
        title: 'Modern Curved Arch Bedroom Wall',
        subTitle: 'Backlit Glow & Floating Nightstands',
        image: '/images/bedroom/bed-20.jpg'
      },
{
        title: 'Carved Stone & Warm Oak Suite',
        subTitle: 'Textural Accent & High-End Materials',
        image: '/images/bedroom/bed-30.jpg'
      }
    ],
    trendingItems: [
{
        id: 'bed-trend-1',
        title: 'Ultra-Luxury Master Bedroom with Sculptural Round Bed & Ambient Lighting',
        dimensions: 'Size: 18x20 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.2 Lakhs',
        image: '/images/bedroom/bed-21.jpg',
        isTrending: true,
        likesCount: 640
      },
{
        id: 'bed-trend-2',
        title: 'Luxury Master Bedroom with Connected Walk-In Dressing Wardrobe',
        dimensions: 'Size: 17x20 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.8 Lakhs',
        image: '/images/bedroom/bed-18.jpg',
        isTrending: true,
        likesCount: 590
      },
{
        id: 'bed-trend-3',
        title: 'Carved Stone & Warm Oak Master Suite with Textural Accent Backlit Wall',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.9 Lakhs',
        image: '/images/bedroom/bed-30.jpg',
        isTrending: true,
        likesCount: 570
      },
{
        id: 'bed-trend-4',
        title: 'Master Bedroom Suite with Integrated Backlit Dressing & Study Vanity',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.4 Lakhs',
        image: '/images/bedroom/bed-17.jpg',
        isTrending: true,
        likesCount: 520
      },
{
        id: 'bed-trend-5',
        title: 'Modern Curved Arch Headboard Wall with Backlit Glow & Floating Nightstands',
        dimensions: 'Size: 15x17 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.1 Lakhs',
        image: '/images/bedroom/bed-20.jpg',
        isTrending: true,
        likesCount: 495
      }
    ],
    lookbookItems: [
{
        id: 'bed-pin-1',
        title: 'Minimalist Elegance Master Bedroom with Fluted Acoustic Wall & Floating Bed',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹2.4 Lakhs',
        image: '/images/bedroom/bed-1.jpg',
        likesCount: 385
      },
{
        id: 'bed-pin-2',
        title: 'Clean Minimalist Master Suite with Integrated Backlit Bed Headboard',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹2.1 Lakhs',
        image: '/images/bedroom/bed-2.jpg',
        likesCount: 310
      },
{
        id: 'bed-pin-3',
        title: 'Warm Scandinavian Bedroom with Textured Neutral Wall & Pendant Sconces',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.9 Lakhs',
        image: '/images/bedroom/bed-3.jpg',
        likesCount: 290
      },
{
        id: 'bed-pin-4',
        title: 'Modern Minimalist Bedroom with Platform Bed & Recessed Ambient Glow',
        dimensions: 'Size: 13x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹2.2 Lakhs',
        image: '/images/bedroom/bed-4.jpg',
        likesCount: 345
      },
{
        id: 'bed-pin-5',
        title: 'Serene Japandi Master Suite with Natural Teak Wood Ledge & Linen Accents',
        dimensions: 'Size: 14x15 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.6 Lakhs',
        image: '/images/bedroom/bed-5.jpg',
        likesCount: 420
      },
{
        id: 'bed-pin-6',
        title: 'Architectural Contemporary Bedroom with Charcoal Louvers & Floating Ledges',
        dimensions: 'Size: 15x17 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.8 Lakhs',
        image: '/images/bedroom/bed-6.jpg',
        likesCount: 360
      },
{
        id: 'bed-pin-7',
        title: 'Cozy Organic Minimalist Bedroom with Curved Headboard & Earth Tones',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.95 Lakhs',
        image: '/images/bedroom/bed-7.jpg',
        likesCount: 275
      },
{
        id: 'bed-pin-8',
        title: 'Warm Neutral Luxury Scandi-Modern Bedroom with Linear Wall Sconces',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.5 Lakhs',
        image: '/images/bedroom/bed-8.jpg',
        likesCount: 410
      },
{
        id: 'bed-pin-9',
        title: 'Bespoke Upholstered Wall Headboard Bedroom Suite with Soft Velvet Finish',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.9 Lakhs',
        image: '/images/bedroom/bed-9.jpg',
        likesCount: 395
      },
{
        id: 'bed-pin-10',
        title: 'Modern European Bedroom Suite with Integrated Nightstand Closets',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.3 Lakhs',
        image: '/images/bedroom/bed-10.jpg',
        likesCount: 320
      },
{
        id: 'bed-pin-11',
        title: 'Monochromatic Greige Bedroom with Ambient LED Backlit Wall Louvers',
        dimensions: 'Size: 14x15 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.25 Lakhs',
        image: '/images/bedroom/bed-11.jpg',
        likesCount: 285
      },
{
        id: 'bed-pin-12',
        title: 'Luxury Hotel-Grade Master Suite with Plush Headboard & Calming Ambience',
        dimensions: 'Size: 16x19 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.2 Lakhs',
        image: '/images/bedroom/bed-12.jpg',
        likesCount: 480
      },
{
        id: 'bed-pin-13',
        title: 'Contemporary Bedroom with Fluted Veneer Panels & Hidden Cable Track',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.15 Lakhs',
        image: '/images/bedroom/bed-13.jpg',
        likesCount: 310
      },
{
        id: 'bed-pin-14',
        title: 'Modern Minimal Bedroom with Recessed Profile Lighting & Platform Base',
        dimensions: 'Size: 13x14 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.85 Lakhs',
        image: '/images/bedroom/bed-14.jpg',
        likesCount: 260
      },
{
        id: 'bed-pin-15',
        title: 'Scandinavian Birch Wood Master Suite with Soft Diffusion Illumination',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.4 Lakhs',
        image: '/images/bedroom/bed-15.jpg',
        likesCount: 350
      },
{
        id: 'bed-pin-16',
        title: 'Serene Minimalist Bedroom Retreat with Linen Accents & Floating Drawers',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist', 'Contemporary'],
        priceEst: '₹2.1 Lakhs',
        image: '/images/bedroom/bed-16.jpg',
        likesCount: 375
      },
{
        id: 'bed-pin-17',
        title: 'Master Bedroom Suite with Integrated Backlit Dressing & Study Vanity',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.4 Lakhs',
        image: '/images/bedroom/bed-17.jpg',
        likesCount: 520
      },
{
        id: 'bed-pin-18',
        title: 'Luxury Master Bedroom with Connected Walk-In Dressing Wardrobe',
        dimensions: 'Size: 17x20 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.8 Lakhs',
        image: '/images/bedroom/bed-18.jpg',
        likesCount: 590
      },
{
        id: 'bed-pin-19',
        title: 'Modern Warm Bedroom with Asymmetrical Fluted Wall & Reading Spotlights',
        dimensions: 'Size: 13x16 feet',
        styleTag: 'Luxury',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹2.35 Lakhs',
        image: '/images/bedroom/bed-19.jpg',
        likesCount: 340
      },
{
        id: 'bed-pin-20',
        title: 'Modern Curved Arch Headboard Wall with Backlit Glow & Floating Nightstands',
        dimensions: 'Size: 15x17 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.1 Lakhs',
        image: '/images/bedroom/bed-20.jpg',
        likesCount: 495
      },
{
        id: 'bed-pin-21',
        title: 'Ultra-Luxury Master Bedroom with Sculptural Round Bed & Ambient Lighting',
        dimensions: 'Size: 18x20 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.2 Lakhs',
        image: '/images/bedroom/bed-21.jpg',
        likesCount: 640
      },
{
        id: 'bed-pin-22',
        title: 'Contemporary Master Bedroom with Integrated POP Ceiling & Fluted Accent',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.6 Lakhs',
        image: '/images/bedroom/bed-22.jpg',
        likesCount: 430
      },
{
        id: 'bed-pin-23',
        title: 'Luxury Master Bedroom with Crystal Chandelier & Warm Amber Profile Strips',
        dimensions: 'Size: 16x19 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.5 Lakhs',
        image: '/images/bedroom/bed-23.jpg',
        likesCount: 510
      },
{
        id: 'bed-pin-24',
        title: 'Neutral Textured Bedroom Wall with Recessed Minimalist Floating Bed',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.9 Lakhs',
        image: '/images/bedroom/bed-24.jpg',
        likesCount: 280
      },
{
        id: 'bed-pin-25',
        title: 'Modern Tuscan Villa Master Bedroom Suite with Open Dressing Corner',
        dimensions: 'Size: 16x21 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.6 Lakhs',
        image: '/images/bedroom/bed-25.jpg',
        likesCount: 465
      },
{
        id: 'bed-pin-26',
        title: 'Bespoke Custom Platform Bed with Wrap-Around Fabric Louvers & Desk',
        dimensions: 'Size: 14x15 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.45 Lakhs',
        image: '/images/bedroom/bed-26.jpg',
        likesCount: 335
      },
{
        id: 'bed-pin-27',
        title: 'Contemporary Cubic Architecture Bedroom with Clean Geometric Paneling',
        dimensions: 'Size: 15x17 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.75 Lakhs',
        image: '/images/bedroom/bed-27.jpg',
        likesCount: 390
      },
{
        id: 'bed-pin-28',
        title: 'Warm Ivory Bedroom with Fluted Teak Wall Inset & Anti-Glare Sconces',
        dimensions: 'Size: 13x15 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.2 Lakhs',
        image: '/images/bedroom/bed-28.jpg',
        likesCount: 315
      },
{
        id: 'bed-pin-29',
        title: 'Urban Modern Bedroom Design with Floor-to-Ceiling Upholstered Grid',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.7 Lakhs',
        image: '/images/bedroom/bed-29.jpg',
        likesCount: 425
      },
{
        id: 'bed-pin-30',
        title: 'Carved Stone & Warm Oak Master Suite with Textural Accent Backlit Wall',
        dimensions: 'Size: 16x18 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.9 Lakhs',
        image: '/images/bedroom/bed-30.jpg',
        likesCount: 570
      },
{
        id: 'bed-pin-31',
        title: 'Nordic Clean Line Master Bedroom with Natural Timber Slats',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.1 Lakhs',
        image: '/images/bedroom/bed-31.jpg',
        likesCount: 295
      },
{
        id: 'bed-pin-32',
        title: 'Modern Minimal Bedroom with Floating Bed Frame & Slim Profile Lighting',
        dimensions: 'Size: 13x14 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.85 Lakhs',
        image: '/images/bedroom/bed-32.jpg',
        likesCount: 270
      },
{
        id: 'bed-pin-33',
        title: 'Boutique Bedroom with Statement Arc Wall Sconces & Fluted Velvet Ledge',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.65 Lakhs',
        image: '/images/bedroom/bed-33.jpg',
        likesCount: 380
      },
{
        id: 'bed-pin-34',
        title: 'Natural Oak Wood Slat Wall Bedroom with Sound Acoustic Insulation',
        dimensions: 'Size: 15x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.8 Lakhs',
        image: '/images/bedroom/bed-34.jpg',
        likesCount: 450
      },
{
        id: 'bed-pin-35',
        title: 'Warm Modern Bedroom with Concealed LED Accent Wall & Neutral Drapes',
        dimensions: 'Size: 14x17 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.75 Lakhs',
        image: '/images/bedroom/bed-35.jpg',
        likesCount: 410
      },
{
        id: 'bed-pin-36',
        title: 'Scandinavian Earthy Bedroom with Integrated Floating Dresser Console',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹2.05 Lakhs',
        image: '/images/bedroom/bed-36.jpg',
        likesCount: 305
      },
{
        id: 'bed-pin-37',
        title: 'Hotel-Inspired Boutique Bedroom Bed Frame with Cushioned Wing Headboard',
        dimensions: 'Size: 15x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.15 Lakhs',
        image: '/images/bedroom/bed-37.jpg',
        likesCount: 490
      },
{
        id: 'bed-pin-38',
        title: 'Architectural Contemporary Bedroom with High-Ceiling Floating Insets',
        dimensions: 'Size: 16x20 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.4 Lakhs',
        image: '/images/bedroom/bed-38.jpg',
        likesCount: 440
      },
{
        id: 'bed-pin-39',
        title: 'Rustic Modern Master Bedroom with Wood-Grain Ceramic & Natural Matte Timber',
        dimensions: 'Size: 15x19 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.25 Lakhs',
        image: '/images/bedroom/bed-39.jpg',
        likesCount: 470
      }
    ],
    subCategories: [
      {
        id: 'master-suite',
        name: 'Luxury Master Bedroom Suites',
        tag: 'Hotel-Grade Comfort',
        priceRange: '₹2.5L – ₹6.0L',
        description: 'Complete master suite transformation featuring custom upholstered wall headboards, floating nightstands, and dressing corners.',
        heroImage: '/images/bedroom/bed-18.jpg',
        galleryImages: [
          '/images/bedroom/bed-18.jpg',
          '/images/bedroom/bed-21.jpg',
          '/images/bedroom/bed-20.jpg',
          '/images/bedroom/bed-30.jpg',
        ],
        features: ['Sound-Dampening Velvet Paneling', 'Concealed Wireless Phone Chargers', 'Under-Bed Ambient LED Glow'],
        popularFinishes: ['Bouclé & Suede Fabric', 'Warm Walnut Fluting', 'Brushed Brass Sconces'],
      },
      {
        id: 'kids-room',
        name: 'Kids & Teen Bedrooms',
        tag: 'Playful & Future-Proof',
        priceRange: '₹1.8L – ₹3.5L',
        description: 'Ergonomic study stations, modular bunk systems, and toy organizers that evolve as your child grows.',
        heroImage: '/images/bedroom/bed-5.jpg',
        galleryImages: [
          '/images/bedroom/bed-5.jpg',
          '/images/bedroom/bed-7.jpg',
          '/images/bedroom/bed-16.jpg',
        ],
        features: ['Rounded Child-Safe Corners', 'Chalkboard & Pin-Up Study Wall', 'Heavy-Duty Storage Stairs'],
        popularFinishes: ['Pastel Mint & Chalk Blue', 'Zero-VOC Eco Paint', 'Birch Ply'],
      },
    ],
    seoGuide: {
      overviewTitle: "Complete Guide to Modern Master Bedroom Interiors & Modular Beds",
      overviewText: "A master bedroom should be a sanctuary of restorative sleep, smart storage, and soothing design. From king-size hydraulic storage beds to cushioned headboards and noise-insulated fluted panels, explore how Spiritual Home Solutions crafts bespoke master bedroom spaces.",
      tableHeaders: ['Bed & Wall Component', 'Typical Price Range', 'Material Specs', 'Key Benefits'],
      tableRows: [
        {
          material: 'Hydraulic Storage King Bed Frame',
          pricePerSqft: '₹45,000 – ₹85,000',
          durability: 'Commercial BWP Marine Ply + 500N German Gas Struts',
          bestFor: 'Large bedding & seasonal luggage storage'
        },
        {
          material: 'Floor-to-Ceiling Upholstered Headboard',
          pricePerSqft: '₹350 – ₹650 / sq.ft',
          durability: 'High-Density Foam with Stain-Resistant Bouclé/Velvet',
          bestFor: 'Acoustic sound dampening & luxury look'
        },
        {
          material: 'Fluted Teak / Walnut Accent Wall Panel',
          pricePerSqft: '₹280 – ₹550 / sq.ft',
          durability: 'Natural Veneer / Charcoal Louvers with PU Polish',
          bestFor: 'Textural warmth behind bed or TV console'
        },
        {
          material: 'Floating Bedside Tables with Wireless Chargers',
          pricePerSqft: '₹8,500 – ₹18,000 / unit',
          durability: 'Soft-Close German Hardware + Quartz/Wood Top',
          bestFor: 'Easy floor cleaning & clutter-free nightstands'
        }
      ]
    },
    faqs: [
      {
        q: 'Can the hydraulic storage bed be lifted easily with a heavy mattress?',
        a: 'Yes, we use German 500N-rated hydraulic gas struts that lift a heavy queen/king mattress effortlessly with one hand.',
      },
      {
        q: 'How do you prevent noise transfer and achieve acoustic comfort in bedrooms?',
        a: 'We incorporate high-density acoustic backing behind upholstered fabric panels and fluted louvers, absorbing ambient reverberation and muffling external sounds.',
      },
      {
        q: 'Can wardrobes and dressing consoles be integrated into the headboard design?',
        a: 'Absolutely. We design seamless headboard-to-wardrobe transitions with concealed LED channels and matching veneer finishes for a cohesive boutique hotel aesthetic.',
      }
    ],
  },
  {
    slug: 'bathroom',
    title: 'Modern Bathroom Designs',
    shortTitle: 'Bathroom',
    tagline: 'Floating Quartz Vanities • Frameless Glass Cubicles • Anti-Fog Touch LED Mirrors',
    description: 'Transform your bathroom into a spa-inspired retreat tailored for serenity, effortless hygiene, and smart storage. Engineered with 100% boiling waterproof BWP marine ply, anti-bacterial sintered stone slabs, and 10mm toughened glass partitions.',
    heroImage: '/images/bathroom/bath-20.jpg',
    startingPrice: 'From ₹95,000',
    filterTags: [
      'All Designs',
      'Minimalist',
      'Contemporary',
      'Luxury'
    ],
    previewImages: [
{
        title: 'Silent Luxury Spa Jacuzzi Suite',
        subTitle: 'Marble Cladding & Calming Ambience',
        image: '/images/bathroom/bath-20.jpg'
      },
{
        title: 'Modern Minimalist Grey Vanity',
        subTitle: 'Smart LED Mirror & Sintered Basin',
        image: '/images/bathroom/bath-1.jpg'
      },
{
        title: 'Seamless Glass Walk-In Shower',
        subTitle: 'Floating Bench & Recessed Niche',
        image: '/images/bathroom/bath-16.jpg'
      },
{
        title: 'Organic Warm Wood Accent Suite',
        subTitle: 'Fluted Teak & Botanical Wall',
        image: '/images/bathroom/bath-12.jpg'
      }
    ],
    trendingItems: [
{
        id: 'bath-trend-1',
        title: 'Silent Luxury Master Bathroom Suite with Integrated Jacuzzi & Ambient Cove Glow',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.8 Lakhs',
        image: '/images/bathroom/bath-20.jpg',
        isTrending: true,
        likesCount: 680
      },
{
        id: 'bath-trend-2',
        title: 'Modern Luxury Spa-Inspired Bathroom with Seamless Walk-In Wet Zone',
        dimensions: 'Size: 10x14 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹2.6 Lakhs',
        image: '/images/bathroom/bath-10.jpg',
        isTrending: true,
        likesCount: 610
      },
{
        id: 'bath-trend-3',
        title: 'High-End Hotel Spa Bathroom with Marble Cladding & Recessed Niche Lighting',
        dimensions: 'Size: 11x13 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.4 Lakhs',
        image: '/images/bathroom/bath-8.jpg',
        isTrending: true,
        likesCount: 580
      },
{
        id: 'bath-trend-4',
        title: 'Dim Ambient Light & Bold Texture Luxury Master Bathroom Sanctuary',
        dimensions: 'Size: 11x14 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.8 Lakhs',
        image: '/images/bathroom/bath-34.jpg',
        isTrending: true,
        likesCount: 560
      },
{
        id: 'bath-trend-5',
        title: 'Luxury Hotel Suite Bathroom with Dual Sinks & Ceiling-Height Glass Door',
        dimensions: 'Size: 11x14 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.75 Lakhs',
        image: '/images/bathroom/bath-23.jpg',
        isTrending: true,
        likesCount: 540
      }
    ],
    lookbookItems: [
{
        id: 'bath-pin-1',
        title: 'Modern Minimalist Grey Bathroom with Floating Vanity & Smart LED Mirror',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.35 Lakhs',
        image: '/images/bathroom/bath-1.jpg',
        likesCount: 420
      },
{
        id: 'bath-pin-2',
        title: 'Compact Luxury Master Bathroom with Glass Shower & Sintered Stone Basin',
        dimensions: 'Size: 7x9 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹1.15 Lakhs',
        image: '/images/bathroom/bath-2.jpg',
        likesCount: 340
      },
{
        id: 'bath-pin-3',
        title: 'Warm Neutral Boutique Bathroom with Fluted Paneling & Under-Vanity Glow',
        dimensions: 'Size: 8x11 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹1.45 Lakhs',
        image: '/images/bathroom/bath-3.jpg',
        likesCount: 395
      },
{
        id: 'bath-pin-4',
        title: 'Pure Visual Clarity Luxury Bathroom with Freestanding Tub & Quartz Counter',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹2.1 Lakhs',
        image: '/images/bathroom/bath-4.jpg',
        likesCount: 510
      },
{
        id: 'bath-pin-5',
        title: 'Contemporary Anthracite & Warm Teak Master Bathroom Suite',
        dimensions: 'Size: 9x11 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹1.6 Lakhs',
        image: '/images/bathroom/bath-5.jpg',
        likesCount: 360
      },
{
        id: 'bath-pin-6',
        title: 'Bright Airy Bathroom with Circular Backlit LED Mirror Focal Point',
        dimensions: 'Size: 7x8 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹98,000',
        image: '/images/bathroom/bath-6.jpg',
        likesCount: 290
      },
{
        id: 'bath-pin-7',
        title: 'Scandinavian Earthy Stone Bathroom with Walk-In Rain Shower Partition',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.25 Lakhs',
        image: '/images/bathroom/bath-7.jpg',
        likesCount: 330
      },
{
        id: 'bath-pin-8',
        title: 'High-End Hotel Spa Bathroom with Marble Cladding & Recessed Niche Lighting',
        dimensions: 'Size: 11x13 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.4 Lakhs',
        image: '/images/bathroom/bath-8.jpg',
        likesCount: 580
      },
{
        id: 'bath-pin-9',
        title: 'Architectural Layered Bathroom Lighting with Cove Strips & Matte Black Fixtures',
        dimensions: 'Size: 8x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.4 Lakhs',
        image: '/images/bathroom/bath-9.jpg',
        likesCount: 415
      },
{
        id: 'bath-pin-10',
        title: 'Modern Luxury Spa-Inspired Bathroom with Seamless Walk-In Wet Zone',
        dimensions: 'Size: 10x14 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹2.6 Lakhs',
        image: '/images/bathroom/bath-10.jpg',
        likesCount: 610
      },
{
        id: 'bath-pin-11',
        title: 'Monochromatic Sand Dune Bathroom with Soft Curvilinear Backlit Mirror',
        dimensions: 'Size: 8x9 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.1 Lakhs',
        image: '/images/bathroom/bath-11.jpg',
        likesCount: 305
      },
{
        id: 'bath-pin-12',
        title: 'Organic Modern Bathroom with Fluted Oak Vanity & Botanical Niche',
        dimensions: 'Size: 9x10 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹1.5 Lakhs',
        image: '/images/bathroom/bath-12.jpg',
        likesCount: 440
      },
{
        id: 'bath-pin-13',
        title: 'Sleek Calacatta Marble Floating Vanity with Brushed Brass Taps',
        dimensions: 'Size: 7x10 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹1.75 Lakhs',
        image: '/images/bathroom/bath-13.jpg',
        likesCount: 470
      },
{
        id: 'bath-pin-14',
        title: 'Spa-Quality Master Bathroom Renovation with Floating Quartz Double Basin',
        dimensions: 'Size: 10x13 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.2 Lakhs',
        image: '/images/bathroom/bath-14.jpg',
        likesCount: 530
      },
{
        id: 'bath-pin-15',
        title: 'Minimalist Charcoal Porcelain Bathroom with Frameless Wet Room Partition',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.3 Lakhs',
        image: '/images/bathroom/bath-15.jpg',
        likesCount: 350
      },
{
        id: 'bath-pin-16',
        title: 'Walk-In Shower Suite with Built-In Floating Bench & Recessed Niche',
        dimensions: 'Size: 9x12 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹1.85 Lakhs',
        image: '/images/bathroom/bath-16.jpg',
        likesCount: 490
      },
{
        id: 'bath-pin-17',
        title: 'Bespoke Architectural Master Vanity with Integrated Makeup Console',
        dimensions: 'Size: 10x11 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹1.65 Lakhs',
        image: '/images/bathroom/bath-17.jpg',
        likesCount: 380
      },
{
        id: 'bath-pin-18',
        title: 'Nordic Clean Line Bathroom with Warm Wall Sconces & Matte White Tub',
        dimensions: 'Size: 8x11 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.4 Lakhs',
        image: '/images/bathroom/bath-18.jpg',
        likesCount: 325
      },
{
        id: 'bath-pin-19',
        title: 'Warm Beige Travertine Bathroom with Custom Floating Vanity Storage',
        dimensions: 'Size: 8x9 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.55 Lakhs',
        image: '/images/bathroom/bath-19.jpg',
        likesCount: 390
      },
{
        id: 'bath-pin-20',
        title: 'Silent Luxury Master Bathroom Suite with Integrated Jacuzzi & Ambient Cove Glow',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.8 Lakhs',
        image: '/images/bathroom/bath-20.jpg',
        likesCount: 680
      },
{
        id: 'bath-pin-21',
        title: 'Contemporary Fluted Charcoal Vanity with Soft Backlit Perimeter Frame',
        dimensions: 'Size: 7x9 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.15 Lakhs',
        image: '/images/bathroom/bath-21.jpg',
        likesCount: 295
      },
{
        id: 'bath-pin-22',
        title: 'Compact Modern Powder Room with Vertical LED Accent & Quartz Pedestal',
        dimensions: 'Size: 5x7 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹85,000',
        image: '/images/bathroom/bath-22.jpg',
        likesCount: 260
      },
{
        id: 'bath-pin-23',
        title: 'Luxury Hotel Suite Bathroom with Dual Sinks & Ceiling-Height Glass Door',
        dimensions: 'Size: 11x14 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.75 Lakhs',
        image: '/images/bathroom/bath-23.jpg',
        likesCount: 540
      },
{
        id: 'bath-pin-24',
        title: 'Space-Saving Luxury Bathroom Vanity with Clever Concealed Drawers',
        dimensions: 'Size: 6x8 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹95,000',
        image: '/images/bathroom/bath-24.jpg',
        likesCount: 310
      },
{
        id: 'bath-pin-25',
        title: 'Earthy Modern Japandi Bathroom with Natural Timber Slat Ceiling',
        dimensions: 'Size: 9x11 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.8 Lakhs',
        image: '/images/bathroom/bath-25.jpg',
        likesCount: 460
      },
{
        id: 'bath-pin-26',
        title: 'Sleek Monolithic Concrete & Quartz Master Bathroom Suite',
        dimensions: 'Size: 9x12 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.5 Lakhs',
        image: '/images/bathroom/bath-26.jpg',
        likesCount: 345
      },
{
        id: 'bath-pin-27',
        title: 'Modern Terrazzo Accent Bathroom with Floating Marine Ply Vanity',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.2 Lakhs',
        image: '/images/bathroom/bath-27.jpg',
        likesCount: 315
      },
{
        id: 'bath-pin-28',
        title: 'Ace Decor Wall-Mounted Quartz Vanity Suite with Integrated Undermount Sink',
        dimensions: 'Size: 8x11 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.45 Lakhs',
        image: '/images/bathroom/bath-28.jpg',
        likesCount: 375
      },
{
        id: 'bath-pin-29',
        title: 'Luxury Minimalist Beige Spa Bathroom with Concealed Linear Floor Drain',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹2.15 Lakhs',
        image: '/images/bathroom/bath-29.jpg',
        likesCount: 520
      },
{
        id: 'bath-pin-30',
        title: 'Nut Black Porcelain Tile Master Bathroom with Frameless Wet-Dry Division',
        dimensions: 'Size: 9x13 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.9 Lakhs',
        image: '/images/bathroom/bath-30.jpg',
        likesCount: 430
      },
{
        id: 'bath-pin-31',
        title: 'Eco-Style Organic White Bathroom with Natural Oak Wood & Stone Elements',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Contemporary',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.35 Lakhs',
        image: '/images/bathroom/bath-31.jpg',
        likesCount: 360
      },
{
        id: 'bath-pin-32',
        title: 'Artisanal Curved Shower Glass Niche with Warm Perimeter Sconce Glow',
        dimensions: 'Size: 8x9 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.25 Lakhs',
        image: '/images/bathroom/bath-32.jpg',
        likesCount: 285
      },
{
        id: 'bath-pin-33',
        title: 'IP65 Water-Safe Architectural Light Profiles in Modern Luxury Bathroom',
        dimensions: 'Size: 9x12 feet',
        styleTag: 'Minimalist',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹1.7 Lakhs',
        image: '/images/bathroom/bath-33.jpg',
        likesCount: 405
      },
{
        id: 'bath-pin-34',
        title: 'Dim Ambient Light & Bold Texture Luxury Master Bathroom Sanctuary',
        dimensions: 'Size: 11x14 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.8 Lakhs',
        image: '/images/bathroom/bath-34.jpg',
        likesCount: 560
      },
{
        id: 'bath-pin-35',
        title: 'Sleek Minimalist Powder Room with Integrated Granite Wall Basin',
        dimensions: 'Size: 6x7 feet',
        styleTag: 'Luxury',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹90,000',
        image: '/images/bathroom/bath-35.jpg',
        likesCount: 270
      },
{
        id: 'bath-pin-36',
        title: 'Creative Modern Bathroom with Geometric Backlit Mirror & Float Shelves',
        dimensions: 'Size: 7x9 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.05 Lakhs',
        image: '/images/bathroom/bath-36.jpg',
        likesCount: 310
      },
{
        id: 'bath-pin-37',
        title: 'Minimalist Zen Spa Master Bathroom with Sintered Stone Surface & Natural Light',
        dimensions: 'Size: 10x13 feet',
        styleTag: 'Contemporary',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹2.3 Lakhs',
        image: '/images/bathroom/bath-37.jpg',
        likesCount: 480
      }
    ],
    subCategories: [
      {
        id: 'vanity',
        name: 'Floating Quartz Bathroom Vanities',
        tag: 'Water-Immune Elegance',
        priceRange: '₹65,000 – ₹1.8L',
        description: 'Wall-mounted floating vanities with integrated seamless under-mount basins and waterproof soft-close drawers.',
        heroImage: '/images/bathroom/bath-1.jpg',
        galleryImages: [
          '/images/bathroom/bath-1.jpg',
          '/images/bathroom/bath-13.jpg',
          '/images/bathroom/bath-28.jpg',
          '/images/bathroom/bath-3.jpg',
        ],
        features: ['100% Waterproof Solid Marine Plywood', 'Hot-Pan & Hair Dye Stain Resistant Quartz', 'U-Shaped Plumbing Cutout Drawers'],
        popularFinishes: ['Statuario White Quartz', 'Fluted Teak Facade', 'Brushed Rose Gold Handles'],
      },
      {
        id: 'shower-cubicles',
        name: 'Glass Shower Partitions & Cubicles',
        tag: 'Wet/Dry Segregation',
        priceRange: '₹45,000 – ₹1.2L',
        description: 'Frameless 10mm toughened safety glass partitions separating wet shower areas from dry vanity zones.',
        heroImage: '/images/bathroom/bath-16.jpg',
        galleryImages: [
          '/images/bathroom/bath-16.jpg',
          '/images/bathroom/bath-10.jpg',
          '/images/bathroom/bath-23.jpg',
          '/images/bathroom/bath-29.jpg',
        ],
        features: ['Nano Hydrophobic Glass Coating', 'Rust-Proof SS-304 Hardware', 'Magnetic Water-Stop Door Seals'],
        popularFinishes: ['Clear Toughened Glass', 'Fluted Privacy Glass', 'Matte Black Hardware'],
      },
    ],
    seoGuide: {
      overviewTitle: "Complete Guide to Modern Bathroom Vanities & Wet-Dry Layouts",
      overviewText: "A thoughtfully designed bathroom combines moisture-proof durability with tactile luxury. Discover how Spiritual Home Solutions prevents water seepage, optimizes compact spaces, and integrates hotel-grade wellness fittings.",
      tableHeaders: ['Bathroom Component', 'Estimated Price Range', 'Material Grade', 'Key Performance Feature'],
      tableRows: [
        {
          material: 'Wall-Hung Floating Vanity (IS:710 Marine)',
          pricePerSqft: '₹42,000 – ₹85,000',
          durability: 'Commercial BWP Marine Core + Anti-Bacterial Quartz',
          bestFor: '100% Water Immersion Resistance & Easy Floor Mopping'
        },
        {
          material: 'Frameless 10mm Toughened Glass Cubicle',
          pricePerSqft: '₹35,000 – ₹75,000',
          durability: 'Grade-A Tempered Glass + SS-304 Rust-Free Profiles',
          bestFor: 'Total Wet/Dry Area Segregation & Zero Water Splash'
        },
        {
          material: 'Smart Backlit LED Mirror with Defogger',
          pricePerSqft: '₹12,000 – ₹28,000',
          durability: 'IP65 Waterproof Strip + Touch Dimmer Sensor',
          bestFor: 'Steam-Proof Reflection & Flattering Vanity Lighting'
        },
        {
          material: 'Recessed Wall Niche with Quartz Shelf',
          pricePerSqft: '₹15,000 – ₹32,000',
          durability: 'Sintered Slabs with Concealed Silicone Waterproofing',
          bestFor: 'Clutter-Free Shampoo & Toiletry Storage'
        }
      ]
    },
    faqs: [
      {
        q: 'Will the wooden vanity swell from bathroom steam and direct water splashes?',
        a: 'No. We exclusively use Marine Grade IS:710 boiling waterproof plywood laminated with waterproof adhesives and sealed with anti-fungal silicone perimeter barriers.',
      },
      {
        q: 'How does the frameless glass partition prevent water from leaking into the dry area?',
        a: 'We install custom magnetic water-stop seals along the door threshold and precision-cut silicone channels along the floor sill for 100% leak-proof isolation.',
      },
      {
        q: 'Can lighting and demister mirrors handle high-humidity steam safely?',
        a: 'All our bathroom LED drivers and electronic components are certified IP65 water-and-steam rated, with low-voltage 12V outputs for complete electrical safety.',
      }
    ],
  },
  {
    slug: 'puja-room',
    title: 'Pooja Room & Mandir Sanctum Designs',
    shortTitle: 'Pooja Room',
    tagline: 'Vedic Corian Mandirs • Solid Teak Carvings • Sacred Brass Inlays',
    description: 'Sacred, serene pooja sanctums engineered with Vastu-compliant orientations, backlit Gayatri Mantra lattices, slide-out diya platforms, and concealed incense drawers.',
    heroImage: '/images/puja-room/puja-16.jpg',
    startingPrice: 'From ₹75,000',
    filterTags: [
      'All Designs',
      'Minimalist',
      'Contemporary',
      'Luxury'
    ],
    previewImages: [
{
        title: 'Grand Villa Marble & Teak Sanctum',
        subTitle: 'Carved Pillars & Ambient Backlit Halo',
        image: '/images/puja-room/puja-16.jpg'
      },
{
        title: 'Backlit Corian Gayatri Mantra Mandir',
        subTitle: 'Laser Cut Mandala & Brass Accents',
        image: '/images/puja-room/puja-3.jpg'
      },
{
        title: 'Ultra Modern Floating Mandir',
        subTitle: 'Wall-Hung Console & Sintered Stone Ledge',
        image: '/images/puja-room/puja-1.jpg'
      },
{
        title: 'Warm Teakwood Fluted Puja Alcove',
        subTitle: 'Hanging Solid Brass Bells & Diya Sliders',
        image: '/images/puja-room/puja-6.jpg'
      }
    ],
    trendingItems: [
{
        id: 'puja-trend-1',
        title: 'Grand Villa Pooja Room with Carved Pillar Threshold & Marble Inlay Floor',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.5 Lakhs',
        image: '/images/puja-room/puja-16.jpg',
        isTrending: true,
        likesCount: 690
      },
{
        id: 'puja-trend-2',
        title: 'Grand Classical Heritage Mandir Suite with Hand-Carved Teakwood Columns',
        dimensions: 'Size: 9x12 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.2 Lakhs',
        image: '/images/puja-room/puja-29.jpg',
        isTrending: true,
        likesCount: 670
      },
{
        id: 'puja-trend-3',
        title: 'Floor-To-Ceiling Teak Wood Sanctum with Intricate Brass Lattice Insets',
        dimensions: 'Size: 8x11 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.6 Lakhs',
        image: '/images/puja-room/puja-12.jpg',
        isTrending: true,
        likesCount: 640
      },
{
        id: 'puja-trend-4',
        title: 'Serene Corian Backlit Gayatri Mantra Mandir Sanctum with Golden Accents',
        dimensions: 'Size: 7x9 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.4 Lakhs',
        image: '/images/puja-room/puja-3.jpg',
        isTrending: true,
        likesCount: 610
      },
{
        id: 'puja-trend-5',
        title: 'Heritage Teak Carved Temple with Handcrafted Shikhar & Gold Leaf Highlights',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.2 Lakhs',
        image: '/images/puja-room/puja-8.jpg',
        isTrending: true,
        likesCount: 570
      }
    ],
    lookbookItems: [
{
        id: 'puja-pin-1',
        title: 'Ultra Modern Floating Pooja Mandir with Backlit Om Lattice & Sintered Stone Ledge',
        dimensions: 'Size: 5x7 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.15 Lakhs',
        image: '/images/puja-room/puja-1.jpg',
        likesCount: 520
      },
{
        id: 'puja-pin-2',
        title: 'Modern Wooden Mandir for Home with Wall Mounted Floating Console & Diya Tray',
        dimensions: 'Size: 6x8 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹1.35 Lakhs',
        image: '/images/puja-room/puja-2.jpg',
        likesCount: 460
      },
{
        id: 'puja-pin-3',
        title: 'Serene Corian Backlit Gayatri Mantra Mandir Sanctum with Golden Accents',
        dimensions: 'Size: 7x9 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.4 Lakhs',
        image: '/images/puja-room/puja-3.jpg',
        likesCount: 610
      },
{
        id: 'puja-pin-4',
        title: 'Sacred White Marble Temple Alcove with Ambient Halo & Brass Inlay Pillars',
        dimensions: 'Size: 6x8 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹1.95 Lakhs',
        image: '/images/puja-room/puja-4.jpg',
        likesCount: 490
      },
{
        id: 'puja-pin-5',
        title: 'Compact Apartment Pooja Unit with Laser-Cut Foldable Jaali Doors',
        dimensions: 'Size: 4x6 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹95,000',
        image: '/images/puja-room/puja-5.jpg',
        likesCount: 380
      },
{
        id: 'puja-pin-6',
        title: 'Warm Teakwood Fluted Puja Alcove with Hanging Solid Brass Bells',
        dimensions: 'Size: 6x7 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹1.65 Lakhs',
        image: '/images/puja-room/puja-6.jpg',
        likesCount: 440
      },
{
        id: 'puja-pin-7',
        title: 'Modern Minimalist Floating Mandir with Warm Perimeter Cove Glow',
        dimensions: 'Size: 5x6 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹88,000',
        image: '/images/puja-room/puja-7.jpg',
        likesCount: 360
      },
{
        id: 'puja-pin-8',
        title: 'Heritage Teak Carved Temple with Handcrafted Shikhar & Gold Leaf Highlights',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.2 Lakhs',
        image: '/images/puja-room/puja-8.jpg',
        likesCount: 570
      },
{
        id: 'puja-pin-9',
        title: 'Contemporary Glass & Wood Divine Sanctuary with Toughened Fluted Shutters',
        dimensions: 'Size: 7x9 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹1.8 Lakhs',
        image: '/images/puja-room/puja-9.jpg',
        likesCount: 430
      },
{
        id: 'puja-pin-10',
        title: 'Bespoke Statuario Marble Mandir with CNC Laser Sacred Mandala Backdrop',
        dimensions: 'Size: 7x8 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹2.2 Lakhs',
        image: '/images/puja-room/puja-10.jpg',
        likesCount: 510
      },
{
        id: 'puja-pin-11',
        title: 'Urban Chic Compact Corner Mandir with Pull-Out Bhog Tray & Incense Drawer',
        dimensions: 'Size: 4x5 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹75,000',
        image: '/images/puja-room/puja-11.jpg',
        likesCount: 320
      },
{
        id: 'puja-pin-12',
        title: 'Floor-To-Ceiling Teak Wood Sanctum with Intricate Brass Lattice Insets',
        dimensions: 'Size: 8x11 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.6 Lakhs',
        image: '/images/puja-room/puja-12.jpg',
        likesCount: 640
      },
{
        id: 'puja-pin-13',
        title: 'Minimalist Monolithic Corian Temple with Seamless Zero-Joint Surface',
        dimensions: 'Size: 5x7 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Luxury'],
        priceEst: '₹1.45 Lakhs',
        image: '/images/puja-room/puja-13.jpg',
        likesCount: 410
      },
{
        id: 'puja-pin-14',
        title: 'Vedic North-East Ishanya Mandir Unit with Antique Brass Gopuram Finishes',
        dimensions: 'Size: 6x9 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹1.9 Lakhs',
        image: '/images/puja-room/puja-14.jpg',
        likesCount: 480
      },
{
        id: 'puja-pin-15',
        title: 'Warm Euro Oak Mandir with Fluted Side Panels & Concealed LED Downlights',
        dimensions: 'Size: 5x8 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹1.25 Lakhs',
        image: '/images/puja-room/puja-15.jpg',
        likesCount: 395
      },
{
        id: 'puja-pin-16',
        title: 'Grand Villa Pooja Room with Carved Pillar Threshold & Marble Inlay Floor',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.5 Lakhs',
        image: '/images/puja-room/puja-16.jpg',
        likesCount: 690
      },
{
        id: 'puja-pin-17',
        title: 'Contemporary Acrylic & Teak Wood Prayer Niche with Backlit Radha Krishna',
        dimensions: 'Size: 6x7 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹1.5 Lakhs',
        image: '/images/puja-room/puja-17.jpg',
        likesCount: 425
      },
{
        id: 'puja-pin-18',
        title: 'Minimalist Japanese-Inspired Zen Pooja Space with Natural Stone Pedestals',
        dimensions: 'Size: 5x7 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.1 Lakhs',
        image: '/images/puja-room/puja-18.jpg',
        likesCount: 350
      },
{
        id: 'puja-pin-19',
        title: 'Boutique Apartment Mandir with Slide-In Diya Platform & Agarbatti Storage',
        dimensions: 'Size: 4x6 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹82,000',
        image: '/images/puja-room/puja-19.jpg',
        likesCount: 310
      },
{
        id: 'puja-pin-20',
        title: 'Luxury Gold Leafed Temple with Tiered Idol Steps & Velvet Backdrop',
        dimensions: 'Size: 7x9 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.8 Lakhs',
        image: '/images/puja-room/puja-20.jpg',
        likesCount: 560
      },
{
        id: 'puja-pin-21',
        title: 'Sleek Backlit Onyx Stone Pooja Niche with Warm Amber Lighting Effect',
        dimensions: 'Size: 6x8 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹2.1 Lakhs',
        image: '/images/puja-room/puja-21.jpg',
        likesCount: 530
      },
{
        id: 'puja-pin-22',
        title: 'Traditional Rosewood Finished Mandir with Brass Bells & Diya Holders',
        dimensions: 'Size: 6x8 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹1.75 Lakhs',
        image: '/images/puja-room/puja-22.jpg',
        likesCount: 415
      },
{
        id: 'puja-pin-23',
        title: 'Modern Wall-Hung Pooja Unit with Intricate Sun Ray Laser Geometry',
        dimensions: 'Size: 5x6 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹92,000',
        image: '/images/puja-room/puja-23.jpg',
        likesCount: 370
      },
{
        id: 'puja-pin-24',
        title: 'Architectural Pooja Sanctum with Smoked Glass Doors & Teak Frame',
        dimensions: 'Size: 7x9 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹2.05 Lakhs',
        image: '/images/puja-room/puja-24.jpg',
        likesCount: 460
      },
{
        id: 'puja-pin-25',
        title: 'Pure White Sintered Stone Mandir with Integrated Water-Resistant Diya Slab',
        dimensions: 'Size: 6x7 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Luxury'],
        priceEst: '₹1.6 Lakhs',
        image: '/images/puja-room/puja-25.jpg',
        likesCount: 440
      },
{
        id: 'puja-pin-26',
        title: 'Space-Saving Floating Apartment Mandir with Push-to-Open Puja Drawers',
        dimensions: 'Size: 4x5 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹78,000',
        image: '/images/puja-room/puja-26.jpg',
        likesCount: 300
      },
{
        id: 'puja-pin-27',
        title: 'Sacred Fluted Teak Wall Mandir with Solid Brass Lotus Mandala Backdrop',
        dimensions: 'Size: 6x8 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.35 Lakhs',
        image: '/images/puja-room/puja-27.jpg',
        likesCount: 520
      },
{
        id: 'puja-pin-28',
        title: 'Modern Minimalist Floating Shrine with Concealed Low-Heat LED Driver',
        dimensions: 'Size: 5x6 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹85,000',
        image: '/images/puja-room/puja-28.jpg',
        likesCount: 340
      },
{
        id: 'puja-pin-29',
        title: 'Grand Classical Heritage Mandir Suite with Hand-Carved Teakwood Columns',
        dimensions: 'Size: 9x12 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹4.2 Lakhs',
        image: '/images/puja-room/puja-29.jpg',
        likesCount: 670
      }
    ],
    subCategories: [
      {
        id: 'corian-mandir',
        name: 'Backlit Corian Mandir Sanctums',
        tag: 'Contemporary Spiritual Glow',
        priceRange: '₹85,000 – ₹2.5L',
        description: 'Seamless fire-retardant Corian stone backdrops with custom laser-carved sacred mantras illuminated with warm LED backlight.',
        heroImage: '/images/puja-room/puja-3.jpg',
        galleryImages: [
          '/images/puja-room/puja-3.jpg',
          '/images/puja-room/puja-10.jpg',
          '/images/puja-room/puja-13.jpg',
          '/images/puja-room/puja-25.jpg',
        ],
        features: ['Seamless Zero-Joint Solid Surface', 'Fire-Retardant & Easy Oil Wipe Clean', 'Heavy-Duty Concealed Agarbatti Drawer'],
        popularFinishes: ['Pure Glacier White Corian', 'Backlit Amber LED', 'Solid Teakwood Trim'],
      },
      {
        id: 'teakwood-mandir',
        name: 'Heritage Teakwood Carved Temples',
        tag: 'Traditional Sacred Architecture',
        priceRange: '₹1.1L – ₹3.2L',
        description: 'Grade-A CP Teakwood mandir structures featuring hand-carved gopuram crowns, solid brass hanging bells, and brass leafing.',
        heroImage: '/images/puja-room/puja-8.jpg',
        galleryImages: [
          '/images/puja-room/puja-8.jpg',
          '/images/puja-room/puja-12.jpg',
          '/images/puja-room/puja-22.jpg',
          '/images/puja-room/puja-29.jpg',
        ],
        features: ['Anti-Tarnish Solid Brass Bells', 'Diya Pull-Out Slider Tray with Metal Top', 'Vastu-Calibrated Shelf Heights'],
        popularFinishes: ['Natural Honey Teak', 'Antique Gold Leafing', 'Rosewood Polish'],
      },
      {
        id: 'floating-mandir',
        name: 'Modern Compact Wall-Mounted Shrines',
        tag: 'Space-Optimized Devotion',
        priceRange: '₹65,000 – ₹1.5L',
        description: 'Floating space-saving mandirs with laser-cut om screens, pull-out bhog trays, and soft cove illumination for modern apartments.',
        heroImage: '/images/puja-room/puja-1.jpg',
        galleryImages: [
          '/images/puja-room/puja-1.jpg',
          '/images/puja-room/puja-2.jpg',
          '/images/puja-room/puja-5.jpg',
          '/images/puja-room/puja-26.jpg',
        ],
        features: ['Compact Apartment Footprint', 'Concealed Cable Raceways', 'Push-to-Open Storage Drawers'],
        popularFinishes: ['Warm Oak & White PU', 'Gold Leaf Accents', 'Frost Glass'],
      }
    ],
    seoGuide: {
      overviewTitle: "Complete Guide to Vastu-Compliant Mandirs & Sacred Home Sanctums",
      overviewText: "A pooja room should radiate peace, divine energy, and clean ergonomics. Learn how Spiritual Home Solutions integrates Vastu Ishanya (North-East) alignments with fire-retardant solid surfaces and handcrafted teakwood.",
      tableHeaders: ['Mandir Type / Component', 'Estimated Price Range', 'Material Grade', 'Key Performance Feature'],
      tableRows: [
        {
          material: 'Seamless Backlit Corian Mandir Wall',
          pricePerSqft: '₹1,400 – ₹3,200 / sq.ft',
          durability: 'Non-Porous Fire-Retardant Solid Surface',
          bestFor: 'Laser-Cut Gayatri Mantra & Easy Oil/Ghee Wipe Clean'
        },
        {
          material: 'Handcrafted CP Teakwood Heritage Temple',
          pricePerSqft: '₹1,800 – ₹4,200 / sq.ft',
          durability: 'Grade-A Solid CP Teak + Brass Fittings',
          bestFor: 'Traditional Carved Gopuram Crowns & Solid Brass Bells'
        },
        {
          material: 'Wall-Hung Floating Apartment Mandir',
          pricePerSqft: '₹45,000 – ₹1.2L / unit',
          durability: 'Commercial BWP Plywood + High-Gloss PU',
          bestFor: 'Compact Apartments & Pull-Out Diya/Bhog Trays'
        },
        {
          material: 'Diya Slider Drawer with Stainless Metal Top',
          pricePerSqft: '₹8,500 – ₹18,000 / unit',
          durability: 'Fire-Safe Metal Top + Soft-Close Slides',
          bestFor: 'Safe Diya Lighting with Zero Wood Burn Risk'
        }
      ]
    },
    faqs: [
      {
        q: 'Are your pooja room designs compliant with Vastu Shastra?',
        a: 'Yes, our architects calibrate all pooja units according to north-east (Ishanya) Vastu principles with proper idol elevation, east-facing prayer orientation, and diya clearances.',
      },
      {
        q: 'How do you prevent oil, ghee, and soot stains on the mandir background?',
        a: 'We use non-porous Corian solid surfaces and sintered stone ledges with fire-retardant nano coatings, allowing oil drips and soot to be wiped clean with a damp cloth in seconds.',
      },
      {
        q: 'Is it safe to light oil diyas inside a wooden mandir unit?',
        a: 'Every mandir we build includes a pull-out slide tray topped with heat-resistant tempered glass or brushed stainless steel, ensuring zero heat transfer to surrounding wood.',
      }
    ],
  },
  {
    slug: 'balcony',
    title: 'Balcony & Outdoor Lounge Designs',
    shortTitle: 'Balconies',
    tagline: 'WPC Composite Decking • Rooftop Pergolas • Luxury Outdoor Lounges',
    description: 'Transform your outdoor balcony and open terrace into a serene green sanctuary and evening relaxation lounge. Crafted with 100% all-weather composite decking, UV-resistant vertical planters, ambient waterproof LED lighting, hanging rattan swings, and custom cocktail coffee counters.',
    heroImage: '/images/balcony/balcony-1-luxury-armchair-lounge.jpg',
    startingPrice: 'From ₹65,000',
    filterTags: [
      'All Designs',
      'Minimalist',
      'Contemporary',
      'Luxury'
    ],
    previewImages: [
      {
        title: 'Luxury Velvet Armchair Balcony Lounge',
        subTitle: 'Frameless Glass Railing & City Views',
        image: '/images/balcony/balcony-1-luxury-armchair-lounge.jpg',
      },
      {
        title: 'Rooftop Pergola Lounge with Daybed',
        subTitle: 'Dark Wood Louvers & Ambient Glow',
        image: '/images/balcony/balcony-4-rooftop-pergola-terrace.jpg',
      },
      {
        title: 'Skyline View Balcony with Hanging Swing',
        subTitle: 'Rattan Cane Drop & Backlit Greens',
        image: '/images/balcony/balcony-5-luxury-hanging-swing.jpg',
      },
      {
        title: 'Futuristic Curved Balcony Lounge',
        subTitle: 'Sculptural Seating & Sunset Vista',
        image: '/images/balcony/balcony-8-futuristic-curved-balcony.jpg',
      },
    ],
    trendingItems: [
      {
        id: 'bal-trend-1',
        title: 'Luxury Velvet Armchair Balcony Lounge with Frameless Glass Railing',
        dimensions: 'Size: 6x14 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹1.45 Lakhs',
        image: '/images/balcony/balcony-1-luxury-armchair-lounge.jpg',
        isTrending: true,
        likesCount: 680
      },
      {
        id: 'bal-trend-2',
        title: 'Rooftop Terrace Lounge with Dark Wood Pergola & Outdoor Daybed',
        dimensions: 'Size: 10x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.20 Lakhs',
        image: '/images/balcony/balcony-4-rooftop-pergola-terrace.jpg',
        isTrending: true,
        likesCount: 890
      },
      {
        id: 'bal-trend-3',
        title: 'Skyline View Balcony with Hanging Rattan Swing & Ambient Backlighting',
        dimensions: 'Size: 6x12 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹1.30 Lakhs',
        image: '/images/balcony/balcony-5-luxury-hanging-swing.jpg',
        isTrending: true,
        likesCount: 750
      },
      {
        id: 'bal-trend-4',
        title: 'Futuristic Curved Balcony Lounge with Sculptural Seating & Horizon View',
        dimensions: 'Size: 8x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.10 Lakhs',
        image: '/images/balcony/balcony-8-futuristic-curved-balcony.jpg',
        isTrending: true,
        likesCount: 820
      }
    ],
    lookbookItems: [
      {
        id: 'bal-grid-1',
        title: 'Luxury Velvet Armchair Balcony Lounge with Frameless Glass Railing',
        dimensions: 'Size: 6x14 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹1.45 Lakhs',
        image: '/images/balcony/balcony-1-luxury-armchair-lounge.jpg',
        likesCount: 680
      },
      {
        id: 'bal-grid-2',
        title: 'Verdant Garden Balcony Oasis with Tropical Planters & Teak Deck',
        dimensions: 'Size: 6x12 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹1.15 Lakhs',
        image: '/images/balcony/balcony-2-garden-apartment-oasis.jpg',
        likesCount: 540
      },
      {
        id: 'bal-grid-3',
        title: 'Cozy Bohemian Balcony with Floor Cushions & Warm String Lights',
        dimensions: 'Size: 4x10 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹68,000',
        image: '/images/balcony/balcony-3-cozy-small-balcony.jpg',
        likesCount: 610
      },
      {
        id: 'bal-grid-4',
        title: 'Rooftop Terrace Lounge with Dark Wood Pergola & Outdoor Daybed',
        dimensions: 'Size: 10x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.20 Lakhs',
        image: '/images/balcony/balcony-4-rooftop-pergola-terrace.jpg',
        likesCount: 890
      },
      {
        id: 'bal-grid-5',
        title: 'Skyline View Balcony with Hanging Rattan Swing & Ambient Backlighting',
        dimensions: 'Size: 6x12 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹1.30 Lakhs',
        image: '/images/balcony/balcony-5-luxury-hanging-swing.jpg',
        likesCount: 750
      },
      {
        id: 'bal-grid-6',
        title: 'Contemporary Minimalist Patio Deck with Recessed Warm LED Strips',
        dimensions: 'Size: 7x14 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.05 Lakhs',
        image: '/images/balcony/balcony-6-modern-deck-patio.jpg',
        likesCount: 490
      },
      {
        id: 'bal-grid-7',
        title: 'All-Weather Deck Lounge with Built-In Sofa & Planter Boxes',
        dimensions: 'Size: 8x15 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹1.60 Lakhs',
        image: '/images/balcony/balcony-7-deck-couch-lounge.jpg',
        likesCount: 570
      },
      {
        id: 'bal-grid-8',
        title: 'Futuristic Curved Balcony Lounge with Sculptural Seating & Horizon View',
        dimensions: 'Size: 8x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.10 Lakhs',
        image: '/images/balcony/balcony-8-futuristic-curved-balcony.jpg',
        likesCount: 820
      },
      {
        id: 'bal-grid-9',
        title: 'Luxury Minimalist Balcony Retreat with Statement Bio-Planters',
        dimensions: 'Size: 5x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Luxury'],
        priceEst: '₹95,000',
        image: '/images/balcony/balcony-9-minimalist-green-oasis.jpg',
        likesCount: 630
      },
      {
        id: 'bal-grid-10',
        title: 'Square Balcony Coffee Lounge with Weatherproof Wood Slat Ceiling',
        dimensions: 'Size: 6x8 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹88,000',
        image: '/images/balcony/balcony-10-wood-ceiling-square-balcony.jpg',
        likesCount: 510
      },
      {
        id: 'bal-grid-11',
        title: 'Living Room Extended Balcony with Teak Bar Counter & Stools',
        dimensions: 'Size: 5x14 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹1.20 Lakhs',
        image: '/images/balcony/balcony-11-living-extended-balcony.jpg',
        likesCount: 580
      },
      {
        id: 'bal-grid-12',
        title: 'Monochrome Geometric Tile Balcony with Glass Railing & City Views',
        dimensions: 'Size: 6x10 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹92,000',
        image: '/images/balcony/balcony-12-monochrome-tile-balcony.jpg',
        likesCount: 640
      }
    ],
    subCategories: [
      {
        id: 'wpc-decking',
        name: 'Weatherproof WPC Deck Flooring',
        tag: 'Anti-Termite & Anti-Rot',
        priceRange: '₹350 – ₹650 / sq.ft',
        description: 'Composite wood tiles and interlocking planks resistant to direct monsoons, heat warping, and heavy UV exposure.',
        heroImage: '/images/balcony/balcony-1-luxury-armchair-lounge.jpg',
        galleryImages: [
          '/images/balcony/balcony-1-luxury-armchair-lounge.jpg',
          '/images/balcony/balcony-6-modern-deck-patio.jpg',
        ],
        features: ['Zero Water Absorption & Non-Slip Grid', 'Natural Wood Grain Texture', 'Hidden Clip-Fastener Subframe'],
        popularFinishes: ['Teak Honey Brown', 'Charcoal Grey', 'Smoked Walnut'],
      },
      {
        id: 'vertical-garden',
        name: 'Vertical Green Walls & Bio-Louvers',
        tag: 'Automated Oxygen Oasis',
        priceRange: '₹450 – ₹850 / sq.ft',
        description: 'Living wall planter systems with built-in drip irrigation and UV-treated geotextile moisture membranes.',
        heroImage: '/images/balcony/balcony-2-garden-apartment-oasis.jpg',
        galleryImages: [
          '/images/balcony/balcony-2-garden-apartment-oasis.jpg',
          '/images/balcony/balcony-9-minimalist-green-oasis.jpg',
        ],
        features: ['Automated Timer Drip Emitter', 'Air-Purifying Outdoor Flora', 'Zero Wall Seepage Barrier'],
        popularFinishes: ['Fern & Pothos Bio-Wall', 'Herbal Kitchen Planter', 'Faux-Botanical UV Grid'],
      }
    ],
    seoGuide: {
      overviewTitle: "Complete Guide to Balcony Transformations & Outdoor Decking",
      overviewText: "Turn underutilized balcony spaces into cozy open-air retreats. Learn how composite decking, weather-sealed electricals, and vertical foliage optimize space without compromising structural drainage.",
      tableHeaders: ['Balcony Element', 'Estimated Price Range', 'Material Grade', 'Key Performance Feature'],
      tableRows: [
        {
          material: 'WPC Outdoor Decking Planks',
          pricePerSqft: '₹380 – ₹650 / sq.ft',
          durability: '15+ Years (Monsoon & UV Proof)',
          bestFor: 'Balcony Floor Elevation & Zero-Maintenance Decking'
        },
        {
          material: 'Vertical Green Wall with Drip System',
          pricePerSqft: '₹450 – ₹850 / sq.ft',
          durability: 'UV-Stabilized Geotextile System',
          bestFor: 'Compact Balconies & Aesthetic Privacy Screening'
        },
        {
          material: 'Granite / Teak Railing Bar Counter',
          pricePerSqft: '₹12,000 – ₹28,000 / unit',
          durability: 'Rust-Proof SS-304 / BWP Marine Ply',
          bestFor: 'Morning Coffee Ledge & Evening Entertainment'
        }
      ]
    },
    faqs: [
      {
        q: 'Will water accumulate under the WPC decking during heavy monsoons?',
        a: 'No. Our decking is installed on elevated sub-frame pedestals with self-draining channels, allowing rainwater to flow straight into the floor trap without pooling.',
      },
      {
        q: 'How are electrical lights and power points protected against outdoor weather?',
        a: 'We use IP67 water-tight junction boxes, concealed silicone conduits, and weatherproof silicone rubber switches rated for direct external rainfall.',
      }
    ],
  },
  {
    slug: 'home-office',
    title: 'Modern Home Office & Study Designs',
    shortTitle: 'Home Offices',
    tagline: 'Ergonomic Workstations • Acoustic Soundproof Paneling • Integrated Bookshelves & Cable Trays',
    description: 'Elevate your daily productivity, focus, and video conferencing with bespoke home office interiors. Featuring custom executive desks with wireless charging grommets, acoustic fluted wall louvers, floating open bookshelves, and glare-free video call lighting.',
    heroImage: '/images/home-office/office-17.jpg',
    startingPrice: 'From ₹85,000',
    filterTags: [
      'All Designs',
      'Minimalist',
      'Contemporary',
      'Luxury'
    ],
    previewImages: [
      {
        title: 'Modern Luxury Presidential Executive Suite',
        subTitle: 'Backlit Onyx Marble & Custom Library',
        image: '/images/home-office/office-17.jpg',
      },
      {
        title: 'Luxury Garden Office with Glass Framing',
        subTitle: 'Timber Louvers & Natural Daylight',
        image: '/images/home-office/office-18.jpg',
      },
      {
        title: 'Ergonomic Dual-Screen WFH Station',
        subTitle: 'Acoustic Felt Wall & Wireless Lift Desk',
        image: '/images/home-office/office-4.jpg',
      },
      {
        title: 'Moody Smoked Oak Executive Office',
        subTitle: 'Warm Coves & Fluted Paneling',
        image: '/images/home-office/office-14.jpg',
      },
    ],
    trendingItems: [
      {
        id: 'off-trend-1',
        title: 'Modern Luxury Presidential Home Office with Marble Wall & Library',
        dimensions: 'Size: 14x20 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.40 Lakhs',
        image: '/images/home-office/office-17.jpg',
        isTrending: true,
        likesCount: 920
      },
      {
        id: 'off-trend-2',
        title: 'Luxury Garden Glass Office Pod with Panoramic Timber Framing',
        dimensions: 'Size: 12x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.80 Lakhs',
        image: '/images/home-office/office-18.jpg',
        isTrending: true,
        likesCount: 880
      },
      {
        id: 'off-trend-3',
        title: 'Moody Dark Wood Executive Office with Warm Accent Lighting',
        dimensions: 'Size: 12x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.65 Lakhs',
        image: '/images/home-office/office-14.jpg',
        isTrending: true,
        likesCount: 790
      },
      {
        id: 'off-trend-4',
        title: 'Ultra-Clean Ergonomic WFH Desk Suite with Dual Monitor Mount',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.45 Lakhs',
        image: '/images/home-office/office-4.jpg',
        isTrending: true,
        likesCount: 840
      }
    ],
    lookbookItems: [
      {
        id: 'off-grid-1',
        title: 'Executive Glass & Wood Cabin Workstation with Fluted Wall',
        dimensions: 'Size: 12x14 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.15 Lakhs',
        image: '/images/home-office/office-1.jpg',
        likesCount: 620
      },
      {
        id: 'off-grid-2',
        title: 'Minimalist Floating Study Desk with Concealed Cable Trench',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹95,000',
        image: '/images/home-office/office-2.jpg',
        likesCount: 510
      },
      {
        id: 'off-grid-3',
        title: 'Artisanal Open Shelf Study Nook with Curved Accent Mirror',
        dimensions: 'Size: 9x11 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹1.25 Lakhs',
        image: '/images/home-office/office-3.jpg',
        likesCount: 580
      },
      {
        id: 'off-grid-4',
        title: 'Ultra-Clean Ergonomic WFH Desk Suite with Dual Monitor Mount',
        dimensions: 'Size: 10x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.45 Lakhs',
        image: '/images/home-office/office-4.jpg',
        likesCount: 840
      },
      {
        id: 'off-grid-5',
        title: 'Contemporary Computer Desk with Geometric Wall Racks',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹1.10 Lakhs',
        image: '/images/home-office/office-5.jpg',
        likesCount: 460
      },
      {
        id: 'off-grid-6',
        title: 'Compact Home Office with Floor-to-Ceiling Storage Wall',
        dimensions: 'Size: 7x10 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹1.35 Lakhs',
        image: '/images/home-office/office-6.jpg',
        likesCount: 490
      },
      {
        id: 'off-grid-7',
        title: 'Scandinavian Birch Study Desk with Pegboard Organization',
        dimensions: 'Size: 8x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹88,000',
        image: '/images/home-office/office-7.jpg',
        likesCount: 530
      },
      {
        id: 'off-grid-8',
        title: 'Modern Cozy Alcove Workstation with Backlit Slat Wall',
        dimensions: 'Size: 6x8 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹75,000',
        image: '/images/home-office/office-8.jpg',
        likesCount: 670
      },
      {
        id: 'off-grid-9',
        title: 'Architectural Executive Desk with Cantilevered Marble Top',
        dimensions: 'Size: 14x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.80 Lakhs',
        image: '/images/home-office/office-9.jpg',
        likesCount: 730
      },
      {
        id: 'off-grid-10',
        title: 'Warm Neutral Home Office Lounge with Custom Daybed & Library',
        dimensions: 'Size: 12x15 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Luxury'],
        priceEst: '₹2.10 Lakhs',
        image: '/images/home-office/office-10.jpg',
        likesCount: 650
      },
      {
        id: 'off-grid-11',
        title: 'Bespoke Teak Veneer Study Suite with Linear LED Inset',
        dimensions: 'Size: 10x13 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Minimalist'],
        priceEst: '₹1.70 Lakhs',
        image: '/images/home-office/office-11.jpg',
        likesCount: 590
      },
      {
        id: 'off-grid-12',
        title: 'Sleek Urban Small-Space Study with Fluted Glass Partitions',
        dimensions: 'Size: 8x10 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Luxury'],
        priceEst: '₹1.55 Lakhs',
        image: '/images/home-office/office-12.jpg',
        likesCount: 710
      },
      {
        id: 'off-grid-13',
        title: 'Bright Creative Studio Workstation with Floating Racks',
        dimensions: 'Size: 11x14 feet',
        styleTag: 'Contemporary',
        tags: ['Contemporary', 'Minimalist'],
        priceEst: '₹1.40 Lakhs',
        image: '/images/home-office/office-13.jpg',
        likesCount: 540
      },
      {
        id: 'off-grid-14',
        title: 'Moody Dark Wood Executive Office with Warm Accent Lighting',
        dimensions: 'Size: 12x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.65 Lakhs',
        image: '/images/home-office/office-14.jpg',
        likesCount: 790
      },
      {
        id: 'off-grid-15',
        title: 'Modern Dual-Zone Home Workspace with Center Filing Island',
        dimensions: 'Size: 12x18 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹2.45 Lakhs',
        image: '/images/home-office/office-15.jpg',
        likesCount: 680
      },
      {
        id: 'off-grid-16',
        title: 'Japandi Zen Study Suite with Low-Profile Shelving & Natural Ash',
        dimensions: 'Size: 9x12 feet',
        styleTag: 'Minimalist',
        tags: ['Minimalist', 'Contemporary'],
        priceEst: '₹1.60 Lakhs',
        image: '/images/home-office/office-16.jpg',
        likesCount: 760
      },
      {
        id: 'off-grid-17',
        title: 'Modern Luxury Presidential Home Office with Marble Wall & Fireplace',
        dimensions: 'Size: 14x20 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.40 Lakhs',
        image: '/images/home-office/office-17.jpg',
        likesCount: 920
      },
      {
        id: 'off-grid-18',
        title: 'Luxury Garden Glass Office Pod with Panoramic Timber Framing',
        dimensions: 'Size: 12x16 feet',
        styleTag: 'Luxury',
        tags: ['Luxury', 'Contemporary'],
        priceEst: '₹3.80 Lakhs',
        image: '/images/home-office/office-18.jpg',
        likesCount: 880
      }
    ],
    subCategories: [
      {
        id: 'executive-desk',
        name: 'Custom Executive Workstations',
        tag: 'Ergonomic Precision',
        priceRange: '₹45,000 – ₹1.2L',
        description: 'Bespoke hardwood and high-pressure laminate desks featuring wire management raceways and soft-close storage pedestals.',
        heroImage: '/images/home-office/office-1.jpg',
        galleryImages: [
          '/images/home-office/office-1.jpg',
          '/images/home-office/office-9.jpg',
        ],
        features: ['Flush Wireless Charging Grommets', 'Heavy-Duty Under-Desk Cable Tray', 'Anti-Fingerprint Matte Laminates'],
        popularFinishes: ['Euro Walnut', 'Matte Black Acrylic', 'Natural Birch Ply'],
      },
      {
        id: 'bookshelf-wall',
        name: 'Integrated Library & Storage Walls',
        tag: 'Floor-to-Ceiling Storage',
        priceRange: '₹60,000 – ₹1.8L',
        description: 'Modular display and file storage walls with LED strip shelf highlights and tinted glass shutters.',
        heroImage: '/images/home-office/office-17.jpg',
        galleryImages: [
          '/images/home-office/office-17.jpg',
          '/images/home-office/office-10.jpg',
        ],
        features: ['Reinforced Sag-Proof Shelves', 'Concealed Lockable File Drawers', 'Integrated Warm LED Shelf Strips'],
        popularFinishes: ['Smoked Oak Veneer', 'Fluted Glass Doors', 'Brushed Brass Knobs'],
      }
    ],
    seoGuide: {
      overviewTitle: "Complete Guide to Ergonomic Home Office & Study Room Design",
      overviewText: "A productive workspace balances posture ergonomics, acoustic isolation, and distraction-free organization. Learn how Spiritual Home Solutions optimizes work-from-home setups for modern professionals.",
      tableHeaders: ['Workstation Component', 'Estimated Price Range', 'Material Grade', 'Key Performance Feature'],
      tableRows: [
        {
          material: 'Custom Ergonomic Executive Desk',
          pricePerSqft: '₹35,000 – ₹75,000',
          durability: 'Commercial BWP Plywood + High-Pressure Laminate',
          bestFor: 'Heavy Dual-Monitor Arms & Integrated Wire Raceways'
        },
        {
          material: 'Acoustic Sound-Dampening Fluted Wall',
          pricePerSqft: '₹320 – ₹580 / sq.ft',
          durability: 'High-Density Acoustic PET Felt + Veneer Slats',
          bestFor: 'Echo-Free Zoom Video Conferences & Quiet Concentration'
        },
        {
          material: 'Modular Bookshelf & Filing Tower',
          pricePerSqft: '₹1,200 – ₹2,400 / sq.ft',
          durability: 'Heavy-Duty 18mm Marine Core + Glass Fronts',
          bestFor: 'Organized Document Storage & Artifact Display'
        }
      ]
    },
    faqs: [
      {
        q: 'How do you handle messy cables, monitor power bricks, and chargers?',
        a: 'We engineer concealed under-desk steel raceways with desktop pop-up grommets and wireless charging pads, keeping all messy wires 100% hidden from view.',
      },
      {
        q: 'Can a home office be designed in a small compact bedroom corner?',
        a: 'Yes! We create bespoke cantilevered floating desks with vertical wall shelves that fit in as little as a 4x5 foot corner without crowding the room.',
      }
    ],
  }
];
