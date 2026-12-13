import { SectionHeader } from "@/components/Global/SectionHeader";
import SingleProduct from "../Product/SingleProduct";
import { cn } from "@/lib/utils";

export const BookCollection = ({ title, books, url, className, length }) => {
  return (
    <div className="contener bg-white p-2 my-4 lg:my-5">
      <SectionHeader title={title} url={url} />
      <div className="w-full">
        <div
          className={cn(
            "grid grid-cols-2 gap-x-1 md:grid-cols-3 lg:grid-cols-6",
            className,
            books?.length < 6 && "lg:grid-cols-5",
          )}
        >
          {books?.map((book, index) => (
            <div key={index} className="min-w-0 px-1.5 lg:px-3">
              <SingleProduct {...book} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
