"use client";

import {
  BookOpen,
  UserRound,
  Newspaper,
  Building2,
  Tags,
  ShoppingCart,
  MessageSquare,
} from "lucide-react";

import { useGetAll } from "@/hooks/useGetAll";
import { StatCard } from "@/components/Application/Admin/Dashboard/StatsCard";
import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";
import dayjs from "dayjs";
import { DasboardSectionHeader } from "@/components/Application/Admin/Dashboard/DasboardSectionHeader";
import { useState } from "react";

export default function TodayReport() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const { data, isLoading } = useGetAll(
    ["todayreport", date],
    `/api/dashboard/todayreport?date=${date}`,
  );

  const report = data?.today ?? {};

  const stats = [
    {
      title: "Books Added",
      value: report.books,
      icon: <BookOpen size={28} />,
      color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    },
    {
      title: "Authors Added",
      value: report.authors,
      icon: <UserRound size={28} />,
      color:
        "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    },
    {
      title: "Blogs Published",
      value: report.blogs,
      icon: <Newspaper size={28} />,
      color:
        "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    },
    {
      title: "Publishers",
      value: report.publishers,
      icon: <Building2 size={28} />,
      color:
        "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    },
    {
      title: "Categories",
      value: report.categories,
      icon: <Tags size={28} />,
      color: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
    },
    {
      title: "Orders Today",
      value: report.orders,
      icon: <ShoppingCart size={28} />,
      color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400",
    },
    {
      title: "Customers",
      value: report.customers,
      icon: <UserRound size={28} />,
      color:
        "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    },
    {
      title: "Reviews",
      value: report.reviews,
      icon: <MessageSquare size={28} />,
      color:
        "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 mt-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-36 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    );
  }
  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Today Activity",
    },
  ];
  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />

      <DasboardSectionHeader
        title="Today's Activity"
        subtitle="There is showing activity"
        {...{ date, setDate }}
      />
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            {...item}
            description={dayjs(date).format("DD MMMM YYYY")}
          />
        ))}
      </div>
    </div>
  );
}
