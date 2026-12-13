"use client";

import { useGetAll } from "@/hooks/useGetAll";
import Link from "next/link";
import { IoIosArrowDown } from "react-icons/io";
import { RxDashboard } from "react-icons/rx";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

export const CategoryDropdown = () => {
  const { data: categories } = useGetAll(
    "categories",
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/category`,
    {
      page: 1,
      limit: 100,
      sort: "asc",
    },
  );

  return (
    <div className="hidden lg:block">
      <DropdownMenu>
        {/* Trigger */}
        <DropdownMenuTrigger asChild>
          <div className="flex items-center gap-2 rounded-l-lg px-3 py-3 transition hover:bg-slate-100 dark:hover:bg-slate-800">
            <RxDashboard className="text-lg text-blue-600" />

            <span className="text-lg font-medium text-[#131045] dark:text-white">
              ক্যাটাগরি
            </span>

            <IoIosArrowDown className="h-4 w-4" />
          </div>
        </DropdownMenuTrigger>

        {/* Dropdown Content */}
        <DropdownMenuContent
          align="start"
          className="max-h-80 overflow-y-auto custom-scroll"
        >
          {categories?.data?.map((item) => (
            <DropdownMenuItem
              key={item._id}
              asChild
              className="cursor-pointer font-kohinoor"
            >
              <Link href={`/${item.slug}`}>{item.nameinBangla}</Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
