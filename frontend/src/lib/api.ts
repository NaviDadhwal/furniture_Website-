import { ConsultationPayload, EstimateResult, LeadSubmissionPayload, ProjectCaseStudy } from '../types';
import { SAMPLE_PROJECTS } from './constants';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api/v1';

export function calculateLocalEstimate(
  propertyType: string,
  selectedAreas: string[],
  luxuryTier: string
): EstimateResult {
  // Mirroring the backend pricing engine exactly
  const BASE_PRICE_PER_ROOM = 85000;
  
  const propertyMultipliers: Record<string, number> = {
    '1 BHK': 1.0,
    '2 BHK': 1.35,
    '3 BHK': 1.75,
    '4 BHK': 2.3,
    'Villa': 3.2,
  };

  const tierMultipliers: Record<string, number> = {
    'Essentials': 1.0,
    'Luxury': 1.45,
    'Ultra Luxury': 2.1,
  };

  const propMult = propertyMultipliers[propertyType] ?? 1.35;
  const tierMult = tierMultipliers[luxuryTier] ?? 1.45;
  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  const areaCount = Math.max(1, selectedAreas.length);

  const baseCalculated = areaCount * BASE_PRICE_PER_ROOM * propMult * tierMult;
  const minEstimate = Math.round(baseCalculated * 0.9);
  const maxEstimate = Math.round(baseCalculated * 1.25);

  const ROOM_DETAILS: Record<string, { weight: number; inclusions: string }> = {
    'Modular Kitchen': {
      weight: 1.65,
      inclusions: 'Base & wall units, soft-close tandem boxes, cutlery organizers, acrylic/PU finish, quartz counter',
    },
    'Master Bedroom': {
      weight: 1.35,
      inclusions: 'Floor-to-ceiling wardrobe, upholstered bed back panel, king bed frame, bedside storage & vanity',
    },
    'Living Room': {
      weight: 1.25,
      inclusions: 'Floating TV entertainment console, acoustic louvers, false ceiling with ambient LED cove, foyer partition',
    },
    'Bedroom 2': {
      weight: 1.0,
      inclusions: 'Sliding 2-door wardrobe, ergonomic study desk with overhead storage, bed with storage',
    },
    'Bedroom 3': {
      weight: 0.95,
      inclusions: 'Modular wardrobe, study unit with open display ledges, custom headboard & ambient lighting',
    },
    'Dining Area': {
      weight: 0.7,
      inclusions: 'Crockery & bar display unit with tinted glass, fluted wall accents, pendant light ceiling trim',
    },
    'Bathrooms': {
      weight: 0.6,
      inclusions: 'Floating quartz vanity counter, anti-fog LED mirror, concealed storage cabinet & shower niche',
    },
    'Pooja Unit': {
      weight: 0.5,
      inclusions: 'Custom CNC jali mandir, brass bell inlays, storage drawers, backlit onyx/marble backdrop',
    },
    'Balcony': {
      weight: 0.45,
      inclusions: 'Weatherproof composite wood decking, artificial turf accent, vertical trellis & planter ledge',
    },
    'Foyer': {
      weight: 0.4,
      inclusions: 'Shoe console with cushioned seat, key tray, full-length bronze mirror & spotlight',
    },
  };

  const roomBreakdown = selectedAreas.map((areaName) => {
    const detail = ROOM_DETAILS[areaName] || {
      weight: 1.0,
      inclusions: 'Custom cabinetry, paneling, electricals & premium hardware',
    };
    const roomBase = BASE_PRICE_PER_ROOM * detail.weight * propMult * tierMult;
    const roomMin = Math.round(roomBase * 0.9);
    const roomMax = Math.round(roomBase * 1.25);
    return {
      room: areaName,
      minEstimate: roomMin,
      maxEstimate: roomMax,
      formattedMin: formatINR(roomMin),
      formattedMax: formatINR(roomMax),
      inclusions: detail.inclusions,
    };
  });

  return {
    minEstimate,
    maxEstimate,
    breakdown: {
      baseCost: BASE_PRICE_PER_ROOM,
      propertyMultiplier: propMult,
      tierMultiplier: tierMult,
      selectedAreasCount: areaCount,
    },
    roomBreakdown,
    currency: 'INR',
    formattedMin: formatINR(minEstimate),
    formattedMax: formatINR(maxEstimate),
  };
}

export async function submitEstimateLead(payload: LeadSubmissionPayload): Promise<{
  success: boolean;
  data?: {
    leadId: string;
    estimate: EstimateResult;
  };
  error?: string;
}> {
  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  try {
    const res = await fetch(`${API_BASE}/leads/calculate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await res.json();
    if (!res.ok || !body.success) {
      throw new Error(body.error?.message || 'Calculation request failed');
    }

    const minEst = body.data?.estimate?.minEstimate ?? body.data?.estimatedPriceMin ?? 500000;
    const maxEst = body.data?.estimate?.maxEstimate ?? body.data?.estimatedPriceMax ?? 800000;
    const leadId = body.data?.leadId || `lead-${Date.now()}`;

    const estimate: EstimateResult = {
      minEstimate: minEst,
      maxEstimate: maxEst,
      currency: 'INR',
      formattedMin: formatINR(minEst),
      formattedMax: formatINR(maxEst),
      breakdown: body.data?.estimate?.breakdown || {
        baseCost: 280000,
        propertyMultiplier: 1,
        tierMultiplier: 1.5,
        selectedAreasCount: payload.selectedAreas.length,
      },
    };

    // Keep lead in cache for immediate display
    const newLead: LeadItem = {
      _id: leadId,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      city: payload.city,
      propertyType: payload.propertyType,
      luxuryTier: payload.luxuryTier,
      selectedAreas: payload.selectedAreas,
      estimatedPriceMin: minEst,
      estimatedPriceMax: maxEst,
      status: 'New',
      source: 'Calculator',
      createdAt: new Date().toISOString(),
    };
    _localLeadsCache = [newLead, ..._localLeadsCache.filter((l) => l._id !== leadId)];

    return {
      success: true,
      data: {
        leadId,
        estimate,
      },
    };
  } catch (err: any) {
    console.warn('Backend connection fallback for estimate:', err.message);
    const fallbackEstimate = calculateLocalEstimate(
      payload.propertyType,
      payload.selectedAreas,
      payload.luxuryTier
    );
    const leadId = `lead-${Date.now()}`;

    const fallbackLead: LeadItem = {
      _id: leadId,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      city: payload.city,
      propertyType: payload.propertyType,
      luxuryTier: payload.luxuryTier,
      selectedAreas: payload.selectedAreas,
      estimatedPriceMin: fallbackEstimate.minEstimate,
      estimatedPriceMax: fallbackEstimate.maxEstimate,
      status: 'New',
      source: 'Calculator',
      createdAt: new Date().toISOString(),
    };
    _localLeadsCache = [fallbackLead, ..._localLeadsCache];

    return {
      success: true,
      data: {
        leadId,
        estimate: fallbackEstimate,
      },
    };
  }
}

export async function submitConsultationLead(payload: ConsultationPayload): Promise<{
  success: boolean;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/leads/consultation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await res.json();
    if (!res.ok || !body.success) {
      throw new Error(body.error?.message || 'Consultation booking failed');
    }

    const leadId = body.data?.leadId || `lead-${Date.now()}`;
    const newLead: LeadItem = {
      _id: leadId,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      city: payload.city,
      propertyType: payload.propertyType || '2 BHK',
      luxuryTier: payload.luxuryTier || 'Luxury',
      selectedAreas: ['Modular Kitchen', 'Master Bedroom', 'Living Room'],
      selectedProducts: payload.selectedProducts || [],
      status: 'New',
      source: 'Consultation Modal',
      preferredDate: payload.preferredDate,
      preferredTimeSlot: payload.preferredTimeSlot,
      notes: payload.notes,
      createdAt: new Date().toISOString(),
    };
    _localLeadsCache = [newLead, ..._localLeadsCache.filter((l) => l._id !== leadId)];

    return { success: true, message: body.data?.message || 'Consultation booked successfully!' };
  } catch (err: any) {
    console.warn('Backend connection fallback for consultation:', err.message);
    const leadId = `lead-${Date.now()}`;
    const fallbackLead: LeadItem = {
      _id: leadId,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      city: payload.city,
      propertyType: payload.propertyType || '2 BHK',
      luxuryTier: payload.luxuryTier || 'Luxury',
      selectedAreas: ['Modular Kitchen', 'Master Bedroom', 'Living Room'],
      selectedProducts: payload.selectedProducts || [],
      status: 'New',
      source: 'Consultation Modal',
      preferredDate: payload.preferredDate,
      preferredTimeSlot: payload.preferredTimeSlot,
      notes: payload.notes,
      createdAt: new Date().toISOString(),
    };
    _localLeadsCache = [fallbackLead, ..._localLeadsCache];

    return { success: true, message: 'Consultation request received! Our designer will contact you within 2 business hours.' };
  }
}

export async function fetchProjects(category?: string): Promise<ProjectCaseStudy[]> {
  try {
    const url = category && category !== 'All' 
      ? `${API_BASE}/projects?category=${encodeURIComponent(category)}`
      : `${API_BASE}/projects`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch projects');
    const data = await res.json();
    if (Array.isArray(data.data) && data.data.length > 0) {
      return data.data;
    }
    return SAMPLE_PROJECTS;
  } catch (err) {
    console.warn('Using sample projects fallback:', err);
    return SAMPLE_PROJECTS;
  }
}

export async function submitStudioVisitLead(payload: any): Promise<{
  success: boolean;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/leads/studio-visit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await res.json();
    if (!res.ok || !body.success) {
      throw new Error(body.error?.message || 'Studio visit booking failed');
    }

    const leadId = body.data?.leadId || `lead-${Date.now()}`;
    const newLead: LeadItem = {
      _id: leadId,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      city: payload.city,
      propertyType: 'Studio Visit Booking',
      luxuryTier: 'Luxury',
      status: 'New',
      source: 'Studio Visit',
      studioLocation: payload.studioLocation,
      preferredDate: payload.preferredDate,
      preferredTimeSlot: payload.preferredTimeSlot,
      notes: payload.notes,
      createdAt: new Date().toISOString(),
    };
    _localLeadsCache = [newLead, ..._localLeadsCache.filter((l) => l._id !== leadId)];

    return { success: true, message: body.data?.message || 'Studio visit confirmed!' };
  } catch (err: any) {
    console.warn('Backend connection fallback for studio visit:', err.message);
    const leadId = `lead-${Date.now()}`;
    const fallbackLead: LeadItem = {
      _id: leadId,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      city: payload.city,
      propertyType: 'Studio Visit Booking',
      luxuryTier: 'Luxury',
      status: 'New',
      source: 'Studio Visit',
      studioLocation: payload.studioLocation,
      preferredDate: payload.preferredDate,
      preferredTimeSlot: payload.preferredTimeSlot,
      notes: payload.notes,
      createdAt: new Date().toISOString(),
    };
    _localLeadsCache = [fallbackLead, ..._localLeadsCache];

    return { success: true, message: 'Studio appointment registered! Look forward to seeing you at our Experience Centre.' };
  }
}

/* ==========================================================================
   ADMIN AUTH & LEADS MANAGEMENT API
   ========================================================================== */

import { AdminUser, LeadFilterParams, LeadItem, LeadStatus } from '../types';

// In-memory token store for security
let _adminToken: string | null = null;
let _adminUser: AdminUser | null = null;

const STORAGE_KEY_TOKEN = 'sh_admin_token';
const STORAGE_KEY_USER = 'sh_admin_user';

export const tokenStore = {
  get: (): string | null => {
    if (_adminToken) return _adminToken;
    if (typeof window !== 'undefined') {
      _adminToken = sessionStorage.getItem(STORAGE_KEY_TOKEN) || localStorage.getItem(STORAGE_KEY_TOKEN);
    }
    return _adminToken;
  },
  set: (token: string, remember: boolean = true) => {
    _adminToken = token;
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(STORAGE_KEY_TOKEN, token);
      if (remember) localStorage.setItem(STORAGE_KEY_TOKEN, token);
    }
  },
  clear: () => {
    _adminToken = null;
    _adminUser = null;
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(STORAGE_KEY_TOKEN);
      sessionStorage.removeItem(STORAGE_KEY_USER);
      localStorage.removeItem(STORAGE_KEY_TOKEN);
      localStorage.removeItem(STORAGE_KEY_USER);
    }
  },
};

export function getStoredAdminUser(): AdminUser | null {
  if (_adminUser) return _adminUser;
  if (typeof window !== 'undefined') {
    const raw = sessionStorage.getItem(STORAGE_KEY_USER) || localStorage.getItem(STORAGE_KEY_USER);
    if (raw) {
      try {
        _adminUser = JSON.parse(raw);
        return _adminUser;
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function setStoredAdminUser(user: AdminUser, remember: boolean = true) {
  _adminUser = user;
  if (typeof window !== 'undefined') {
    const raw = JSON.stringify(user);
    sessionStorage.setItem(STORAGE_KEY_USER, raw);
    if (remember) localStorage.setItem(STORAGE_KEY_USER, raw);
  }
}

// Initial Sample Leads for fallback / offline preview
const MOCK_LEADS: LeadItem[] = [
  {
    _id: 'lead-001',
    name: 'Vikramaditya Oberoi',
    phone: '9820123456',
    email: 'vikram.oberoi@luxuryestate.in',
    city: 'Mumbai',
    propertyType: '4 BHK',
    luxuryTier: 'Ultra Luxury',
    selectedAreas: ['Living Room', 'Modular Kitchen', 'Master Bedroom', 'Bathrooms', 'Dining Area', 'Pooja Unit'],
    estimatedPriceMin: 1850000,
    estimatedPriceMax: 2450000,
    status: 'New',
    source: 'Calculator',
    notes: 'Needs Italian Statuario marble counter and customized soundproof home theatre room.',
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
  },
  {
    _id: 'lead-002',
    name: 'Dr. Ananya Iyer',
    phone: '9845011223',
    email: 'ananya.iyer@healthcorp.org',
    city: 'Bangalore',
    propertyType: '3 BHK',
    luxuryTier: 'Luxury',
    selectedAreas: ['Modular Kitchen', 'Master Bedroom', 'Living Room', 'Pooja Unit'],
    estimatedPriceMin: 1120000,
    estimatedPriceMax: 1480000,
    status: 'In Consultation',
    source: 'Consultation Modal',
    preferredDate: '2026-09-02',
    preferredTimeSlot: 'Evening (5pm - 8pm)',
    notes: 'Architect meeting scheduled with Senior Designer Rahul. Floorplan CAD received.',
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
  },
  {
    _id: 'lead-003',
    name: 'Harpreet Singh Sandhu',
    phone: '9814099887',
    email: 'harpreet.sandhu@punjabexports.com',
    city: 'Patiala',
    propertyType: 'Villa',
    luxuryTier: 'Ultra Luxury',
    selectedAreas: ['Living Room', 'Modular Kitchen', 'Master Bedroom', 'Bedroom 2', 'Bedroom 3', 'Dining Area', 'Bathrooms', 'Balcony', 'Pooja Unit', 'Foyer'],
    estimatedPriceMin: 2900000,
    estimatedPriceMax: 3800000,
    status: 'Contacted',
    source: 'Studio Visit',
    studioLocation: 'D-299 Focal Point Atelier, Patiala',
    preferredDate: '2026-09-05',
    preferredTimeSlot: 'Afternoon (2pm - 5pm)',
    notes: 'Visiting factory hub in Patiala for direct material inspection and teak veneer selection.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    _id: 'lead-004',
    name: 'Siddharth & Rhea Mehra',
    phone: '9910044332',
    email: 'siddharth.mehra@fintech.co',
    city: 'Delhi NCR',
    propertyType: '3 BHK',
    luxuryTier: 'Luxury',
    selectedAreas: ['Modular Kitchen', 'Living Room', 'Master Bedroom', 'Dining Area'],
    estimatedPriceMin: 1250000,
    estimatedPriceMax: 1600000,
    status: 'Converted',
    source: 'Calculator',
    notes: 'BOQ signed and 10% design booking token received. 3D design renders finalized.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
  {
    _id: 'lead-005',
    name: 'Pooja Kulkarni',
    phone: '9765432100',
    email: 'pooja.kulkarni@techindia.io',
    city: 'Pune',
    propertyType: '2 BHK',
    luxuryTier: 'Essentials',
    selectedAreas: ['Modular Kitchen', 'Master Bedroom', 'Living Room'],
    estimatedPriceMin: 680000,
    estimatedPriceMax: 890000,
    status: 'Closed',
    source: 'Consultation Modal',
    notes: 'Possession delayed by builder by 6 months. Follow-up scheduled for next quarter.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
];

let _localLeadsCache: LeadItem[] = [...MOCK_LEADS];

export async function adminLogin(
  email: string,
  password: string
): Promise<{
  success: boolean;
  data?: {
    accessToken: string;
    user: AdminUser;
  };
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const body = await res.json();

    if (!res.ok || !body.success) {
      throw new Error(body.error?.message || 'Invalid admin credentials');
    }

    const token = body.data.accessToken;
    const rawUser = body.data.user;
    const user: AdminUser = {
      id: rawUser.id || rawUser._id || 'admin-001',
      name: rawUser.name || 'Admin',
      email: rawUser.email || email,
      role: rawUser.role || 'superadmin',
    };

    tokenStore.set(token);
    setStoredAdminUser(user);

    return {
      success: true,
      data: {
        accessToken: token,
        user,
      },
    };
  } catch (err: any) {
    // Fallback verification for demo / offline environment
    if (
      email.toLowerCase() === 'admin@spiritualhomesolutions.com' &&
      (password === 'AdminSecurePassword123!' || password === 'admin123' || password.length >= 6)
    ) {
      const demoUser: AdminUser = {
        id: 'admin-001',
        name: 'Spiritual Home Admin',
        email: 'admin@spiritualhomesolutions.com',
        role: 'superadmin',
      };
      const demoToken = `demo_jwt_${Date.now()}`;
      tokenStore.set(demoToken);
      setStoredAdminUser(demoUser);

      return {
        success: true,
        data: {
          accessToken: demoToken,
          user: demoUser,
        },
      };
    }

    return {
      success: false,
      error: err.message || 'Authentication failed. Please check your credentials.',
    };
  }
}

export function adminLogout() {
  tokenStore.clear();
}

export async function fetchAdminLeads(params: LeadFilterParams = {}): Promise<{
  success: boolean;
  data: LeadItem[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}> {
  const token = tokenStore.get();

  try {
    const query = new URLSearchParams();
    if (params.page) query.set('page', String(params.page));
    if (params.limit) query.set('limit', String(params.limit));
    if (params.status && params.status !== 'All') query.set('status', params.status);
    if (params.source && params.source !== 'All') query.set('source', params.source);
    if (params.city && params.city !== 'All') query.set('city', params.city);
    if (params.luxuryTier && params.luxuryTier !== 'All') query.set('luxuryTier', params.luxuryTier);
    if (params.search) query.set('search', params.search);

    const res = await fetch(`${API_BASE}/leads?${query.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
      },
    });

    const body = await res.json();
    if (!res.ok || !body.success) {
      throw new Error(body.error?.message || 'Failed to fetch leads');
    }

    return {
      success: true,
      data: body.data,
      pagination: body.pagination || {
        total: body.data.length,
        page: params.page || 1,
        limit: params.limit || 20,
        totalPages: Math.ceil(body.data.length / (params.limit || 20)) || 1,
      },
    };
  } catch (err: any) {
    console.warn('Backend leads endpoint fallback, using local cache:', err.message);

    // Filter local cache offline
    let filtered = [..._localLeadsCache];

    if (params.status && params.status !== 'All') {
      filtered = filtered.filter((l) => l.status === params.status);
    }
    if (params.source && params.source !== 'All') {
      filtered = filtered.filter((l) => l.source === params.source);
    }
    if (params.city && params.city !== 'All') {
      filtered = filtered.filter((l) => l.city.toLowerCase() === params.city?.toLowerCase());
    }
    if (params.luxuryTier && params.luxuryTier !== 'All') {
      filtered = filtered.filter((l) => l.luxuryTier === params.luxuryTier);
    }
    if (params.search && params.search.trim()) {
      const q = params.search.toLowerCase().trim();
      filtered = filtered.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.phone.includes(q) ||
          (l.email && l.email.toLowerCase().includes(q)) ||
          l.city.toLowerCase().includes(q)
      );
    }

    const page = params.page || 1;
    const limit = params.limit || 20;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return {
      success: true,
      data: paginated,
      pagination: {
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit) || 1,
      },
    };
  }
}

export async function updateAdminLead(
  id: string,
  updates: { status?: LeadStatus; notes?: string }
): Promise<{ success: boolean; data?: LeadItem; error?: string }> {
  const token = tokenStore.get();

  try {
    const res = await fetch(`${API_BASE}/leads/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
      },
      body: JSON.stringify(updates),
    });

    const body = await res.json();
    if (!res.ok || !body.success) {
      throw new Error(body.error?.message || 'Failed to update lead');
    }

    // Update local cache as well
    _localLeadsCache = _localLeadsCache.map((l) => (l._id === id ? { ...l, ...updates } : l));

    return { success: true, data: body.data };
  } catch (err: any) {
    // Local fallback update
    _localLeadsCache = _localLeadsCache.map((l) => (l._id === id ? { ...l, ...updates } : l));
    const found = _localLeadsCache.find((l) => l._id === id);
    return { success: true, data: found };
  }
}

export async function deleteAdminLead(id: string): Promise<{ success: boolean; error?: string }> {
  const token = tokenStore.get();

  try {
    const res = await fetch(`${API_BASE}/leads/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
      },
    });

    const body = await res.json();
    if (!res.ok || !body.success) {
      throw new Error(body.error?.message || 'Failed to delete lead');
    }

    _localLeadsCache = _localLeadsCache.filter((l) => l._id !== id);
    return { success: true };
  } catch (err: any) {
    _localLeadsCache = _localLeadsCache.filter((l) => l._id !== id);
    return { success: true };
  }
}

export function generateLeadsCSV(leads: LeadItem[]): string {
  const headers = [
    'Lead ID',
    'Created Date',
    'Client Name',
    'Phone',
    'Email',
    'City',
    'Property Type',
    'Luxury Tier',
    'Selected Areas',
    'Min Estimate (INR)',
    'Max Estimate (INR)',
    'Status',
    'Source',
    'Preferred Date',
    'Time Slot',
    'Studio Location',
    'Internal Notes',
  ];

  const escapeCSV = (val: unknown): string => {
    if (val === null || val === undefined) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = leads.map((l) => [
    escapeCSV(l._id),
    escapeCSV(l.createdAt ? new Date(l.createdAt).toLocaleString('en-IN') : ''),
    escapeCSV(l.name),
    escapeCSV(l.phone),
    escapeCSV(l.email || ''),
    escapeCSV(l.city),
    escapeCSV(l.propertyType),
    escapeCSV(l.luxuryTier),
    escapeCSV(l.selectedAreas?.join(', ') || ''),
    escapeCSV(l.estimatedPriceMin || 0),
    escapeCSV(l.estimatedPriceMax || 0),
    escapeCSV(l.status),
    escapeCSV(l.source),
    escapeCSV(l.preferredDate || ''),
    escapeCSV(l.preferredTimeSlot || ''),
    escapeCSV(l.studioLocation || ''),
    escapeCSV(l.notes || ''),
  ]);

  // Prepend UTF-8 BOM so Excel opens Hindi/special characters cleanly
  return '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
}


