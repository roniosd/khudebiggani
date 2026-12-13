"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { AuthorClaimcolumns, Readercolumns } from "@/lib/Columns";
import { ADMIN_READER_DETAILS } from "@/routes/AdminPanelRoute";
import { useState } from "react";

export const ReaderTabel = ({ isAuthorClaim }) => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("readers", "/api/readers", {
    page,
    limit,
    q: debouncedQuery,
    isClaim: isAuthorClaim || null,
  });

  return (
    <DataTableList
      columns={isAuthorClaim ? AuthorClaimcolumns : Readercolumns}
      title={isAuthorClaim ? "Author Claim Request" : "All Readers"}
      total={data?.total}
      data={data?.data}
      isPending={isPending}
      queryKey="readers"
      showlink={isAuthorClaim ? null : ADMIN_READER_DETAILS}
      {...{ limit, page, setPage, setLimit, setQuery, query }}
    />
  );
};
