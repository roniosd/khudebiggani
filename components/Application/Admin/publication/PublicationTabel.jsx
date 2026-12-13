"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { PublisherColumns } from "@/lib/Columns";
import {
  ADMIN_PUBLICATION_ADD,
  ADMIN_PUBLICATION_EDIT,
} from "@/routes/AdminPanelRoute";
import { Plus } from "lucide-react";
import { useState } from "react";

export const PublicationTabel = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("publisher", "/api/publisher", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={PublisherColumns}
      title={"Publisher List"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      data={data?.data}
      url={ADMIN_PUBLICATION_ADD}
      button={"Add Publication"}
      buttonIcon={<Plus />}
      editlink={ADMIN_PUBLICATION_EDIT}
      queryKey="publisher"
      apiEndPoint="/api/publisher/delete"
    />
  );
};
