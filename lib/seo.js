export const siteUrl = (process.env.NEXT_PUBLIC_BASE_URL || "https://khudebiggani.org")
  .trim()
  .replace(/\/$/, "");
export const imageUrl = (path, fallback = "default-book.png") => {
  const base = (process.env.NEXT_PUBLIC_IMAGE_BASE_URL || siteUrl).replace(/\/$/, "");
  return path ? `${base}/${path.replace(/^\/+/, "")}` : `${base}/uploads/${fallback}`;
};

export const cleanText = (value, fallback = "") =>
  String(value || fallback).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
