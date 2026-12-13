"use client";

import { useQuery } from "@tanstack/react-query";
import SingleProduct from "../Product/SingleProduct";
import axios from "axios";
import { Pagination } from "../../Pagination";
import { ProductTopBar } from "../Product/ProductTopBar";
import { useState } from "react";
import { NoProductFound } from "../Product/NoProductFound";
import { Filter } from "../Filter/Filter";
import { useSearchParams } from "next/navigation";
import { PageTop } from "@/components/Global/PageTop";
import SingleProductSkeleton from "../../loader/SingleProductSkeleton";

export const SearchPage = ({ search }) => {
  const searchparams = useSearchParams().toString();
  const [layout, setLayout] = useState("grid");
  const [sort, setSort] = useState("def");
  const [page, setPage] = useState(1);
  const [showFilter, setShowFilter] = useState(false);

  const fetchProducts = async () => {
    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/products?q=${search}&page=${page}&sort=${sort}&limit=12&${searchparams}&status=1`,
    );
    return data;
  };

  const { data, error, isLoading } = useQuery({
    queryKey: ["products", search, sort, page, searchparams],
    queryFn: fetchProducts,
    keepPreviousData: true,
  });

  if (!data?.data?.length && !isLoading)
    return <NoProductFound isFilter={searchparams} />;

  const breadcrumb = [
    {
      label: "Products",
      url: "/product",
    },
    {
      label: "Search Product",
    },
  ];
  return (
    <>
      <PageTop {...{ breadcrumb }} />
      <div className="contener grid  lg:grid-cols-4 gap-5 pb-5">
        <Filter
          searchparams={{
            q: search,
          }}
          {...{ showFilter, setShowFilter }}
        />
        <div className="col-span-full lg:col-span-3">
          {/* TOP BAR */}
          <ProductTopBar
            {...{
              setPage,
              layout,
              setLayout,
              sort,
              setSort,
              setShowFilter,
            }}
            title={`You Searched for <b>‘${search}’</b>`}
          />

          {/* PRODUCTS */}
          <div className="bg-white p-5 mt-5 rounded-sm">
            <div
              className={`grid ${
                layout === "grid"
                  ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
                  : layout === "compact"
                    ? "grid-cols-2 gap-3"
                    : "grid-cols-1 gap-3"
              }`}
            >
              {isLoading &&
                Array.from({ length: 12 }).map((_, i) => (
                  <SingleProductSkeleton key={i} layout={layout} />
                ))}
              {error && <p>Error loading products</p>}

              {data?.data?.map((item) => (
                <SingleProduct key={item._id} {...item} layout={layout} />
              ))}
            </div>

            <Pagination
              page={page}
              setPage={setPage}
              limit={data?.data?.length}
              total={data?.total}
              totalPages={data?.totalPages}
            />
          </div>
        </div>
      </div>
    </>
  );
};
