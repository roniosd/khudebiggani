"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { PageColumns, Pagecolumns } from "@/lib/Columns";
import { ADMIN_PAGE_ADD, ADMIN_PAGE_EDIT } from "@/routes/AdminPanelRoute";
import { Plus } from "lucide-react";
import { useState } from "react";

export const PageTabel = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("pages", "/api/page", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={PageColumns}
      title={"Pages"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      data={data?.data}
      url={ADMIN_PAGE_ADD}
      button={"Add Page"}
      editlink={ADMIN_PAGE_EDIT}
      buttonIcon={<Plus />}
      queryKey="pages"
      apiEndPoint="/api/page/delete"
    />
  );
};
