"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { Authorcolumns } from "@/lib/Columns";
import { ADMIN_AUTHOR_ADD, ADMIN_AUTHOR_EDIT } from "@/routes/AdminPanelRoute";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

export const AuthrorTabel = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("authors", "/api/author", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={Authorcolumns}
      title={"Authors List"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      data={data?.data}
      url={ADMIN_AUTHOR_ADD}
      button={"Add Author"}
      buttonIcon={<Plus />}
      editlink={ADMIN_AUTHOR_EDIT}
      queryKey="authors"
      apiEndPoint="/api/author/delete"
    />
  );
};
