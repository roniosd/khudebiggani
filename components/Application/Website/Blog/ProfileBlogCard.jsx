import { cn } from "@/lib/utils";
import { ReactionSection } from "./ReactionSection";
import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import { DeleteAlert } from "../../DeleteAlert";

export default function ProfileBlogCard({
  titleInBangla,
  uid,
  postimg,
  createdAt,
  postdes,
  reactions,
  comments,
  _id,
  setShow,
  setBlogId,
  mutate,
  authid,
}) {
  const imageBase = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

  const imageUrl =
    postimg && uid
      ? `${imageBase}/readersMedia/${uid}/${postimg}`
      : `${imageBase}/uploads/default-blog.png`;

  const formattedDate = new Date(createdAt).toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="border-b border-[#BEBEBE] pb-5">
      <div className="flex flex-col gap-5 md:flex-row py-5">
        {/* Image */}
        <div className="w-full shrink-0 lg:w-70">
          <img
            src={imageUrl}
            alt={titleInBangla}
            className="h-50 w-full rounded-xl object-cover md:h-42"
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <h2 className="text-lg font-bold leading-tight text-[#131045]">
                {titleInBangla}
              </h2>

              <span className="whitespace-nowrap text-sm text-[#7B7C7C]">
                {formattedDate}
              </span>
            </div>

            <div
              className="prose mt-3 line-clamp-4 text-justify text-base text-[#444444]"
              dangerouslySetInnerHTML={{ __html: postdes }}
            />
          </div>

          {/* Stats */}
          <ReactionSection {...{ reactions, comments }} readonly />
        </div>

        {uid === authid && (
          <div className="flex flex-col items-center gap-3">
            <Button
              className={"cursor-pointer"}
              onClick={() => {
                setShow(true);
                setBlogId(_id);
              }}
            >
              <Edit />
            </Button>
            <DeleteAlert
              onConfirm={() => {
                if (mutate) mutate([_id]);
              }}
              icon={Trash}
            />
          </div>
        )}
      </div>
    </div>
  );
}
