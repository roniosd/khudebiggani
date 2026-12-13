"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useGetAll } from "@/hooks/useGetAll";
import { Ordercolumns } from "@/lib/Columns";

import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { ADMIN_ORDERS_ADD } from "@/routes/AdminPanelRoute";
import { useSearchParams } from "next/navigation";

export const OrderTable = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);
  const searchparams = useSearchParams();
  const status = searchparams.get("status");

  const { data, isPending } = useGetAll("orders", "/api/order", {
    page,
    limit,
    q: debouncedQuery,
    txstatus: status || "Complete",
  });

  return (
    <DataTableList
      columns={Ordercolumns}
      title={"Order List"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      button={"Add Order"}
      data={data?.data}
      url={ADMIN_ORDERS_ADD}
    />
  );
};
