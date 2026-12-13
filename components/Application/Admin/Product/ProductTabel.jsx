"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { Productcolumns } from "@/lib/Columns";
import { ADMIN_BOOK_ADD, ADMIN_BOOK_EDIT } from "@/routes/AdminPanelRoute";
import {
  PUBLISHER_BOOK_ADD,
  PUBLISHER_BOOK_EDIT,
} from "@/routes/PublisherRoute";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";

export const ProductTabel = ({ isAdmin }) => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const auth = useSelector((store) => store.authStore.publisherauth);
  const debouncedQuery = useDebounce(query);
  const { data, isPending } = useGetAll("products", "/api/products", {
    page,
    limit,
    sort: "latest",
    q: debouncedQuery,
    publisherId: isAdmin ? filter : auth?._id,
  });
  const { data: getpublication } = useGetAll(
    "publisherOptions",
    "/api/options",
    {
      model: "publisher",
    },
  );

  const publicationoptions = getpublication?.data?.map((pub) => ({
    label: pub.bn_publication,
    label2: pub.en_publication,
    value: pub._id,
  }));
  return (
    <DataTableList
      columns={Productcolumns}
      title="All Books"
      total={data?.total}
      {...{
        query,
        setQuery,
        page,
        limit,
        setPage,
        setLimit,
        isPending,
        setFilter,
        filter,
      }}
      filteroptions={publicationoptions || []}
      data={data?.data}
      url={isAdmin ? ADMIN_BOOK_ADD : PUBLISHER_BOOK_ADD}
      button={"Add Book"}
      buttonIcon={<Plus />}
      queryKey="products"
      editlink={isAdmin ? ADMIN_BOOK_EDIT : PUBLISHER_BOOK_EDIT}
      apiEndPoint="/api/products/delete"
    />
  );
};
