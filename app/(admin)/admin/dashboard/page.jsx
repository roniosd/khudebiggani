"use client";

import { ADMIN_BOOK_ADD, ADMIN_TODAY_REPORT } from "@/routes/AdminPanelRoute";
import Link from "next/link";
import { Stats } from "./Stats";
import { useGetAll } from "@/hooks/useGetAll";
import { SalesOverview } from "./SalesOverview";
import { RecentOrders } from "./RecentOrders";
import { BestSellerBook } from "./BestSellerBook";
import { QuickAction } from "@/components/Application/Admin/Dashboard/QuickAction";
import { Download } from "lucide-react";
import { useAdministrator } from "@/hooks/useAdministrator";
import { useSelector } from "react-redux";
export const usePermit = () => {
  const auth = useSelector((store) => store.authStore.adminauth);
  const { data: admin } = useAdministrator(auth?._id);
  const permissions = admin?.admin?.permissions ?? [];

  return (key) => permissions.includes(key);
};

export const Dashboard = () => {
  const { data } = useGetAll("dashboard", "/api/dashboard");
  const isPermit = usePermit();

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-100 md:p-6">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monitor sales, books, customers and recent activity.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={ADMIN_BOOK_ADD}
            className="rounded bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-emerald-700"
          >
            + Add New Book
          </Link>

          {isPermit("backup") && (
            <Link
              href="/api/backup"
              className="inline-flex items-center justify-center gap-2 rounded border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download size={16} />
              Download Backup
            </Link>
          )}
          {isPermit("report") && (
            <Link
              href={ADMIN_TODAY_REPORT}
              className="rounded border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Today Report
            </Link>
          )}
        </div>
      </div>

      {/* Stats */}
      <Stats {...data?.data} />

      {/* Main Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left Content */}
        <div className="space-y-6 xl:col-span-8">
          {/* Sales Overview */}
          <SalesOverview />

          {/* Recent Orders */}
          <RecentOrders />
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6 xl:col-span-4">
          {/* Quick Actions */}
          <QuickAction />
          {/* Top Selling Books */}
          <BestSellerBook {...data?.data} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
