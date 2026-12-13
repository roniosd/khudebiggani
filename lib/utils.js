import { addIntoCart } from "@/reducer/CartReducer";
import { addIntoWish } from "@/reducer/WishlistReducer";
import axios from "axios";
import { clsx } from "clsx";
import { toast } from "react-toastify";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/* escape regex */
export const escapeRegex = (text) =>
  text?.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const handelAddToCart = async ({
  _id,
  nameInBangla,
  cover,
  publisherId,
  salePrice,
  bookSlug,
  discount,
  coverPrice,
  authorBnName = " ",
  qty = 1,
  dispatch,
  auth,
  queryClient,
}) => {
  const productData = {
    productId: _id,
    nameInBangla,
    cover:
      cover && publisherId
        ? `/uploads/${publisherId}/${encodeURIComponent(cover)}`
        : `/uploads/default-book.png`,
    salePrice,
    bookSlug,
    discount,
    coverPrice,
    qty,
    confirm: 0,
  };

  dispatch(addIntoCart(productData));
  if (auth) {
    try {
      const { data } = await axios.post("/api/cart/add", {
        readerId: auth?._id,
        productId: _id,
        productName: nameInBangla,
        author: authorBnName,
        cover:
          cover && publisherId
            ? `/uploads/${publisherId}/${encodeURIComponent(cover)}`
            : `/uploads/default-book.png`,
        price: salePrice,
        coverPrice,
        quantity: Number(qty),
      });
      if (!data.success) throw new Error(data.message);
      toast.success(`${nameInBangla} বইটি কার্টে যুক্ত হয়েছে!`);
      queryClient.invalidateQueries(["carts"]);
    } catch (error) {
      toast.error(error?.message || "Errrrr!");
    }
  } else toast.success(`${nameInBangla} বইটি কার্টে(local) যুক্ত হয়েছে!`);
};

export const handelAddToWish = async ({
  _id,
  nameInBangla,
  cover,
  publisherId,
  salePrice,
  bookSlug,
  discount,
  coverPrice,
  qty = 1,
  dispatch,
}) => {
  const productData = {
    productId: _id,
    nameInBangla,
    cover:
      cover && publisherId
        ? `/uploads/${publisherId}/${encodeURIComponent(cover)}`
        : `/uploads/default-book.png`,
    salePrice,
    bookSlug,
    discount,
    coverPrice,
    qty,
    confirm: 0,
  };

  dispatch(addIntoWish(productData));
  toast.success("উইশলিস্ট আপডেট করা হয়েছে ❤️");
};

export const txnBg = {
  Pending: "bg-yellow-500",
  Complete: "bg-green-500",
  Failed: "bg-red-800",
};

export const deliBg = {
  Pending: "bg-[#3ABCFA]",
  Pending2: "bg-[#D1F7FF]",

  ReadyToShip: "bg-[#22C55E]",
  ReadyToShip2: "bg-[#DCFCE7]",

  Shipped: "bg-[#6366F1]",
  Shipped2: "bg-[#E0E7FF]",

  Delivered: "bg-[#0CE39A]",
  Delivered2: "bg-[#DBF8EC]",

  Cancel: "bg-[#FF675E]",
  Cancel2: "bg-[#FFE9E9]",
};

export const formatBanglaDate = (date, options = {}) => {
  if (!date) return "";

  const d = new Date(date);

  if (Number.isNaN(d.getTime())) return date;

  return new Intl.DateTimeFormat("bn-BD", {
    year: "numeric",
    ...options,
  }).format(d);
};

export const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "RD";

export const getAvatarColor = (name = "") =>
  [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-cyan-500",
    "bg-orange-500",
    "bg-emerald-500",
  ][[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 10];

export const slugifyfn = (text = "") => {
  if (text == null) return "";

  return String(text)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .toLowerCase()
    .trim()
    .replace(/[^\u0980-\u09FFa-z0-9\s-]/gi, "") // Keep Bangla, English, numbers
    .replace(/\s+/g, "-") // Spaces -> -
    .replace(/-+/g, "-") // Multiple - -> single -
    .replace(/^-+|-+$/g, ""); // Remove leading/trailing -
};

export const cleanText = (
  text,
  fallback = "বই আমাদের অবসরের সঙ্গী, আমাদের সুখ ও দুঃখের সঙ্গী। বই আমাদের দেয় আনন্দ, খুলে দেয় আমাদের জ্ঞানের চোখ।",
) =>
  text
    ?.replace(/<[^>]*>?/gm, "")
    ?.replace(/\s+/g, " ")
    ?.trim()
    ?.slice(0, 160) || fallback;

export const copyText = async (value) => {
  if (!value) return;
  return await navigator.clipboard.writeText(String(value));
};

/* Money is shown with Latin digits and thousands separators (৳1,020.00),
   which is how prices appear across the store. */
export const taka = (value = 0) =>
  `৳${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

/* Counts read as Bangla numerals (৩টি বই). */
export const bnNum = (value = 0) => Number(value || 0).toLocaleString("bn-BD");

/* Percent saved off the cover price, rounded. Returns 0 when there is no
   discount so callers can skip the badge entirely. */
export const discountPercent = (coverPrice, price) => {
  const cover = Number(coverPrice) || 0;
  const sale = Number(price) || 0;
  if (cover <= 0 || sale >= cover) return 0;
  return Math.round(((cover - sale) / cover) * 100);
};
