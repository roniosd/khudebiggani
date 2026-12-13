/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { CommandItem } from "@/components/ui/command";
import { Slider } from "@/components/ui/slider";
import { useIsMobile } from "@/hooks/use-mobile";
import { useGetAll } from "@/hooks/useGetAll";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AccorContent } from "./AccorContent";
import { TitleLabel } from "./TitleLabel";
const WrapFilter = ({ children, showFilter, setShowFilter }) => {
  const ismobile = useIsMobile();

  return ismobile ? (
    <Sheet
      className="border relative"
      open={showFilter}
      onOpenChange={() => setShowFilter(false)}
    >
      <SheetContent className={"block min-h-screen overflow-auto"} side="left">
        <SheetHeader>
          <SheetTitle>Filter</SheetTitle>
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  ) : (
    <>{children}</>
  );
};

export const Filter = ({
  hide = "",
  showFilter,
  setShowFilter,
  searchparams = {},
}) => {
  const queryclient = useQueryClient();
  const router = useRouter();
  const params = useSearchParams();
  const pathname = usePathname();
  const url = pathname;
  const [price, setPrice] = useState([0, 3000]);
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [publishers, setPublishers] = useState([]);

  const { data } = useGetAll(
    "filterdata",
    "/api/products/filters",
    searchparams,
  );
  const filtercategories = hide !== "categories" ? data?.categories : [];
  const filterpublishers = hide !== "publishers" ? data?.publishers : [];
  const filterauthors = hide !== "authors" ? data?.authors : [];

  const updateFilter = (key, values, prices) => {
    queryclient.invalidateQueries(["products"]);
    const newParams = new URLSearchParams(params.toString());
    if (values?.length) newParams.set(key, values.join(","));
    else if (prices?.length) {
      newParams.set("min-price", prices[0]);
      newParams.set("max-price", prices[1]);
    } else newParams.delete(key);
    setShowFilter(false);
    router.push(`${url}?${newParams.toString()}`);
  };

  useEffect(() => {
    const cat = params.get("categories");
    const pub = params.get("publishers");
    const author = params.get("authors");
    setAuthors(author ? author.split(",") : []);
    setPublishers(pub ? pub.split(",") : []);
    setCategories(cat ? cat.split(",") : []);
  }, [params]);

  return (
    <WrapFilter {...{ showFilter, setShowFilter }}>
      <div
        className={`lg:bg-white rounded-md px-3 py-4 transition-transform duration-300 h-fit sticky top-40`}
      >
        <h1 className="font-semibold text-2xl text-[#11142D] pb-3 hidden lg:block">
          Apply Filter
        </h1>
        {params.size > 0 && (
          <Button variant={"outline"} className={"w-full mb-6"} asChild>
            <Link href={url}>Clear Filter</Link>
          </Button>
        )}
        <Accordion
          defaultValue={["0", "1", "2", "3", "4"]}
          className="space-y-4"
          type="multiple"
        >
          {filterauthors?.length > 0 && (
            <AccorContent item="0" title="Choose Authors">
              {filterauthors?.map((auth) => (
                <CommandItem
                  key={auth.authorSlug}
                  value={`${auth.bn_author} ${auth.en_author || ""}`}
                >
                  <TitleLabel
                    name="authors"
                    values={authors}
                    setValues={setAuthors}
                    key={auth.authorSlug}
                    value={auth.authorSlug}
                    title={auth.bn_author}
                    updateFilter={updateFilter}
                  />
                </CommandItem>
              ))}
            </AccorContent>
          )}
          {filterpublishers?.length > 0 && (
            <AccorContent item="1" title="Choose Publisher">
              {filterpublishers?.map((publisher) => (
                <CommandItem
                  key={publisher.publisherSlug}
                  value={`${publisher.bn_publication} ${publisher.en_publication || ""}`}
                >
                  <TitleLabel
                    name="publishers"
                    values={publishers}
                    setValues={setPublishers}
                    key={publisher.publisherSlug}
                    value={publisher.publisherSlug}
                    title={publisher.bn_publication}
                    updateFilter={updateFilter}
                  />{" "}
                </CommandItem>
              ))}
            </AccorContent>
          )}

          {filtercategories?.length > 0 && (
            <AccorContent item="2" title="Shop by Category">
              {filtercategories?.map((cat) => (
                <CommandItem
                  key={cat.slug}
                  value={`${cat.nameinBangla} ${cat.nameinEnglish || ""}`}
                >
                  {" "}
                  <TitleLabel
                    name="categories"
                    values={categories}
                    setValues={setCategories}
                    value={cat.slug}
                    title={cat.nameinBangla}
                    updateFilter={updateFilter}
                  />
                </CommandItem>
              ))}
            </AccorContent>
          )}

          <AccorContent item="4" title="Price" isSearch={false}>
            <Slider
              className={"cursor-pointer py-5"}
              onValueChange={(value) => {
                setPrice(value);
              }}
              defaultValue={[0, 3000]}
              max={3000}
              step={1}
            />
            <div className="flex justify-between items-center">
              <h1>Tk.{price[0]}</h1>
              <h1>Tk.{price[1]}</h1>
            </div>
            <Button
              onClick={() => updateFilter("", "", price)}
              className={"w-full mt-6"}
            >
              Apply Price Filter
            </Button>
          </AccorContent>
        </Accordion>
      </div>
    </WrapFilter>
  );
};
