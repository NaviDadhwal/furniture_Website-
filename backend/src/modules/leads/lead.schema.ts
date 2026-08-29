import { z } from 'zod';

const phoneRegex = /^(?:\+91|91)?[6-9]\d{9}$/;

export const selectedProductSchema = z.object({
  productId: z.string().optional(),
  title: z.string().min(1, 'Product title is required'),
  category: z.string().optional(),
  priceEst: z.string().optional(),
  image: z.string().min(1, 'Product image is required'),
  dimensions: z.string().optional(),
  styleTag: z.string().optional()
});

export const calculateEstimateSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').trim(),
    phone: z.string().regex(phoneRegex, 'Valid 10-digit phone number is required').trim(),
    email: z.string().email('Invalid email address').optional().or(z.literal('')),
    city: z.string().min(2, 'City is required').trim(),
    propertyType: z.string().min(1, 'Property type is required').trim(),
    luxuryTier: z.enum(['Essentials', 'Luxury', 'Ultra Luxury']).default('Luxury'),
    selectedAreas: z.array(z.string()).min(1, 'Please select at least one area'),
    selectedProducts: z.array(selectedProductSchema).optional().default([]),
    preferredContactTime: z.string().optional()
  })
});

export const consultationSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Full name is required (at least 2 characters)').trim(),
    phone: z.string().regex(phoneRegex, 'Valid 10-digit mobile number is required').trim(),
    email: z.string().email('Invalid email address').optional().or(z.literal('')),
    city: z.string().min(2, 'City is required').trim(),
    propertyType: z.string().min(1, 'Property type is required').default('2 BHK'),
    luxuryTier: z.enum(['Essentials', 'Luxury', 'Ultra Luxury']).optional().default('Luxury'),
    selectedProducts: z.array(selectedProductSchema).optional().default([]),
    preferredDate: z.string().min(1, 'Preferred consultation date is required'),
    preferredTimeSlot: z.string().optional(),
    notes: z.string().max(1000).optional()
  })
});

export const studioVisitSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').trim(),
    phone: z.string().regex(phoneRegex, 'Valid 10-digit phone number is required').trim(),
    email: z.string().email('Invalid email address').optional().or(z.literal('')),
    city: z.string().min(2, 'City is required').trim(),
    studioLocation: z.string().min(2, 'Studio location is required').trim(),
    preferredDate: z.string().min(1, 'Preferred date is required'),
    preferredTimeSlot: z.string().min(1, 'Preferred time slot is required'),
    notes: z.string().max(1000).optional()
  })
});

export const getLeadsQuerySchema = z.object({
  query: z.object({
    page: z.string().optional().transform((v) => (v ? Math.max(1, parseInt(v, 10)) : 1)),
    limit: z.string().optional().transform((v) => (v ? Math.min(100, Math.max(1, parseInt(v, 10))) : 20)),
    status: z.enum(['New', 'Contacted', 'In Consultation', 'Converted', 'Closed']).optional(),
    city: z.string().optional(),
    source: z.enum(['Calculator', 'Consultation Modal', 'Studio Visit', 'Category Page']).optional(),
    luxuryTier: z.enum(['Essentials', 'Luxury', 'Ultra Luxury']).optional(),
    search: z.string().optional()
  })
});

export const updateLeadSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ID format')
  }),
  body: z.object({
    status: z.enum(['New', 'Contacted', 'In Consultation', 'Converted', 'Closed']).optional(),
    notes: z.string().max(2000).optional()
  })
});

export const leadIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ID format')
  })
});
