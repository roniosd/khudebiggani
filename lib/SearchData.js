import {
  ADMIN_CATEGORY_ADD,
  ADMIN_CATEGORY_SHOW,
  ADMIN_COUPON_ADD,
  ADMIN_COUPON_SHOW,
  ADMIN_READER_SHOW,
  ADMIN_DASHBORD,
  ADMIN_MEDIA_SHOW,
  ADMIN_BOOK_ADD,
  ADMIN_BOOK_SHOW,
  ADMIN_REVIEW_SHOW,
} from "@/routes/AdminPanelRoute";

const searchData = [
  {
    label: "Dashboard",
    description: "View website analytics and reports",
    url: ADMIN_DASHBORD,
    keywords: ["dashboard", "overview", "analytics", "insights"],
  },
  {
    label: "Category",
    description: "Manage product categories",
    url: ADMIN_CATEGORY_SHOW,
    keywords: ["category", "product category"],
  },
  {
    label: "Add Category",
    description: "Add new product categories",
    url: ADMIN_CATEGORY_ADD,
    keywords: ["add category", "new category"],
  },
  {
    label: "Book",
    description: "Manage all book listings",
    url: ADMIN_BOOK_SHOW,
    keywords: ["books", "book list"],
  },
  {
    label: "Add Book",
    description: "Add a new book to the catalog",
    url: ADMIN_BOOK_ADD,
    keywords: ["new book", "add book"],
  },
  {
    label: "Coupon",
    description: "Manage active discount coupons",
    url: ADMIN_COUPON_SHOW,
    keywords: ["discount", "promo", "coupon"],
  },
  {
    label: "Add Coupon",
    description: "Create a new discount coupon",
    url: ADMIN_COUPON_ADD,
    keywords: ["add coupon", "new coupon", "promotion", "offers"],
  },
  {
    label: "Orders",
    description: "Manage customer orders",
    url: "",
    keywords: ["orders"],
  },
  {
    label: "Customers",
    description: "View and manage customer information",
    url: ADMIN_READER_SHOW,
    keywords: ["customers", "users"],
  },
  {
    label: "Review",
    description: "Manage customer reviews and feedback",
    url: ADMIN_REVIEW_SHOW,
    keywords: ["ratings", "feedback"],
  },

  {
    label: "Media",
    description: "Manage website media files",
    url: ADMIN_MEDIA_SHOW,
    keywords: ["images", "videos"],
  },
];

export default searchData;
