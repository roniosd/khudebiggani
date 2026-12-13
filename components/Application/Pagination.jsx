import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export const Pagination = ({
  page,
  setPage,
  totalPages,
  limit = 12,
  total,
}) => {
  const getPages = (current, total) => {
    const pages = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);

      if (current > 3) pages.push("...");

      const start = Math.max(2, current - 1);
      const end = Math.min(total - 1, current + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      if (current < total - 2) pages.push("...");

      pages.push(total);
    }

    return pages;
  };

  if (!totalPages) return null;

  return (
    (
      <div className="mt-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        {/* Info */}
        <div className="text-sm text-slate-600 dark:text-slate-400">
          Showing{" "}
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {page * limit}
          </span>{" "}
          from{" "}
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {total}
          </span>{" "}
          data
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between gap-2 lg:justify-end">
          {/* PREVIOUS */}
          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>

          {/* PAGE NUMBERS */}
          <div
            className="
        hidden items-center gap-1 rounded-xl border border-slate-200 
        bg-white p-1 shadow-sm
        dark:border-slate-700
        dark:bg-slate-900
        lg:flex
      "
          >
            {getPages(page, totalPages).map((p, i) =>
              p === "..." ? (
                <span
                  key={i}
                  className="px-2 text-slate-400 dark:text-slate-500"
                >
                  ...
                </span>
              ) : (
                <button
                  key={i}
                  onClick={() => setPage(p)}
                  className={`
              flex size-8 items-center justify-center rounded-lg
              text-sm font-medium transition-all
              ${
                page === p
                  ? `
                    bg-slate-900 text-white
                    dark:bg-slate-100 dark:text-slate-900
                  `
                  : `
                    text-slate-700 hover:bg-slate-100
                    dark:text-slate-300 dark:hover:bg-slate-800
                  `
              }
            `}
                >
                  {p}
                </button>
              ),
            )}
          </div>

          {/* NEXT */}
          <Button
            variant="outline"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    )
  );
};
