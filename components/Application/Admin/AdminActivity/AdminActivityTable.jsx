"use client";

import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import dayjs from "dayjs";
import { useState } from "react";

const columns = [
  {
    name: "Admin",
    selector: (row) => row.adminId?.fullname || "Unknown admin",
    sortable: true,
  },
  {
    name: "Email",
    selector: (row) => row.adminId?.email || "-",
  },
  {
    name: "Module",
    selector: (row) => row.modelType,
    sortable: true,
  },
  {
    name: "Action",
    selector: (row) => row.action,
    sortable: true,
  },
  {
    name: "Changes",
    cell: (row) => (
      <div className="line-clamp-2 hover:line-clamp-none hover:cursor-col-resize" >
        {Object.keys(row.changes || {}).length
          ? Object.keys(row.changes).join(", ")
          : "-"}
      </div>
    ),
    grow: 2,
  },
  {
    name: "Date",
    selector: (row) => dayjs(row.createdAt).format("DD MMM YYYY hh:mm A"),
    sortable: true,
  },
];

export const AdminActivityTable = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);
  const { data, isPending } = useGetAll(
    "admin-activity",
    "/api/adminactivity",
    { page, limit, q: debouncedQuery },
  );

  return (
    <DataTableList
      columns={columns}
      title="Admin Activity"
      total={data?.total}
      data={data?.data}
      isPending={isPending}
      queryKey="admin-activity"
      {...{ limit, page, setPage, setLimit, setQuery, query }}
    />
  );
};
