import {
  BookPlus,
  ShoppingCart,
  FolderPlus,
  Building2,
  MenuSquare,
  ArrowRight,
} from "lucide-react";
import {
  ADMIN_CATEGORY_ADD,
  ADMIN_MENUS_SHOW,
  ADMIN_ORDERS,
  ADMIN_BOOK_ADD,
  ADMIN_PUBLICATION_ADD,
} from "@/routes/AdminPanelRoute";
import { DasboardSectionHeader } from "./DasboardSectionHeader";
import Link from "next/link";
const menus = [
  {
    url: ADMIN_BOOK_ADD,
    label: "Add New Book",
    icon: BookPlus,
  },
  {
    url: ADMIN_ORDERS,
    label: "Manage Orders",
    icon: ShoppingCart,
  },
  {
    url: ADMIN_CATEGORY_ADD,
    label: "Add Category",
    icon: FolderPlus,
  },
  {
    url: ADMIN_PUBLICATION_ADD,
    label: "Add Publication",
    icon: Building2,
  },
  {
    url: ADMIN_MENUS_SHOW,
    label: "Manage Menus",
    icon: MenuSquare,
  },
];
export const QuickAction = (params) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <DasboardSectionHeader
        title={"Quick Actions"}
        subtitle={" Frequently used shortcuts"}
      />
      <div className="space-y-3">
        {menus.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.url}
              href={action.url}
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 transition hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-emerald-900/30"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-emerald-100 p-2 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                  <Icon size={18} />
                </div>

                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {action.label}
                </span>
              </div>

              <ArrowRight
                size={18}
                className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
};
