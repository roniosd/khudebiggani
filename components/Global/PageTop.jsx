import Image from "next/image";
import Link from "next/link";
import { MdKeyboardArrowRight } from "react-icons/md";

export const PageTop = ({ image, breadcrumb }) => {
  return (
    <section className="contener">
      <p className="flex items-center text-[#445371] space-x-2 pb-2 text-sm lg:text-base font-medium font-Hind pl-5 lg:px-0">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        {breadcrumb.map((seg, i) => {
          const isLast = i === breadcrumb.length - 1;
          return (
            <span key={i} className="flex items-center">
              <MdKeyboardArrowRight />
              {isLast ? (
                <span className="pl-1 capitalize text-[#0E1117]">
                  {decodeURIComponent(seg.label)}
                </span>
              ) : (
                <Link href={seg.url} className="hover:underline pl-1">
                  {seg.label}
                </Link>
              )}
            </span>
          );
        })}
      </p>
      {image && (
        <div className="relative w-full">
          <Image
            src={image}
            alt="Category Banner"
            width={1920}
            height={600}
            preload
            className="w-full h-auto object-cover mb-2"
          />
        </div>
      )}
    </section>
  );
};
