import { z } from "zod";

export const bookzodSchema = z.object({
  nameInBangla: z.string().min(1, "Name in Bangla is required").max(200),

  nameInEnglish: z.string().min(1, "Name in English is required").max(200),

  translator: z.string().max(200).optional(),

  bookSlug: z.string().optional(),

  authorId: z.string().min(1, "Author is required"),
  publisherId: z.string().min(1, "Publisher is required"),
  categoryId: z.string().min(1, "Category is required"),

  isbn: z.string().max(200).optional(),
  series: z.string().max(200).optional(),
  edition: z.string().max(200).optional(),

  coverType: z.string().max(200).optional(),
  coverDesigner: z.string().max(200).optional(),

  numberOfPages: z.string().optional(),
  stock: z.coerce.number().min(0).optional(),

  sku: z.string().optional(),

  language: z.string().default("bangla"),

  dimension: z.string().optional(),

  readingAge: z.string().optional(),

  condition: z.string().optional(),

  flap: z.string().optional(),

  lookInside: z.string().optional(),

  cover: z.string().optional(),

  year: z.string().optional(),

  story: z.string().optional(),
  desc: z.string().optional(),

  discount: z.coerce.number().min(0).max(100).default(0),

  coverPrice: z.coerce.number().min(0, "Cover price required"),

  salePrice: z.coerce.number().min(0, "Sale price required"),

  saleType: z.string().min(1, "Sale type is required"),

  preOrderDate: z.string().optional(),

  relatedBooks: z.string().optional(),

  status: z.coerce.number().min(0),

  country: z.string().optional(),

  weight: z.coerce.number().optional(),

  color: z.string().optional(),
  isEditor: z.boolean().optional(),

  relatedBooks: z
    .array(z.string())
    .max(3, "You can select a maximum of 3 related books")
    .default([]),
});
