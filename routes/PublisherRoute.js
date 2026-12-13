import { BookOpen, LayoutDashboard, Settings } from "lucide-react";

export const PUBLISHER_DASHBORD = "/publisher/dashboard";
//book Route
export const PUBLISHER_BOOK_ADD = "/publisher/book/add";
export const PUBLISHER_BOOK_SHOW = "/publisher/book";
export const PUBLISHER_SETTING = "/publisher/setting";
export const PUBLISHER_BOOK_EDIT = (id) =>
  id ? `/publisher/book/edit/${id}` : "";

export const PUBLISHER_SIGNIN = "/control-publisher/signin";
export const PublisherRoute = [
  {
    title: "Dashboard",
    href: PUBLISHER_DASHBORD,
    icon: LayoutDashboard,
  },
  {
    title: "Books",
    href: PUBLISHER_BOOK_SHOW,
    icon: BookOpen,
  },
  {
    title: "Settings",
    href: PUBLISHER_SETTING,
    icon: Settings,
  },
];
