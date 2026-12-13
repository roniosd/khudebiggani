import { z } from "zod";

export const publicationSchema = z.object({
  en_publication: z
    .string()
    .min(2, "English publication name is required")
    .max(200, "Maximum 200 characters allowed"),

  bn_publication: z
    .string()
    .min(2, "Bangla publication name is required")
    .max(200, "Maximum 200 characters allowed"),

  publisher: z.string().optional().or(z.literal("")),

  established: z.string().optional().or(z.literal("")),

  publisherSlug: z
    .string()
    .min(2, "Publisher slug is required")
    .regex(
      /^[a-z0-9-]+$/,
      "Slug must contain only lowercase letters, numbers, and hyphens",
    ),

  website: z
    .string()
    .url("Enter a valid website URL")
    .optional()
    .or(z.literal("")),

  address: z
    .string()
    .max(500, "Maximum 500 characters allowed")
    .optional()
    .or(z.literal("")),

  award: z
    .string()
    .max(500, "Maximum 500 characters allowed")
    .optional()
    .or(z.literal("")),

  description: z
    .string()
    .max(2000, "Maximum 2000 characters allowed")
    .optional()
    .or(z.literal("")),

  tnt: z
    .string()
    .regex(/^(\+8801|01)[3-9]\d{8}$/, "Enter a valid Bangladeshi phone number")
    .optional()
    .or(z.literal("")),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),

  photo: z.string().optional().or(z.literal("")),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .optional()
    .or(z.literal("")),

  bm_discount: z.coerce
    .number()
    .min(0, "Discount cannot be negative")
    .max(100, "Discount cannot exceed 100"),

  re_discount: z.coerce
    .number()
    .min(0, "Discount cannot be negative")
    .max(100, "Discount cannot exceed 100"),

  pre_discount: z.coerce
    .number()
    .min(0, "Discount cannot be negative")
    .max(100, "Discount cannot exceed 100"),

  showInFrontPage: z.boolean().default(false),

  status: z.coerce.number().min(0, "Status is required"),
});
