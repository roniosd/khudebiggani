import { ConnectDB } from "@/lib/DatabaseConnection";
import { imageUrl } from "@/lib/seo";
import CategoryModel from "@/models/Category.model";
import CategorySearch from "@/components/Application/Website/Category/CategorySearch";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "সকল ক্যাটাগরি | BookMark",
  description: "BookMark-এর সকল বইয়ের ক্যাটাগরি দেখুন।",
};

const CategoriesPage = async () => {
  await ConnectDB();
  const categories = await CategoryModel.find({ status: 1 })
    .sort({ position: 1, nameinBangla: 1 })
    .lean();

  return (
    <div className="bg-[#F8F9FB] pb-20 pt-6 sm:pt-10">
      <div className="contener">
        <div className="mb-7 flex items-end justify-between gap-4 sm:mb-10">
          <div className="relative">
            <p className="mb-2 text-sm font-medium text-[#F7A509]">BookMark</p>
            <h1 className="text-2xl font-bold text-[#131045] sm:text-4xl">
              সকল ক্যাটাগরি
            </h1>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              আপনার পছন্দের বই খুঁজে নিন ক্যাটাগরি অনুযায়ী।
            </p>
            <span className="hidden rounded-full bg-amber-400 px-4 py-2 text-sm font-medium text-white shadow-sm sm:block absolute top-2 -right-5">
              {categories.length}টি ক্যাটাগরি
            </span>
          </div>

          <CategorySearch />
        </div>

        {categories.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {categories.map((category) => (
              <Link
                key={category._id.toString()}
                href={`/${category.slug || category._id}`}
                data-category-search-card
                data-category-search-value={`${category.nameinBangla} ${category.nameinEnglish || ""} ${category.slug || ""}`.toLowerCase()}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F7A509]/40 hover:shadow-lg"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-[#FFF8E8]">
                  <Image
                    src={
                      category.img
                        ? imageUrl(`uploads/${category.img}`)
                        : imageUrl("uploads/Default-Banner-category.png")
                    }
                    alt={category.nameinEnglish || category.nameinBangla}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
                </div>
                <div className="p-3 sm:p-4">
                  <h2 className="line-clamp-2 text-sm font-semibold leading-6 text-[#131045] transition-colors group-hover:text-[#F7A509] sm:text-base">
                    {category.nameinBangla}
                  </h2>
                  {category.nameinEnglish && (
                    <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                      {category.nameinEnglish}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white px-5 py-16 text-center text-slate-500 shadow-sm">
            কোনো ক্যাটাগরি পাওয়া যায়নি।
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriesPage;
