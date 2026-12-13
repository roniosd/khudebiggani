"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { Readercolumns, Subscribercolumns } from "@/lib/Columns";
import { useState } from "react";

export const Subscribers = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("subscription", "/api/subscription", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={Subscribercolumns}
      title={"All subscription"}
      total={data?.total}
      data={data?.data}
      isPending={isPending}
      queryKey="subscription"
      {...{ limit, page, setPage, setLimit, setQuery, query }}
    />
  );
};
