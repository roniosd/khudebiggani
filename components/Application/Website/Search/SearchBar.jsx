"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";
import { useDebounce } from "use-debounce";
import { CiSearch } from "react-icons/ci";
import { AddressCardSkeleton } from "../../Skeleton/AddressCardSkeleton";

export default function Search({ autoFocus = false }) {
  const itemRefs = useRef([]);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const boxRef = useRef(null);
  const pathname = usePathname();

  const [activeIndex, setActiveIndex] = useState(0);
  const [debouncedQuery] = useDebounce(query, 400);
  useEffect(() => {
    const handler = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    setOpen(false);
    if (`/${query}` !== pathname) setQuery("");
  }, [pathname]);

  const router = useRouter();
  const fetchProducts = async () => {
    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/products?q=${debouncedQuery}&limit=20&status=1`,
    );

    return data;
  };

  const { data, isLoading } = useQuery({
    queryKey: ["search_products", debouncedQuery],
    queryFn: fetchProducts,
    enabled: !!debouncedQuery,
  });

  useEffect(() => {
    setActiveIndex(0);
  }, [data]);
  useEffect(() => {
    const el = itemRefs.current[activeIndex];
    if (el) {
      el.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    }
  }, [activeIndex]);

  useEffect(() => {
    if (!open || !data?.data?.length) return;

    const onKey = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % data.data.length);
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + data.data.length) % data.data.length);
      }

      if (e.key === "Enter") {
        router.push(`/product/${data.data[activeIndex].bookSlug}`);
        setOpen(false);
      }

      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, data, activeIndex, router]);

  return (
    <div ref={boxRef} className="relative flex min-w-0 flex-1">
      {/* Trigger */}
      <div className="flex flex-1 items-center w-full pr-3  border-s">
        <input
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="আপনার কাঙ্ক্ষিত বইটি খুঁজুন…"
          className="w-full min-w-0 px-3 py-3 text-left text-base border-r outline-0"
        />
        <Link
          href={query ? `/${encodeURIComponent(query)}` : "#"}
          aria-disabled={!query}
          onClick={(event) => {
            if (!query) event.preventDefault();
            setOpen(false);
          }}
          className="text-gray-500 pl-3"
        >
          <CiSearch size={20} color="#EE3E33" />
        </Link>
      </div>

      <div
        className={`absolute z-1000 ${
          open && query ? "top-full" : "hidden"
        } left-0 mt-0.5 w-full rounded-md border bg-white shadow lg:w-2xl`}
      >
        <div className="">
          {/* Results */}
          <ScrollArea className="h-100 max-h-100">
            {isLoading &&
              Array.from({ length: 5 }).map((_, index) => (
                <AddressCardSkeleton key={index} />
              ))}

            {!isLoading && query && !data?.data?.length && (
              <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                <div className="mb-3 rounded-full bg-gray-100 p-4">
                  <CiSearch size={28} className="text-gray-400" />
                </div>

                <h3 className="text-base font-semibold text-gray-700">
                  কোনো বই পাওয়া যায়নি
                </h3>

                <p className="mt-1 max-w-sm text-sm text-gray-500">
                  আপনার সার্চ করা বইটি খুঁজে পাওয়া যায়নি। অন্য কোনো নাম বা
                  কীওয়ার্ড দিয়ে চেষ্টা করুন।
                </p>
              </div>
            )}
            {data?.data?.map(
              (
                {
                  nameInBangla,
                  salePrice,
                  bookSlug,
                  cover,
                  nameInEnglish,
                  publisherId,
                },
                index,
              ) => (
                <Link
                  ref={(el) => (itemRefs.current[index] = el)}
                  key={index}
                  href={`/${bookSlug}`}
                  onClick={() => setOpen(false)}
                  className={`flex gap-4 p-2 ${
                    index === activeIndex ? "bg-muted" : "hover:bg-muted/50"
                  }`}
                >
                  <Image
                    src={
                      cover && publisherId
                        ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${publisherId}/${encodeURIComponent(cover)}`
                        : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/default-book.png`
                    }
                    alt={nameInEnglish}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="rounded object-cover"
                  />

                  <div>
                    <p className="font-medium">{nameInBangla}</p>
                    <p className="text-sm text-gray-500">
                      Tk.{Math.ceil(salePrice)}
                    </p>
                  </div>
                </Link>
              ),
            )}
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}
