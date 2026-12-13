"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { Reviewcolumns } from "@/lib/Columns";
import { ADMIN_REVIEW_DETAILS } from "@/routes/AdminPanelRoute";
import { useState } from "react";

export const ReviewTabel = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("bookreview", "/api/bookreview", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={Reviewcolumns}
      title={"All Bookreview"}
      total={data?.total}
      data={data?.data}
      isPending={isPending}
      queryKey="bookreview"
      showlink={ADMIN_REVIEW_DETAILS}
      apiEndPoint="/api/bookreview/delete-all"
      {...{ limit, page, setPage, setLimit, setQuery, query }}
    />
  );
};
