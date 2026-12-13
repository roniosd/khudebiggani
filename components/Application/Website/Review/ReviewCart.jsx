import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const ReviewCard = ({
  bookName,
  rating,
  cover,
  review,
  readerName,
  publisherId,
  index,
  slug,
  author,
}) => {
  const renderStars = () =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={
          i < rating ? "text-[#F7A509] fill-[#F7A509]" : "text-white/40"
        }
      />
    ));

  const bgColors = [
    "bg-[linear-gradient(248.23deg,_#35C38B_2.08%,_#1B7867_105.19%)]",
    "bg-[linear-gradient(248.23deg,_#5C6871_2.08%,_#233248_105.19%)]",
    "bg-[linear-gradient(248.23deg,_#FD9A1B_2.08%,_#9E6816_105.19%)]",
    "bg-[linear-gradient(248.23deg,_#1E60E0_2.08%,_#16459E_105.19%)]",
  ];

  return (
    /* Added overflow-visible and relative positioning */

    <div
      className={`relative my-6 flex h-60 cursor-pointer flex-col justify-between rounded-sm p-4 text-white lg:my-10 lg:p-6 ${
        bgColors[index % 4]
      }`}
    >
      {/* Text Content: Added padding-right (pr-24) to make space for the image */}
      <div className="pr-24 lg:pr-32">
        <h4 className="mb-2 text-lg font-medium lg:text-2xl">
          {bookName}
          <span className="text-sm text-[#F7A509] ml-2">{author}</span>
        </h4>
        <p className="text-sm text-justify opacity-90 line-clamp-2 lg:line-clamp-3">
          <span
            className="prose"
            dangerouslySetInnerHTML={{
              __html: review?.trim()?.slice(0, 200)?.concat("..."),
            }}
          />

          <Link className="ml-1 font-semibold text-[#FF736A]" href="/">
            আরো পড়ুন
          </Link>
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 pr-24 lg:pr-32">
        <span className="min-w-0 truncate text-[10px] font-normal text-[#DFDFDF]">
          রিভিউ রাইটারঃ <span className="text-xs font-bold">{readerName}</span>
        </span>
        <div className="flex shrink-0 gap-0.5">{renderStars()}</div>
      </div>

      {/* Floating Book Cover */}
      <Link href={`/${slug}`}>
        <div className="absolute right-3 -bottom-6 w-24 transition-transform hover:scale-105 lg:right-4 lg:w-32">
          <Image
            src={
              publisherId && cover
                ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${publisherId}/${cover}`
                : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/default-book.png`
            }
            alt={bookName}
            className="object-cover w-full h-full rounded-md shadow-lg"
            width={120}
            height={180}
          />
        </div>
      </Link>
    </div>
  );
};
