import { z } from "zod";

export const zodSchema = z.object({
  /* =========================
     🔐 Authentication
  ========================== */
  orderbooks: z.array(z.string()).default([]),
  apikey: z.string().min(3, "App key must be at least 3 characters"),
  sender: z.string().min(3, "Sender must be at least 3 characters"),
  name: z.string().trim().min(2).max(100),
  readerPhoto: z.string().optional(),
  email_or_phone: z.string(),
  fullname: z.string().trim().min(2).max(100),
  username: z.string().min(3, "Username must be at least 3 characters"),
  shortBio: z.string().max(120, "Keep your bio under 120 characters."),
  email: z.string().trim().email({ message: "Invalid email address" }),
  password: z
    .string({
      required_error: "Password is required",
    })
    .min(8, {
      message: "Password must be at least 8 characters",
    })
    .max(128, {
      message: "Password must not exceed 128 characters",
    })
    .regex(/(?=.*[a-z])/, {
      message: "Password must contain at least one lowercase letter",
    })
    .regex(/(?=.*[A-Z])/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/(?=.*\d)/, {
      message: "Password must contain at least one number",
    })
    .regex(/(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])/, {
      message: "Password must contain at least one special character",
    }),

  otp: z
    .string({ required_error: "OTP is required" })
    .trim()
    .regex(/^\d{6}$/, {
      message: "Enter a valid 6-digit OTP (numbers only)",
    }),

  role: z.string().min(3, "Select at least one role."),
  img: z.string().optional(),
  svgIcon: z.string().optional(),
  isIconCategory: z.boolean(),

  postdes: z.string().min(100, "গল্প কমপক্ষে ১০০ অক্ষরের হতে হবে।"),

  titleInBangla: z.string().min(3, "শিরোনাম কমপক্ষে ৩ অক্ষরের হতে হবে/"),
  postimg: z.string().optional(),
  postCategory: z.string().min(1, "Select at least one category"),
  actions: z.array(z.string().min(1, "Select at least one category")),
  /* =========================
     🏷️ Product
  ========================== */
  title: z.string().trim().min(1),
  slug: z.string().trim().toLowerCase().min(3),
  url: z.string().trim().toLowerCase().min(3),
  description: z.string().optional(),
  category: z.string().min(2),
  author: z.string().min(1),
  excerpt: z.string().optional(),
  template: z.string().optional(),
  sku: z.string().min(1),
  code: z.string().min(1),
  cover: z.string().min(1),
  media: z.array(z.string().min(1)),

  mrp: z.coerce.number().min(0).max(10000),
  sellPrice: z.coerce.number().min(0),
  coverPrice: z.coerce.number().min(0),
  amount: z.coerce.number().min(0),
  discount: z.coerce.number().min(0).max(100),
  shippingcharge: z.coerce.number().min(0),
  price: z.coerce.number().positive(),
  quantity: z.coerce.number().int().min(1),

  /* =========================
     🎟️ Coupon
  ========================== */
  minAmount: z.coerce.number().min(1),
  couponDiscount: z.coerce.number().min(1),
  validity: z.coerce.date(),

  /* =========================
     ⭐ Review
  ========================== */
  review: z.string().min(1).max(5000),
  rating: z.coerce.number().min(1).max(5),

  /* =========================
     🛒 Cart / Relation
  ========================== */
  user: z
    .string()
    .trim()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid reader ID"),
  readerId: z
    .string()
    .trim()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid reader ID"),

  productId: z.string(),
  bookId: z.string(),
  writer: z.string(),
  bookName: z.string(),
  product: z.string(),
  confirm: z.boolean(),

  /* =========================
     📍 Address
  ========================== */
  fullname: z.string().min(3).max(100),
  phone: z.string().min(11).max(15),
  altPhone: z.string().min(11).max(15),

  address: z.string().min(5).max(300),
  address1: z.string().max(300),
  address2: z.string().max(300),
  city: z.string().min(2),
  state: z.string().min(2),
  districts: z.string().min(2),
  postcode: z.string().min(4).max(10),
  defaultAddress: z.boolean(),

  /* =========================
     🖼️ Misc
  ========================== */
  alt: z.string().trim(),

  productName: z.string().trim(),
  nameinBangla: z.string().trim(),
  nameinEnglish: z.string().trim(),
  categoryType: z.string().trim(),
  description: z.string().optional(),
  image: z.string().trim(),
  img: z.string().trim(),
  position: z.coerce.number().min(1),
  status: z.coerce.number().min(0),
  books: z.array(z.string().min(5, "Select at least five book")),

  authorSlug: z.string().trim(),
  bn_author: z.string().trim(),
  en_author: z.string().trim(),
  social: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  dob: z.string().optional(),
  photo: z.string().optional(),
  bio: z.string().optional(),
  gender: z.string().trim(),
  award: z.string().optional(),

  nameInBangla: z.string().min(1, "Name in Bangla is required").max(200),

  nameInEnglish: z.string().min(1, "Name in English is required").max(200),

  translator: z.string().max(200).optional(),

  bookSlug: z.string().optional(),

  uid: z.string().min(1, "User ID is required"),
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

  video: z.string().optional(),

  year: z.string().optional(),

  story: z.string().optional(),
  desc: z.string().optional(),

  discount: z.coerce.number().min(0).max(100).default(0),

  coverPrice: z.coerce.number().min(0, "Cover price required"),

  salePrice: z.coerce.number().min(0, "Sale price required"),

  saleType: z.string().min(1, "Sale type is required"),

  preOrderDate: z.string().optional(),

  relatedBooks: z.optional(),

  status: z.coerce.number().min(0),

  country: z.string().optional(),

  weight: z.coerce.number().optional(),

  color: z.string().optional(),
  isAdmin: z.coerce.number().optional(),
  isPublisher: z.coerce.number().optional(),

  // slider
  slidertitle: z
    .string()
    .min(3, "Slider title must be at least 3 characters")
    .max(150, "Slider title is too long"),

  btntext: z
    .string()
    .min(2, "Button text is required")
    .max(50, "Button text is too long"),

  btnlink: z
    .string()
    .min(1, "Button link is required")
    .url("Please enter a valid URL"),

  imgurl: z.string().optional(),

  alttext: z
    .string()
    .min(2, "Alt text is required")
    .max(120, "Alt text is too long"),

  sliderCategoryId: z.string().min(1, "Please select a slider category"),

  sliderStatus: z.string().min(1, "Please select slider status"),

  item: z
    .string()
    .min(1, "Menu item is required")
    .max(100, "Menu item is too long"),

  type: z.string().min(1, "Type is required"),

  routeType: z.string().min(1, "Route type is required"),

  route: z.string().optional().or(z.literal("")),

  place: z.string().optional(),

  parentId: z.string().optional().nullable(),

  isActive: z.boolean(),

  showInFrontPage: z.boolean(),
});
