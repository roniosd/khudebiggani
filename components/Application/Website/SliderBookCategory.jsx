import Image from "next/image";
import Link from "next/link";

export default function SliderBookCategory({ category }) {
  
  return (
    <div className="bg-background pt-5 lg:pt-6">
      <div className="lg:max-w-7xl lg:mx-auto px-4">
        {/* Icon Category Grid */}
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-4 md:grid-cols-6 lg:grid-cols-10">
          {category
            ?.filter(
              (cate) => cate.status === 1 && cate.isIconCategory === "true",
            )
            .slice(0, 10)
            .map((cate, index) => (
              <li key={cate._id} className={index === 9 ? "hidden lg:block" : ""}>
                <Link
                  href={`/${cate.slug?.trim() ? cate.slug : cate._id}`}
                  className="flex h-full flex-col items-center justify-start gap-2 overflow-hidden text-center lg:gap-3"
                >
                  {/* Icon. The circle was a flat p-5 around a size-12 glyph,
                      i.e. 88px wide inside a ~98px mobile column. */}
                  <div className="rounded-full border border-[#ECEEF2] bg-white p-3 text-gray-400 sm:p-4 lg:p-5">
                    {cate.svgIcon?.trim().startsWith("<svg") ? (
                      <div
                        className="flex size-8 items-center justify-center transition sm:size-10 lg:size-12 [&>svg]:h-full [&>svg]:w-full"
                        dangerouslySetInnerHTML={{
                          __html: cate.svgIcon,
                        }}
                      />
                    ) : (
                      <Image
                        width={100}
                        height={100}
                        src={
                          cate.svgIcon
                            ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${cate.svgIcon}`
                            : `/favicon.png`
                        }
                        alt={cate.nameinEnglish}
                        className="size-8 rounded-full object-cover sm:size-9 lg:size-10"
                      />
                    )}
                  </div>

                  {/* Was whitespace-nowrap + truncate, which cut most Bangla
                      category names off mid-word on a phone. */}
                  <p className="font-Hind line-clamp-2 text-xs leading-tight text-[#131045] sm:text-sm lg:text-[15px]">
                    {cate.nameinBangla}
                  </p>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
