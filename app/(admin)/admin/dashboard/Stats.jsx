import { StatCard } from "@/components/Application/Admin/Dashboard/StatsCard";

export const Stats = ({
  totalBooks,
  totalOrders,
  totalRevenue,
  totalCustomers,
}) => {
  const stats = [
    {
      title: "Total Books",
      value: totalBooks?.toLocaleString(),
      icon: "📚",
    },
    {
      title: "Total Orders",
      value: totalOrders?.toLocaleString(),
      icon: "🛒",
    },
    {
      title: "Revenue",
      value: `Tk.${totalRevenue?.toLocaleString()}`,
      icon: "💰",
    },
    {
      title: "Customers",
      value: totalCustomers?.toLocaleString(),
      icon: "👥",
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <StatCard key={item.title} {...item} />
      ))}
    </div>
  );
};
