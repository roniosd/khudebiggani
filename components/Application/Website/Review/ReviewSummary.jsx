"use client";
import { FaStar } from "react-icons/fa";
import { BookStarRating } from "../Product/BookStarRating";
import { Star } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const ReviewSummary = ({ breakdown, rating, numOfreviews }) => {
  const fullBreakdown = [5, 4, 3, 2, 1].map((rating) => {
    const found = breakdown?.find((x) => x._id === rating);
    return {
      rating,
      count: found?.count || 0,
    };
  });
  return (
    <div className="flex flex-col lg:flex-row gap-5 mb-6 bg-[#F9FAFB] w-full  p-3">
      {/* Left */}
      <div className="w-full lg:w-90">
        <p className="text-3xl font-bold tracking-wide ">
          <span className="text-[40px] text-[#FF7A00] font-bold">
            {rating?.toString().replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d])}
          </span>
          <span className="text-base text-[#445371] font-medium"> আউট অফ ৫</span>
        </p>

        <div className="flex gap-2 text-[#FF7A00]">
          <BookStarRating rating={rating} id="rating" />
        </div>
      </div>

      <p className="font-Hind text-base lg:w-100 text-center my-auto">
        বইয়ের রিভিউ শুধু পাঠকদের ব্যক্তিগত মতামত।
      </p>
      {/* Right: Rating Bars */}
      <div className="flex flex-col gap-2 w-full max-w-md">
        {fullBreakdown?.map((item) => {
          return (
            <div key={item.rating} className="flex items-center gap-3">
              <span className="flex items-center gap-1 w-10">
                {item.rating}
                <Star className="w-4 h-4 fill-[#FF7A00] text-[#FF7A00]" />
              </span>

              {/* Progress bar grows to fill width */}
              <Progress
                value={(item.count / numOfreviews) * 100}
                className="h-2 bg-[#DDDDDD] [&>div]:bg-[#FF7A00]"
              />

              <span className="font-semibold">{item.count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
