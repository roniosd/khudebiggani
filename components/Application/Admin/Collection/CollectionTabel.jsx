"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { Collectioncolumns } from "@/lib/Columns";
import {
  ADMIN_COLLECTION_ADD,
  ADMIN_COLLECTION_EDIT,
} from "@/routes/AdminPanelRoute";
import { Plus } from "lucide-react";
import { useState } from "react";

export const CollectionTabel = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("collections", "/api/collection", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={Collectioncolumns}
      title={"Collections"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      data={data?.data}
      url={ADMIN_COLLECTION_ADD}
      button={"Add Collection"}
      buttonIcon={<Plus />}
      editlink={ADMIN_COLLECTION_EDIT}
      queryKey="collections"
      apiEndPoint="/api/collection/delete"
    />
  );
};
