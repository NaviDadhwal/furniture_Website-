import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.string().transform((val) => parseInt(val, 10)).default('5000'),
    MONGODB_URI: z.string().default('mongodb+srv://spiralhomesolutions:PJCwSgTmMGLB3LO2@spiralhomesolutions.zhabpts.mongodb.net/spiritualhomesolutions?retryWrites=true&w=majority'),
    JWT_ACCESS_SECRET: z.string().default('SpiritualHomeLuxurySecret2026!SecureKey999'),
    JWT_REFRESH_SECRET: z.string().default('SpiritualHomeLuxuryRefreshSecret2026!SecureKey888'),
    JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
    JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
    CLIENT_URL: z.string().default('https://spiritualhomesolutions.com'),
    CORS_ORIGINS: z.string().default('https://spiritualhomesolutions.com,https://www.spiritualhomesolutions.com,http://localhost:5173,http://localhost:3000,https://spiritual-home-solutions.vercel.app'),
    ADMIN_DEFAULT_EMAIL: z.string().email().default('admin@spiritualhomesolutions.com'),
    ADMIN_DEFAULT_PASSWORD: z.string().min(8).default('AdminSecurePassword123!'),
    ADMIN_DEFAULT_NAME: z.string().default('Spiritual Home Solutions Admin'),
    SENTRY_DSN: z.string().optional()
  })
  .superRefine((data, ctx) => {
    if (data.NODE_ENV === 'production') {
      if (!process.env.MONGODB_URI) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'MONGODB_URI is strictly required in production environment',
          path: ['MONGODB_URI']
        });
      }
      if (!process.env.JWT_ACCESS_SECRET || process.env.JWT_ACCESS_SECRET.length < 32) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'JWT_ACCESS_SECRET must be explicitly provided in production and at least 32 characters long',
          path: ['JWT_ACCESS_SECRET']
        });
      }
      if (!process.env.JWT_REFRESH_SECRET || process.env.JWT_REFRESH_SECRET.length < 32) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'JWT_REFRESH_SECRET must be explicitly provided in production and at least 32 characters long',
          path: ['JWT_REFRESH_SECRET']
        });
      }
      if (process.env.ADMIN_DEFAULT_PASSWORD === 'AdminSecurePassword123!') {
        console.warn('⚠️ WARNING: Using default ADMIN_DEFAULT_PASSWORD in production is not recommended. Please change it in your environment variables.');
      }
    }
  });

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ FATAL: Invalid environment variables configuration:');
  console.error(JSON.stringify(parsed.error.flatten().fieldErrors, null, 2));
  process.exit(1);
}

export const env = parsed.data;

