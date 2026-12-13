import { cn } from "@/lib/utils";

export default function SingleProductSkeleton({ layout = "grid", className }) {
  return (
    <div
      className="py-5 px-2 lg:px-5 relative animate-pulse
        border rounded-md bg-white
      "
    >
      <div
        className={cn(
          `flex ${layout !== "grid" ? "flex-row gap-3" : "flex-col"}`,
          className
        )}
      >
        {/* Image Skeleton */}
        <div className="w-full lg:w-40 h-50 bg-slate-200 rounded-md" />

        {/* Text Skeleton */}
        <div className="mt-3.5 w-full space-y-3">
          <div className="h-4 bg-slate-200 rounded w-3/4" />
          <div className="h-3 bg-slate-200 rounded w-1/2" />

          <div className="flex gap-3">
            <div className="h-5 bg-slate-200 rounded w-24" />
            <div className="h-4 bg-slate-200 rounded w-20" />
          </div>

          {layout !== "grid" && (
            <div className="space-y-2">
              <div className="h-3 bg-slate-200 rounded w-full" />
              <div className="h-3 bg-slate-200 rounded w-5/6" />
              <div className="h-3 bg-slate-200 rounded w-4/6" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
