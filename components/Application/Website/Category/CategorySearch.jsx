"use client";

import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";

export default function CategorySearch() {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const search = query.trim().toLowerCase();
    document.querySelectorAll("[data-category-search-card]").forEach((card) => {
      card.hidden = search && !card.dataset.categorySearchValue.includes(search);
    });
  }, [query]);

  return (
    <div className="relative w-sm max-w-2xl">
      <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-slate-400" />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="ক্যাটাগরি খুঁজুন..."
        aria-label="ক্যাটাগরি খুঁজুন"
        className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-sm text-[#131045] outline-none transition focus:border-[#F7A509] focus:ring-4 focus:ring-[#F7A509]/10"
      />
    </div>
  );
}
