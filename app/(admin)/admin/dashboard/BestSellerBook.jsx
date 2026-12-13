export const BestSellerBook = ({ bestSellingBooks }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          Top Selling Books
        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          Best performing inventory
        </p>
      </div>

      <div className="space-y-4">
        {bestSellingBooks?.map((book, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-lg font-bold text-emerald-700">
                {index + 1}
              </div>

              <div>
                <h3 className="font-semibold text-slate-700 dark:text-slate-200">
                  {book.productName}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Sold: {book.totalSold}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Total Revenue: Tk.{book.revenue}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
