"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { Blogcolumns } from "@/lib/Columns";
import { ADMIN_BLOG_ADD, ADMIN_BLOG_EDIT } from "@/routes/AdminPanelRoute";
import { Plus } from "lucide-react";
import { useState } from "react";

export const BlogTabel = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("blogs", "/api/blog", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={Blogcolumns}
      title={"Blogs"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      data={data?.data}
      url={ADMIN_BLOG_ADD}
      button={"Add Blog"}
      buttonIcon={<Plus />}
      queryKey="blogs"
      apiEndPoint="/api/blog/delete"
    />
  );
};
