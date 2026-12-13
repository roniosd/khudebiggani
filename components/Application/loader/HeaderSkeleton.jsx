export const HederSkeleton = () => {
  const items = Array.from({ length: 6 });
  return (
    <div className="relative animate-pulse flex flex-col lg:flex-row gap-5 py-1">
      {items.map((_, idx) => (
        <div
          key={idx}
          className="h-3 w-40 bg-gray-200 rounded-md animate-pulse shadow-amber-100 shadow"
        />
      ))}
    </div>
  );
};
