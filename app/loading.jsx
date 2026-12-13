export const Loading = () => {
  return (
    <div className="contener bg-white dark:bg-slate-600  px-4 py-6 space-y-8">
      <BannerSkeleton />
      <CategorySkeleton />
      <BookGridSkeleton />
      <BookGridSkeleton />
    </div>
  );
};

export default Loading;
export const BookGridSkeleton = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <BookCardSkeleton key={i} />
      ))}
    </div>
  );
};
export const BookCardSkeleton = () => {
  return (
    <div className="border rounded-lg p-2">
      <Skeleton className="w-full h-44 mb-3" />
      <Skeleton className="w-3/4 h-4 mb-2" />
      <Skeleton className="w-1/2 h-3 mb-2" />
      <Skeleton className="w-1/3 h-4" />
    </div>
  );
};
export const CategorySkeleton = () => {
  return (
    <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mt-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <Skeleton className="w-14 h-14 rounded-lg" />
          <Skeleton className="w-12 h-3" />
        </div>
      ))}
    </div>
  );
};
const Skeleton = ({ className = "" }) => (
  <div
    className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded ${className}`}
  />
);

export const BannerSkeleton = () => {
  return <Skeleton className="w-full h-70 rounded-lg" />;
};
