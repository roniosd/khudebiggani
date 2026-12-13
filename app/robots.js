import { siteUrl } from "@/lib/seo";

// Public
const publicApi = [
  "/api/menus",
  "/api/category",
  "/api/products",
  "/api/author",
  "/api/publisher",
  "/api/collection",
  "/api/blog",
  "/api/bookreview",
  "/api/comments",
  "/api/slider",
  "/api/ads",
  "/api/homepagesetting",
  "/api/siteSetting",
  "/api/serachBySlug",
];

// Private
const privateApi = [
  "/api/auth/",
  "/api/cart",
  "/api/order",
  "/api/listorder",
  "/api/payment",
  "/api/bkash",
  "/api/readers",
  "/api/readermedia",
  "/api/contectaddress",
  "/api/subscription",
  "/api/library",
  "/api/upload",
  "/api/media",
  "/api/defaultimages",
  "/api/backup",
  "/api/dashboard",
  "/api/administrator",
  "/api/permissions",
  "/api/role",
  "/api/actions",
  "/api/activitylog",
  "/api/adminactivity",
  "/api/smsgateway",
];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", ...publicApi],
        disallow: [
          "/admin/",
          "/cart",
          "/checkout",
          "/payment/",
          ...privateApi,
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
