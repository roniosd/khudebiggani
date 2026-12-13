/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import searchData from "@/lib/SearchData";
import Fuse from "fuse.js";
import { Search } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

function SearchComponent() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState([]);

  const options = {
    keys: ["label", "description", "keywords"],
    threshold: 0.3,
  };

  const fuse = new Fuse(searchData, options);

  useEffect(() => {
    if (query?.trim() === "") {
      setResult([]);
      return;
    }

    const data = fuse.search(query);
    if (data) setOpen(true);
    setResult(data);
  }, [query]);

  return (
    <div className="hidden lg:block py-4 w-md relative">
      <div className="flex">
        {/* Input */}
        <Input
          placeholder="Search here..."
          className="rounded-e-none border-r-0 focus-visible:ring-0
    focus-visible:ring-offset-0
    focus:outline-none
    focus:border-0
    outline-none
  "
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {/* Icon Box */}
        <span
          onClick={() => setOpen(!open)}
          className="flex items-center px-3 bg-gray-200 dark:bg-gray-700 rounded-e-lg border border-l-0"
        >
          <Search className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </span>
      </div>

      {/* Results */}
      {result.length > 0 && open && (
        <Card className="mt-3 shadow-sm border absolute top-full left-0 w-100 ">
          <CardHeader>
            <CardTitle className="text-lg">Search Result</CardTitle>
          </CardHeader>

          <CardContent className="space-y-1 max-h-100 overflow-auto">
            {result.map((item, index) => (
              <div
                onClick={() => setOpen(false)}
                key={index}
                className="p-2 rounded-lg border bg-gray-50 dark:bg-gray-800 z-100"
              >
                <Link href={item.item.url || "#"}>
                  <h1 className="font-semibold text-md">
                    {item.item.label} {/* Fixed: item.item.label */}
                  </h1>

                  {item.item.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                      {item.item.description}
                    </p>
                  )}
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default SearchComponent;
