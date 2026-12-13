export const SITE_HOME = "/";
export const READER_SIGNUP = "/auth/signup";
export const READER_SIGNIN = "/auth/signin";
export const READER_PROFILE = "/reader/myprofile";
export const READER_SETTING = "/reader/setting";
export const READER_BLOG = "/reader/blog";
export const READER_ORDER = "/reader/order";
export const READER_ADDRESS = "/reader/address";
export const READER_REVIEW = "/reader/review";
export const READER_WISHLIST = "/reader/wishlist";
export const READER_ORDER_SHOW = (id) => `/reader/order?id=${id}`;

import {
  FaUser,
  FaStar,
  FaHeart,
  FaCog,
  FaBookOpen,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdShoppingBag } from "react-icons/md";

export const UserRoute = [
  {
    path: READER_PROFILE,
    icon: <FaUser />,
    label: "আমার প্রোফাইল",
  },

  {
    path: READER_REVIEW,
    icon: <FaStar />,
    label: "রিভিউস সমূহ",
  },

  {
    path: READER_BLOG,
    icon: <FaBookOpen />,
    label: "গল্প সমূহ",
  },

  {
    path: READER_ORDER,
    icon: <MdShoppingBag />,
    label: "অর্ডারস সমূহ",
  },

  {
    path: READER_SETTING,
    icon: <FaCog />,
    label: "সেটিংস",
  },

  {
    path: READER_ADDRESS,
    icon: <FaLocationDot />,
    label: "ঠিকানা সমূহ",
  },

  {
    path: READER_WISHLIST,
    icon: <FaHeart />,
    label: "উইশলিস্ট সমূহ",
  },
];
