import z from "zod";

export const createOrderSchema = (isTrue) =>
  z.object({
    readerId: z.string().optional(),
    fullname: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    shippingcharge: z.coerce.number().min(0),
    amount: z.coerce.number().min(0),
    orderbooks: z.array(z.string()).default([]),

    ...(!isTrue
      ? {
          districts: z.string().min(1, "District is required"),
          city: z.string().min(1, "Thana / Upazila is required"),
          address: z.string().min(5, "Street address is required"),
        }
      : {}),
  });

export const defaultCreateOrderValues = {
  readerId: "",
  fullname: "",
  phone: "",
  email: "",
  note: "",
  districts: "",
  city: "",
  address: "",
  shippingcharge: 60,
  amount: 60,
  orderbooks: [],
};

export const sectionTitleClass =
  "flex items-center gap-3 border-b border-slate-200 px-8 pb-6 text-xl font-bold text-slate-900 dark:border-slate-700 dark:text-slate-100";
