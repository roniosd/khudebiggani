"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { AdministratorColumns } from "@/lib/Columns";
import {
  ADMIN_ADMINISTRATOR_ADD,
  ADMIN_ADMINISTRATOR_EDIT,
} from "@/routes/AdminPanelRoute";
import { Plus } from "lucide-react";
import { useState } from "react";

export const AdministratorTable = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("administrator", "/api/administrator", {
    page,
    limit,
    q: debouncedQuery,
  });
console.log(data);

  return (
    <DataTableList
      columns={AdministratorColumns}
      title={"Administrator List"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      data={data?.data}
      url={ADMIN_ADMINISTRATOR_ADD}
      button={"Add Administrator"}
      buttonIcon={<Plus />}
      editlink={ADMIN_ADMINISTRATOR_EDIT}
      queryKey="administrator"
      apiEndPoint="/api/administrator/delete"
    />
  );
};
