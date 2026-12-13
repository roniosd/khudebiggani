import {
  ADMIN_CATEGORY_ADD,
  ADMIN_CATEGORY_SHOW,
  ADMIN_READER_SHOW,
  ADMIN_ORDERS,
  ADMIN_BOOK_ADD,
  ADMIN_BOOK_SHOW,
  ADMIN_AUTHOR_SHOW,
  ADMIN_AUTHOR_ADD,
  ADMIN_PUBLICATION_ADD,
  ADMIN_PUBLICATION_SHOW,
  ADMIN_MEDIA_SHOW,
  ADMIN_ADMINISTRATOR_ADD,
  ADMIN_ADMINISTRATOR_SHOW,
  ADMIN_ROLE_SHOW,
  ADMIN_ROLE_ADD,
  ADMIN_COLLECTION_ADD,
  ADMIN_COLLECTION_SHOW,
  ADMIN_BLOG_SHOW,
  ADMIN_REVIEW_SHOW,
  ADMIN_SLIDER_ADD,
  ADMIN_SLIDER_SHOW,
  ADMIN_MENUS_SHOW,
  ADMIN_SETTING_UPDATE,
  ADMIN_HOMESETTING_ADD,
  ADMIN_SUBSCRIBERS_SHOW,
  ADMIN_SMSGATEWAY_ADD,
  ADMIN_PAGE_ADD,
  ADMIN_PAGE_SHOW,
  ADMIN_ORDERS_ADD,
  ADMIN_LIBRARY_ADD,
  ADMIN_LIBRARY_SHOW,
  ADMIN_BLOG_ADD,
  ADMIN_AUTHORCLAIM_SHOW,
  ADMIN_ACTIVITY,
} from "@/routes/AdminPanelRoute";

import {
  Activity,
  BookOpenCheck,
  DiamondPlus,
  House,
  HouseHeart,
  Images,
  LayoutDashboard,
  Library,
  ListTree,
  Menu,
  Package,
  PenSquare,
  PersonStanding,
  PersonStandingIcon,
  RadioTowerIcon,
  Redo,
  ShoppingBasket,
  Sliders,
} from "lucide-react"; 
import { BsPersonStanding } from "react-icons/bs";
import { IoShareSocial } from "react-icons/io5";
import { MdPending } from "react-icons/md";

const createSubmenu = (addUrl, showUrl, entityName, options = []) => [
  {
    title: `Add ${entityName}`,
    url: addUrl,
    icon: DiamondPlus,
  },
  {
    title: `All ${entityName}`,
    url: showUrl,
    icon: ListTree,
  },
  ...options,
];

export const AdminMenuItems = [
  {
    title: "Dashboard",
    url: "/admin/dashboard",
    icon: House,
  },

  {
    title: "Category",
    url: "#",
    icon: LayoutDashboard,
    submenu: createSubmenu(ADMIN_CATEGORY_ADD, ADMIN_CATEGORY_SHOW, "Category"),
  },

  {
    title: "Author",
    url: "#",
    icon: PersonStanding,
    submenu: createSubmenu(ADMIN_AUTHOR_ADD, ADMIN_AUTHOR_SHOW, "Author"),
  },

  {
    title: "Books",
    url: "#",
    icon: ShoppingBasket,
    submenu: createSubmenu(ADMIN_BOOK_ADD, ADMIN_BOOK_SHOW, "Book"),
  },

  {
    title: "Publication",
    url: "#",
    icon: ShoppingBasket,
    submenu: createSubmenu(
      ADMIN_PUBLICATION_ADD,
      ADMIN_PUBLICATION_SHOW,
      "Publication",
    ),
  },

  {
    title: "Collection",
    url: "#",
    icon: Library,
    submenu: createSubmenu(
      ADMIN_COLLECTION_ADD,
      ADMIN_COLLECTION_SHOW,
      "Collection",
    ),
  },

  {
    title: "Page",
    url: "#",
    icon: Package,
    submenu: createSubmenu(ADMIN_PAGE_ADD, ADMIN_PAGE_SHOW, "Page"),
  },

  {
    title: "Blog",
    url: "#",
    icon: PenSquare,
    submenu: createSubmenu(ADMIN_BLOG_ADD, ADMIN_BLOG_SHOW, "Blog"),
  },

  {
    title: "Administrator",
    url: "#",
    icon: PersonStanding,
    submenu: createSubmenu(
      ADMIN_ADMINISTRATOR_ADD,
      ADMIN_ADMINISTRATOR_SHOW,
      "Administrator",
    ),
  },
  {
    title: "Orders",
    url: "#",
    icon: BsPersonStanding,
    submenu: createSubmenu(ADMIN_ORDERS_ADD, ADMIN_ORDERS, "orders", [
      {
        title: `All Pending Order`,
        url: `${ADMIN_ORDERS}?status=Pending`,
        icon: MdPending,
      },
    ]),
  },

  {
    title: "Slider",
    url: "#",
    icon: Sliders,
    submenu: createSubmenu(ADMIN_SLIDER_ADD, ADMIN_SLIDER_SHOW, "Slider"),
  },
  {
    title: "Library",
    url: "#",
    icon: HouseHeart,
    submenu: createSubmenu(ADMIN_LIBRARY_ADD, ADMIN_LIBRARY_SHOW, "Library"),
  },
  {
    title: "Setting",
    url: "#",
    icon: Menu,
    submenu: [
      {
        title: "Site Setting",
        url: ADMIN_SETTING_UPDATE,
        icon: Package,
      },
      {
        title: "Social Setting",
        url: `${ADMIN_SETTING_UPDATE}?social=true`,
        icon: IoShareSocial,
      },
      {
        title: "Menus Setting",
        url: ADMIN_MENUS_SHOW,
        icon: Menu,
      },
      {
        title: "Homepage Setting",
        url: ADMIN_HOMESETTING_ADD,
        icon: LayoutDashboard,
      },
      {
        title: "SMS Gateway",
        url: ADMIN_SMSGATEWAY_ADD,
        icon: RadioTowerIcon,
      },
    ],
  },

  {
    title: "Role Management",
    url: ADMIN_ROLE_ADD,
    icon: Redo,
  },
  {
    title: "Readers",
    url: ADMIN_READER_SHOW,
    icon: PersonStandingIcon,
  },
  {
    title: "Author Claim",
    url: ADMIN_AUTHORCLAIM_SHOW,
    icon: BookOpenCheck,
  },
  {
    title: "Review & Rating",
    url: ADMIN_REVIEW_SHOW,
    icon: RadioTowerIcon,
  },

  {
    title: "Media",
    url: ADMIN_MEDIA_SHOW,
    icon: Images,
  },

  {
    title: "Subscribers",
    url: ADMIN_SUBSCRIBERS_SHOW,
    icon: PersonStanding,
  },
  {
    title: "Activity",
    url: ADMIN_ACTIVITY,
    icon: Activity,
  },
];
