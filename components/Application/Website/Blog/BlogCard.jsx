import { Avatar } from "@/components/ui/avatar";
import { AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import dayjs from "dayjs";
import Image from "next/image";
import Link from "next/link";
import { getInitials } from "@/lib/utils";

export default function BlogCard({
  titleInBangla,
  postimg,
  uid,
  postdes,
  postAuthor,
  postReaderPhoto,
  createdAt,
  postReaderGender,
  slug,
}) {
  return (
    <div className="flex h-full min-h-72 min-w-0 flex-col overflow-hidden rounded-lg border border-slate-100 bg-white transition hover:shadow-md sm:min-h-80">
      {/* Cover */}
      <div className="relative h-36 w-full shrink-0 sm:h-40 lg:h-48">
        <Image
          src={
            postimg && uid
              ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/readersMedia/${uid}/${postimg}`
              : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/default-blog.png`
          }
          alt={titleInBangla}
          fill
          className="size-full rounded-sm object-cover shadow lg:shadow-none"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {/* Title */}
        <Link
          href={`/blog/${slug}`}
          className="line-clamp-2 text-sm font-bold leading-snug text-[#131045] hover:text-blue-500 sm:text-base lg:line-clamp-1 lg:text-lg"
        >
          {titleInBangla}
        </Link>

        {/* Description */}
        <div className="prose mt-2 line-clamp-2 text-xs leading-relaxed tracking-tight opacity-90 sm:text-sm lg:line-clamp-3 lg:mt-2">
          <span
            dangerouslySetInnerHTML={{
              __html: postdes,
            }}
          />
        </div>

        {/* Push author to bottom */}
        <div className="flex items-center gap-2 pt-2 lg:pt-4">
          <Avatar className="size-8 shrink-0 overflow-hidden lg:size-10">
            <AvatarImage
              className="object-cover w-full h-full"
              src={
                postReaderPhoto && uid
                  ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/readersMedia/${uid}/${postReaderPhoto}`
                  : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${
                      postReaderGender === "male"
                        ? "Default-male-writter.png"
                        : "default-writter-female.png"
                    }`
              }
              alt={postAuthor}
            />
            <AvatarFallback>
              {getInitials(postAuthor)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 text-xs leading-tight lg:text-sm">
            <p className="truncate font-medium text-[#131045]">{postAuthor}</p>
            <p className="text-[11px] text-[#7B7C7C] lg:text-xs">
              {dayjs(createdAt).format("DD MMM YYYY")}
            </p>
          </div>
         
        </div>
      </div>
    </div>
  );
}
