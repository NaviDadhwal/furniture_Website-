import { FAQItem, ProjectCaseStudy, PropertyType, ReviewItem, RoomArea, StudioLocation } from '../types';

export const CITIES = [
  'Bangalore',
  'Mumbai',
  'Pune',
  'Delhi NCR',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Ahmedabad'
];

export const PROPERTY_TYPES: { id: PropertyType; label: string; desc: string; baseAreaSqft: number }[] = [
  { id: '1 BHK', label: '1 BHK', desc: 'Compact & Functional Luxury', baseAreaSqft: 650 },
  { id: '2 BHK', label: '2 BHK', desc: 'Modern Family Living', baseAreaSqft: 1050 },
  { id: '3 BHK', label: '3 BHK', desc: 'Spacious & Sophisticated', baseAreaSqft: 1600 },
  { id: '4 BHK', label: '4 BHK', desc: 'Grand Living & Master Suites', baseAreaSqft: 2400 },
  { id: 'Villa', label: 'Luxury Villa', desc: 'Bespoke Architectural Masterpiece', baseAreaSqft: 3800 }
];

export const ROOM_AREAS: { id: RoomArea; label: string; icon: string; desc: string }[] = [
  { id: 'Living Room', label: 'Living Room', icon: 'Armchair', desc: 'TV unit, sofa wall, false ceiling & accent lighting' },
  { id: 'Modular Kitchen', label: 'Modular Kitchen', icon: 'Utensils', desc: 'Acrylic/PU finish, tandem boxes, soft-close hardware' },
  { id: 'Master Bedroom', label: 'Master Bedroom', icon: 'BedDouble', desc: 'Floor-to-ceiling wardrobe, bed back paneling & vanity' },
  { id: 'Bedroom 2', label: 'Guest / Bed 2', icon: 'Bed', desc: 'Sliding wardrobe, study ledge & storage' },
  { id: 'Bedroom 3', label: 'Kids / Bed 3', icon: 'Sparkles', desc: 'Playful themes, bunk/platform beds & library' },
  { id: 'Dining Area', label: 'Dining Area', icon: 'Coffee', desc: 'Crockery unit, dining wall paneling & chandelier' },
  { id: 'Pooja Unit', label: 'Pooja Mandir', icon: 'Flame', desc: 'Artisan jali work, brass inlays & backlit marble' },
  { id: 'Balcony', label: 'Balcony Deck', icon: 'Sun', desc: 'Weatherproof deck flooring, vertical greens & bar ledge' },
  { id: 'Foyer', label: 'Entrance Foyer', icon: 'DoorOpen', desc: 'Shoe console, mirror wall & welcoming ambient glow' },
  { id: 'Bathrooms', label: 'Vanities & Baths', icon: 'Bath', desc: 'Quartz vanity, anti-fog mirror & shower partition' }
];

export const LUXURY_TIERS = [
  {
    id: 'Essentials',
    title: 'Essentials',
    tagline: 'Smart, Durable & Modern',
    multiplier: 1.0,
    priceNote: 'Starting ~₹4.5L (2BHK)',
    features: [
      'Commercial MR-grade plywood with 1mm laminate',
      'Hettich / Hafele basic soft-close channels',
      'Matte / Textured laminate finishes',
      'Standard ambient LED false ceiling',
      '5-Year Material Warranty'
    ]
  },
  {
    id: 'Luxury',
    title: 'Luxury',
    tagline: 'Premium Finishes & Designer Hardware',
    multiplier: 1.45,
    popular: true,
    priceNote: 'Starting ~₹7.5L (2BHK)',
    features: [
      'BWP Marine-grade 710 waterproof plywood',
      'High-gloss Acrylic & PU seamless shutters',
      'Blum / Grass concealed German hardware',
      'Profile lighting & magnetic track lights',
      'Fluted charcoal wall panels & stone accents',
      '5-Year Comprehensive Warranty'
    ]
  },
  {
    id: 'Ultra Luxury',
    title: 'Ultra Luxury',
    tagline: 'Bespoke Italian Veneer & Automation',
    multiplier: 2.1,
    priceNote: 'Starting ~₹14L+ (3BHK/Villa)',
    features: [
      'Natural Italian wood veneers & exotic marble inlays',
      'Motorized touch-to-open Blum Aventos systems',
      'Full Smart Home IoT lighting & blind automation',
      'Custom brushed gold / champagne PVD metal profiles',
      'Bespoke architectural furniture & artisan artifacts',
      'Lifetime Dedicated Concierge Maintenance'
    ]
  }
];

export const BRAND_PARTNERS = [
  { name: 'Hettich', category: 'German Hardware & Fittings', logoText: 'Hettich' },
  { name: 'Häfele', category: 'Architectural Hardware', logoText: 'HÄFELE' },
  { name: 'Blum', category: 'Premium Motion Systems', logoText: 'blum' },
  { name: 'Saint-Gobain', category: 'Fluted & Tinted Glass', logoText: 'SAINT-GOBAIN' },
  { name: 'Asian Paints', category: 'PU & Royal Finishes', logoText: 'asianpaints' },
  { name: 'Philips', category: 'Smart Architectural Lighting', logoText: 'PHILIPS' },
  { name: 'Greenply', category: 'Certified Marine Plywood', logoText: 'GREENPLY' },
  { name: 'CenturyPly', category: 'ViroKill Protected Ply', logoText: 'CENTURYPLY' },
  { name: 'Bosch', category: 'Built-in Kitchen Appliances', logoText: 'BOSCH' },
  { name: 'Kohler', category: 'Luxury Sanitaryware', logoText: 'KOHLER' },
  { name: 'Action Tesa', category: 'HDHMR & Engineered Boards', logoText: 'ACTION TESA' },
  { name: 'Crossbond', category: 'Architectural Panels & Surfaces', logoText: 'CROSSBOND' },
  { name: 'Circa', category: 'Luxury Wood Coatings & Finishes', logoText: 'CIRCA' },
  { name: 'Amco', category: 'Premium Plywood & Hardware', logoText: 'AMCO' }
];

export const HOW_WE_SERVE_STEPS = [
  {
    step: '01',
    title: 'Meet Your Interior Designer',
    desc: 'Connect 1-on-1 with an expert architect or designer. We understand your lifestyle, aesthetic taste, family requirements, and budget.',
    icon: 'Users',
    badge: 'Discovery'
  },
  {
    step: '02',
    title: 'Tactile Material Discovery',
    desc: 'Review curated physical material swatches with your architect. Touch Italian veneers, test German soft-close mechanisms, and inspect custom finishes.',
    icon: 'Sparkles',
    badge: 'Materials'
  },
  {
    step: '03',
    title: 'Photorealistic 3D Design Renders',
    desc: 'Visualize your future home in photorealistic 3D designs before spending a single rupee on manufacturing. Infinite revisions until you love it.',
    icon: 'Layers',
    badge: '3D Design'
  },
  {
    step: '04',
    title: 'Material & Design Finalization',
    desc: 'Choose precise color codes, fabric textures, quartz counter slabs, hardware finishes, and smart automation modules.',
    icon: 'Sliders',
    badge: 'Customization'
  },
  {
    step: '05',
    title: 'Itemized Transparent Estimate',
    desc: 'Receive a transparent, unpadded bill of materials with zero hidden charges. What you see is what you pay.',
    icon: 'FileCheck',
    badge: 'Zero Hidden Costs'
  }
];

export const MILESTONE_ROADMAP = [
  {
    percentage: '10%',
    title: 'Design Booking',
    desc: 'Locks in your dedicated senior designer team, site 3D laser measurements, and initial floorplans.',
    deliverable: 'Floorplan Layouts & 3D Concepts'
  },
  {
    percentage: 'Site Measure',
    title: 'Laser Precision Survey',
    desc: 'Our technical survey engineers map walls, electrical points, plumbing lines, and beam clearances.',
    deliverable: 'Millimeter-Accurate CAD Specs'
  },
  {
    percentage: '50%',
    title: 'Factory Production Kickoff',
    desc: 'Precision factory cutting, edge-sealing, and PU spray coating in our ISO 9001 quality workshop.',
    deliverable: 'Flat-Pack Quality Checked Modules'
  },
  {
    percentage: '40%',
    title: 'Dispatch & On-Site Assembly',
    desc: 'All factory-finished modules arrive on site. Skilled master technicians assemble without dust or odor.',
    deliverable: 'Modular Fitting & False Ceilings'
  },
  {
    percentage: '100%',
    title: '45-Day Handover & Deep Clean',
    desc: 'Comprehensive 146-point quality audit, professional deep cleaning, and presentation of 5-year warranty card.',
    deliverable: 'Key Handover & Welcome Box'
  }
];

export const END_TO_END_SOLUTIONS = [
  {
    id: 'kitchens',
    title: 'Modular Kitchens',
    tagline: 'Ergonomic, Waterproof & Stunning',
    desc: 'Island kitchens, parallel galleys, and L-shaped designs engineered with marine ply and German tandem hardware.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    count: '600+ Delivered',
    features: ['Anti-scratch Acrylic & Glass', 'Corner Carousel Pullouts', 'Built-in Appliance Columns']
  },
  {
    id: 'wardrobes',
    title: 'Wardrobes & Closets',
    tagline: 'Floor-to-Ceiling Custom Storage',
    desc: 'Walk-in dressing suites, tinted glass profile sliding doors, and illuminated vanity drawers customized to your wardrobe.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    count: '950+ Built',
    features: ['Sensor LED Wardrobe Lighting', 'Jewelry & Watch Trays', 'Soft-Dampened Sliding Sliders']
  },
  {
    id: 'living',
    title: 'Living & Entertainment',
    tagline: 'The Grand Centrepiece of Your Home',
    desc: 'Fluted panel accent walls, floating Italian marble TV units, recessed profile lighting, and curated lounge seating.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    count: '800+ Styled',
    features: ['Acoustic Wall Paneling', 'Concealed Wire Management', 'Integrated Electric Fireplaces']
  },
  {
    id: 'space-saving',
    title: 'Space Saving Smart Furniture',
    tagline: 'Multi-functional Modern Living',
    desc: 'Hydraulic Murphy wall beds, fold-away study desks, and extendable quartz dining consoles for high-efficiency spaces.',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
    count: '420+ Optimized',
    features: ['Hydraulic Assisted Beds', 'Transformer Coffee-Dining Tables', 'Hidden Step-up Storage']
  },
  {
    id: 'pooja',
    title: 'Pooja Mandir Sanctums',
    tagline: 'Sacred Harmony & Divine Craftsmanship',
    desc: 'Backlit Corian stone motifs, brass inlays, carved sacred patterns, and traditional teakwood prayer sanctuaries.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    count: '530+ Consecrated',
    features: ['Vastu Compliant Orientations', 'Intricate Laser Carved Jali', 'Concealed Diya Drawers']
  },
  {
    id: 'ceilings-lighting',
    title: 'False Ceiling & Architectural Light',
    tagline: 'Ambiance, Depth & Mood Creation',
    desc: 'Cove lighting, magnetic track spots, seamless gypsum ceilings, and wooden rafter ceiling highlights.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    count: '1,200+ Lit',
    features: ['Warm-Dim Smart Controls', 'Zero-Crack Gyproc Gypsum', 'Architectural Magnetic Tracks']
  }
];

export const SAMPLE_PROJECTS: ProjectCaseStudy[] = [
  {
    _id: 'proj-01',
    title: 'The Aurelia Penthouse',
    category: 'Full Home',
    style: 'Contemporary Luxury',
    city: 'Bangalore',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    bhk: '4 BHK Duplex',
    areaSqft: 2850,
    costRange: '₹28 - 34 Lakhs',
    handoverDays: 42,
    description: 'An expansive luxury duplex in Indiranagar featuring champagne metal trims, fluted walnut paneling, and an open-concept island kitchen with waterfall quartz.',
    highlights: ['Italian Statuario Marble Wall', 'Blum Touch Motorized Kitchen', 'Smart Lutron Scene Lighting'],
    featured: true,
    rating: 5
  },
  {
    _id: 'proj-02',
    title: 'The Serene Zen Haven',
    category: 'Living Room',
    style: 'Modern Minimalist',
    city: 'Mumbai',
    images: [
      'https://i.pinimg.com/736x/e7/ac/7f/e7ac7ffaccba87974eec759f41c84450.jpg',
      'https://i.pinimg.com/736x/e4/f2/2f/e4f22f5a4cb161874048bee0fe6a5825.jpg',
      'https://i.pinimg.com/736x/b1/7e/48/b17e484976ad12198981585b508f376a.jpg'
    ],
    thumbnail: 'https://i.pinimg.com/736x/e7/ac/7f/e7ac7ffaccba87974eec759f41c84450.jpg',
    bhk: '3 BHK Sea-View',
    areaSqft: 1750,
    costRange: '₹16 - 21 Lakhs',
    handoverDays: 38,
    description: 'A soothing Japandi-inspired interior in Bandra West emphasizing clean horizontal lines, warm oak tones, and bespoke curved plasterwork.',
    highlights: ['Micro-cement Feature Walls', 'Concealed Storage Walls', 'Floor-to-Ceiling Linen Drapes'],
    featured: true,
    rating: 5
  },
  {
    _id: 'proj-03',
    title: 'The Nordic Villa Retreat',
    category: 'Villa',
    style: 'Scandinavian',
    city: 'Pune',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    bhk: '5 BHK Villa',
    areaSqft: 4200,
    costRange: '₹42 - 50 Lakhs',
    handoverDays: 45,
    description: 'A sunlit architectural villa in Koregaon Park boasting double-height ceilings, floating teak staircases, and a custom backlit marble prayer sanctuary.',
    highlights: ['Double Height Chandelier Wall', 'Bespoke Teak Woodwork', 'Outdoor Bio-climatic Pergola'],
    featured: true,
    rating: 4.9
  },
  {
    _id: 'proj-04',
    title: 'The Emerald Gourmet Kitchen',
    category: 'Modular Kitchen',
    style: 'Contemporary Luxury',
    city: 'Hyderabad',
    images: [
      'https://i.pinimg.com/736x/d6/24/b2/d624b2fc0dbc58dadf9ae43fdafb3831.jpg',
      'https://i.pinimg.com/736x/f3/60/42/f3604216e3d91c859af50f54c236edcd.jpg'
    ],
    thumbnail: 'https://i.pinimg.com/736x/d6/24/b2/d624b2fc0dbc58dadf9ae43fdafb3831.jpg',
    bhk: '3 BHK High-rise',
    areaSqft: 220,
    costRange: '₹5.5 - 7.5 Lakhs',
    handoverDays: 28,
    description: 'Deep British racing green polyurethane kitchen cabinetry complemented by brushed gold hardware, integrated pantry towers, and breakfast bar.',
    highlights: ['Anti-Fingerprint PU Coating', 'Tandem Box Blum Runners', 'Hidden Spice & Cutlery Organizers'],
    featured: false,
    rating: 5
  },
  {
    _id: 'proj-05',
    title: 'The Velvet Master Suite',
    category: 'Master Bedroom',
    style: 'Neo-Classical',
    city: 'Delhi NCR',
    images: [
      'https://i.pinimg.com/736x/38/25/c7/3825c7dad48425408a221953390cb7c3.jpg',
      'https://i.pinimg.com/736x/c7/fb/cf/c7fbcf39978373f56973827a40c7fc6e.jpg'
    ],
    thumbnail: 'https://i.pinimg.com/736x/38/25/c7/3825c7dad48425408a221953390cb7c3.jpg',
    bhk: '4 BHK Luxury Flat',
    areaSqft: 340,
    costRange: '₹6 - 8.5 Lakhs',
    handoverDays: 32,
    description: 'Plush velvet headboard wall paneling with brushed brass inserts, tinted fluted glass walk-in wardrobe, and integrated dresser.',
    highlights: ['Fluted Glass Sliding Closet', 'Integrated Warm Backlighting', 'Chesterfield Bench Ledge'],
    featured: false,
    rating: 4.9
  }
];

export const TESTIMONIALS: ReviewItem[] = [
  {
    id: 'rev-01',
    name: 'Vikram & Ananya Sharma',
    city: 'Bangalore (Prestige Golfshire)',
    property: '4 BHK Villa Interior',
    quote: 'Spiritual Home Solutions transformed our villa into an exquisite sanctuary. Their photorealistic 3D design renders and transparent BOQ gave us complete clarity, and the handover was completed on day 43 with zero defects. Truly exceptional.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    designer: 'Ar. Tanya Saxena',
    verified: true
  },
  {
    id: 'rev-02',
    name: 'Rajesh & Meera Kulkarni',
    city: 'Mumbai (Lodha World One)',
    property: '3 BHK Sea-View Apartment',
    quote: 'The German hardware and marine ply craftsmanship is unmatched. Our modular kitchen and fluted TV unit look straight out of an architectural journal. The fixed milestone pricing gave us complete peace of mind.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=400&q=80',
    designer: 'Rahul Deshmukh',
    verified: true
  },
  {
    id: 'rev-03',
    name: 'Dr. Siddharth & Pooja Mehta',
    city: 'Pune (Koregaon Park)',
    property: '3 BHK Full Home Renovation',
    quote: 'From the initial material selection to the final deep cleaning and pooja room setup, everything was seamless. Zero on-site cutting dust because all modules were factory finished. Highly recommend their bespoke craftsmanship!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    designer: 'Sneha Patel',
    verified: true
  }
];

export const COMPANY_DETAILS = {
  name: 'Spiritual Home Solutions',
  tagline: 'Bespoke Luxury Interiors & Custom Furniture',
  email: 'Spiritualhomesolutions4445@gmail.com',
  phone: '+91 89880 94445',
  address: 'D-299 Focal Point Patiala-147001, Punjab',
  socials: {
    instagram: 'https://www.instagram.com/spiritualhomesolutions4445/',
    facebook: 'https://www.facebook.com/spiritualhomesolutions',
    instagramHandle: '@spiritualhomesolutions4445',
    facebookHandle: 'Spiritual Home Solutions'
  }
};

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Process & Timelines',
    question: 'How does the 45-day move-in guarantee work?',
    answer: 'Once 3D designs and engineering drawings are approved, our automated factory manufactures all modular components. On-site installation takes only 15–20 days. If we miss the 45-day handover deadline for modular works, we pay you rent for every day delayed.'
  },
  {
    id: 'faq-2',
    category: 'Pricing & Estimation',
    question: 'Are there any hidden costs after the initial quotation?',
    answer: 'No. We provide an itemized Bill of Quantities (BOQ) with fixed prices for materials, hardware, and labor. The price is locked upon signing the agreement, with zero surprises or escalation.'
  },
  {
    id: 'faq-3',
    category: 'Quality & Warranty',
    question: 'What is covered under the 5-Year Warranty?',
    answer: 'Our 5-year warranty covers all structural woodwork against delamination, borer, and termite infestation, as well as lifetime functional warranty on German hardware (Hettich/Blum hinges and drawer runners).'
  },
  {
    id: 'faq-4',
    category: 'Customization',
    question: 'Can I customize finishes, colors, and internal wardrobe layouts?',
    answer: 'Absolutely. Every single cabinet, shelf height, veneer grain, handle finish, and lighting strip is 100% custom-tailored to your lifestyle and taste.'
  },
  {
    id: 'faq-5',
    category: 'Design Consultation',
    question: 'What happens during the initial 1-on-1 design consultation?',
    answer: 'You will meet your dedicated senior interior architect, review material swatches, explore 3D layout options, and receive a free preliminary design concept and transparent BOQ for your home.'
  }
];

export const FEATURED_PROJECTS = SAMPLE_PROJECTS;
export const MILESTONES = MILESTONE_ROADMAP;

export const STUDIO_LOCATIONS: StudioLocation[] = [
  {
    id: 'patiala-flagship',
    city: 'Patiala',
    name: 'Patiala Flagship Factory & Studio',
    address: 'D-299 Focal Point, Patiala, Punjab 147001',
    phone: '+91 175 299 4445',
    timings: 'Open Daily: 9:30 AM - 8:00 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bengaluru-hsr',
    city: 'Bangalore',
    name: 'HSR Layout Flagship Studio',
    address: 'Plot 412, 14th Main Road, Sector 4, HSR Layout, Bengaluru, Karnataka 560102',
    phone: '+91 80 4718 9000',
    timings: 'Open Daily: 10:00 AM - 8:30 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'mumbai-andheri',
    city: 'Mumbai',
    name: 'Andheri West Luxury Studio',
    address: '6th Floor, Signature Tower, Veera Desai Road, Andheri West, Mumbai, Maharashtra 400053',
    phone: '+91 22 6824 5000',
    timings: 'Open Daily: 10:30 AM - 9:00 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pune-kp',
    city: 'Pune',
    name: 'Koregaon Park Experience Centre',
    address: 'Hermes Waves, Lane 7, Koregaon Park, Pune, Maharashtra 411001',
    phone: '+91 20 4911 3000',
    timings: 'Open Daily: 10:00 AM - 8:00 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'delhi-gurgaon',
    city: 'Delhi NCR',
    name: 'Golf Course Road Studio',
    address: 'Horizon Plaza, Sector 43, Golf Course Road, Gurugram, Haryana 122002',
    phone: '+91 124 489 7000',
    timings: 'Open Daily: 10:30 AM - 8:30 PM',
    mapsUrl: 'https://maps.google.com',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80'
  }
];


