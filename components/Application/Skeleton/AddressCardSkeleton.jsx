import { Skeleton } from "@/components/ui/skeleton";

export const AddressCardSkeleton = ({ isHeader }) => {
  return (
    <div className="w-full rounded border bg-white p-4">
      {/* Top Row */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-28 rounded" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>

        <div className="flex gap-2">
          <Skeleton className="h-5 w-5 rounded" />
          <Skeleton className="h-5 w-5 rounded" />
        </div>
      </div>

      {/* Name */}
      <Skeleton className="mb-3 h-5 w-40 rounded" />

      {/* Address */}
      <div className="mt-1 flex items-start gap-2">
        <Skeleton className="mt-1 h-4 w-4 rounded-full" />

        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-2/3 rounded" />
        </div>
      </div>

      {/* Phone */}
      <div className="mt-4 flex items-center gap-2">
        <Skeleton className="h-4 w-4 rounded-full" />
        <Skeleton className="h-4 w-32 rounded" />
      </div>
    </div>
  );
};
