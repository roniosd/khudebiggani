import img1 from "@/public/slider-1.png";
import img2 from "@/public/slider-2.png";
import img3 from "@/public/slider-3.png";
import img4 from "@/public/slider-4.png";
import Image from "next/image";
export const AdSection = (params) => {
  return (
    <div className="contener grid grid-cols-1 lg:grid-cols-4 gap-4  h-100">
      {[img1, img2, img4, img3].map((item, index) => (
        <div
          key={index}
          className={`${
            index === 0
              ? "lg:col-span-2 lg:row-span-2"
              : index === 2 && "lg:row-span-2"
          }   rounded-xl relative overflow-hidden`}
        >
          <Image
            className="w-full h-full object-cover"
            src={item}
            fill
            alt={`add-${index}`}
          />
          <div className="absolute top-0 left-0 p-5">
            <h2 className="text-white text-2xl font-bold leading-tight">
              ফ্রি <br /> ডেলিভারি
            </h2>
            <button className="mt-4 bg-orange-500 text-white px-4 py-2 rounded">
              Shop Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
