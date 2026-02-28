import { z } from 'zod/v4';

// ── Auth Validation ─────────────────────────────────────────
export const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.email('Please provide a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(100),
});

export type SignupInput = z.infer<typeof signupSchema>;

export const loginSchema = z.object({
  email: z.email('Please provide a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginInput = z.infer<typeof loginSchema>;

// ── Job Validation ──────────────────────────────────────────
export const createJobSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters').max(100),
  company: z.string().min(2, 'Company must be at least 2 characters').max(100),
  location: z.string().min(2, 'Location must be at least 2 characters').max(100),
  category: z.string().min(2, 'Category is required').max(50),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  jobType: z.enum(['Full-Time', 'Part-Time', 'Remote', 'Contract', 'Internship']).default('Full-Time'),
});

export type CreateJobInput = z.infer<typeof createJobSchema>;

// ── Application Validation ──────────────────────────────────
export const createApplicationSchema = z.object({
  jobId: z.number().int().positive('Job ID is required'),
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.email('Please provide a valid email address'),
  resumeLink: z.url('Resume link must be a valid URL'),
  coverNote: z.string().min(10, 'Cover note must be at least 10 characters').max(2000),
});

export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;

// ── Query Params Validation ─────────────────────────────────
export const jobsQuerySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  location: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(12),
});

export type JobsQueryInput = z.infer<typeof jobsQuerySchema>;
