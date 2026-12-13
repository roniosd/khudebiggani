"use client";
import { DataTableList } from "@/components/Global/DataTableList";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAll } from "@/hooks/useGetAll";
import { Couponcolumns } from "@/lib/Columns";
import { ADMIN_COUPON_ADD, ADMIN_COUPON_EDIT } from "@/routes/AdminPanelRoute";
import { Plus } from "lucide-react";
import { useState } from "react";

export const CouponTabel = () => {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const { data, isPending } = useGetAll("coupons", "/api/coupon", {
    page,
    limit,
    q: debouncedQuery,
  });

  return (
    <DataTableList
      columns={Couponcolumns}
      title={"Coupons"}
      total={data?.total}
      {...{ query, setQuery, page, limit, setPage, setLimit, isPending }}
      data={data?.data}
      url={ADMIN_COUPON_ADD}
      button={"Add Coupon"}
      buttonIcon={<Plus />}
      editlink={ADMIN_COUPON_EDIT}
      queryKey="coupons"
      apiEndPoint="/api/coupon/delete"
    />
  );
};
