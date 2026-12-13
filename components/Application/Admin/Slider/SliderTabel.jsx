"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { Slidercolumns } from "@/lib/Columns";
import { ADMIN_SLIDER_ADD, ADMIN_SLIDER_EDIT } from "@/routes/AdminPanelRoute";
import { Plus } from "lucide-react";
import { useState } from "react";

export const SliderTabel = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("sliders", "/api/slider", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={Slidercolumns}
      title={"Sliders"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      data={data?.data}
      url={ADMIN_SLIDER_ADD}
      button={"Add Slider"}
      editlink={ADMIN_SLIDER_EDIT}
      buttonIcon={<Plus />}
      queryKey="sliders"
      apiEndPoint="/api/slider/delete"
    />
  );
};
