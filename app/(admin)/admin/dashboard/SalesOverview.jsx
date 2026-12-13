"use client";

import { useState } from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { useGetAll } from "@/hooks/useGetAll";
import { DasboardSectionHeader } from "@/components/Application/Admin/Dashboard/DasboardSectionHeader";

export function SalesOverview() {
  const [period, setPeriod] = useState("week");

  const { data, isLoading } = useGetAll(
    ["sale_report", period],
    `/api/dashboard/sales?period=${period}`,
  );

  const chartConfig = {
    sales: {
      label: "Sales",
      color: "#5d0ec0",
    },
  };

  return (
    <div className="rounded-2xl border bg-background p-6 shadow-sm">
      <DasboardSectionHeader
        title="Revenue"
        subtitle="Today's sales"
        revenue={data?.totalRevenue}
        period={period}
        setPeriod={setPeriod}
      />

      {isLoading ? (
        <div className="flex h-87.5 items-center justify-center">
          Loading...
        </div>
      ) : (
        <ChartContainer config={chartConfig} className="h-87.5 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data?.chartData}>
              <XAxis dataKey="label" tickLine={false} axisLine={false} />

              <XAxis dataKey="label" />

              <YAxis />

              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />

              <Bar dataKey="sales" fill="#5d0ec0" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      )}
    </div>
  );
}
