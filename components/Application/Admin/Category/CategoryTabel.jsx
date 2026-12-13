"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { Categorycolumns } from "@/lib/Columns";
import {
  ADMIN_CATEGORY_ADD,
  ADMIN_CATEGORY_EDIT,
} from "@/routes/AdminPanelRoute";
import { Plus } from "lucide-react";
import { useState } from "react";

export const CategoryTable = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("categories", "/api/category", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={Categorycolumns}
      title={"Categories"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      data={data?.data}
      url={ADMIN_CATEGORY_ADD}
      button={"Add Category"}
      buttonIcon={<Plus />}
      editlink={ADMIN_CATEGORY_EDIT}
      queryKey="categories"
      apiEndPoint="/api/category/delete"
    />
  );
};
