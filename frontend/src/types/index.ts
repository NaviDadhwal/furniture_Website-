export type PropertyType = '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | 'Villa';

export type LuxuryTier = 'Essentials' | 'Luxury' | 'Ultra Luxury';

export type RoomArea =
  | 'Living Room'
  | 'Modular Kitchen'
  | 'Master Bedroom'
  | 'Bedroom 2'
  | 'Bedroom 3'
  | 'Dining Area'
  | 'Pooja Unit'
  | 'Balcony'
  | 'Foyer'
  | 'Bathrooms';

export interface RoomCostBreakdown {
  room: string;
  minEstimate: number;
  maxEstimate: number;
  formattedMin: string;
  formattedMax: string;
  inclusions: string;
}

export interface EstimateResult {
  minEstimate: number;
  maxEstimate: number;
  breakdown: {
    baseCost: number;
    propertyMultiplier: number;
    tierMultiplier: number;
    selectedAreasCount: number;
  };
  roomBreakdown?: RoomCostBreakdown[];
  currency: string;
  formattedMin: string;
  formattedMax: string;
}

export interface SelectedProduct {
  productId?: string;
  id?: string;
  title: string;
  category?: string;
  priceEst?: string;
  image: string;
  dimensions?: string;
  styleTag?: string;
}

export interface LeadSubmissionPayload {
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: PropertyType;
  selectedAreas: RoomArea[];
  selectedProducts?: SelectedProduct[];
  luxuryTier: LuxuryTier;
  pincode?: string;
}

export interface ConsultationPayload {
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType?: PropertyType;
  luxuryTier?: LuxuryTier;
  selectedProducts?: SelectedProduct[];
  preferredDate?: string;
  preferredTimeSlot?: string;
  notes?: string;
}

export interface ProjectCaseStudy {
  _id: string;
  title: string;
  category: 'Living Room' | 'Modular Kitchen' | 'Master Bedroom' | 'Full Home' | 'Villa' | 'Pooja Room' | 'Dining';
  style: 'Modern Minimalist' | 'Contemporary Luxury' | 'Scandinavian' | 'Neo-Classical' | 'Bohemian Chic';
  city: string;
  images: string[];
  thumbnail: string;
  bhk: string;
  areaSqft?: number;
  costRange: string;
  handoverDays: number;
  description: string;
  highlights: string[];
  featured: boolean;
  rating: number;
}

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  property: string;
  quote: string;
  rating: number;
  image: string;
  designer: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface StudioLocation {
  id: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  timings: string;
  mapsUrl: string;
  image: string;
}

export interface StudioVisitPayload {
  name: string;
  phone: string;
  email?: string;
  city: string;
  studioLocation: string;
  preferredDate: string;
  preferredTimeSlot: string;
}

export type LeadStatus = 'New' | 'Contacted' | 'In Consultation' | 'Converted' | 'Closed';
export type LeadSource = 'Calculator' | 'Consultation Modal' | 'Studio Visit' | 'Category Page';

export interface LeadItem {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: string;
  luxuryTier: LuxuryTier;
  selectedAreas?: string[];
  selectedProducts?: SelectedProduct[];
  estimatedPriceMin?: number;
  estimatedPriceMax?: number;
  status: LeadStatus;
  source: LeadSource;
  preferredDate?: string;
  preferredTimeSlot?: string;
  studioLocation?: string;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'superadmin';
}

export interface LeadFilterParams {
  page?: number;
  limit?: number;
  status?: LeadStatus | 'All';
  source?: LeadSource | 'All';
  city?: string;
  luxuryTier?: LuxuryTier | 'All';
  search?: string;
}


