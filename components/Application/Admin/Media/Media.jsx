"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ADMIN_MEDIA_EDIT } from "@/routes/AdminPanelRoute";
import {
  ArchiveRestore,
  EllipsisVertical,
  Link2,
  Pen,
  Trash,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";

export const Media = ({
  _id,
  alt,
  secure_url,
  public_id,
  selectedMedia,
  setSelectedMedia,
  deleteType,
  handelDelete,
  hide = false,
  isMulti = false,
}) => {
  const handleToggle = () => {
    if (hide) {
      setSelectedMedia((prev) =>
        prev.some((item) => item._id === _id)
          ? prev.filter((item) => item._id !== _id)
          : isMulti
          ? [...prev, { _id, secure_url }]
          : [{ _id, secure_url }]
      );
    } else {
      setSelectedMedia((prev) =>
        prev.includes(_id)
          ? prev.filter((id) => id !== _id)
          : isMulti
          ? [...prev, _id]
          : [_id]
      );
    }
  };
  const isChecked = hide
    ? selectedMedia.some((item) => item._id === _id)
    : selectedMedia.includes(_id);
  return (
    <div className="relative border border-gray-200 dark:border-gray-800 group rounded overflow-hidden">
      <div className="absolute top-2 left-2 z-100">
        <Checkbox
          className={"cursor-pointer border-primary group-hover:border-2"}
          checked={isChecked}
          onCheckedChange={handleToggle}
        />
      </div>
      <div
        className={`absolute inset-0 group-hover:bg-black/40 pointer-events-none flex items-center justify-center ${
          isChecked && "bg-black/30"
        }`}
      />

      {!hide && (
        <div className="absolute top-2 right-2 z-100">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                className={"bg-black/50 text-white rounded-full"}
                type="button"
                variant={"ghost"}
              >
                <EllipsisVertical />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              {deleteType === "SD" ? (
                <>
                  <DropdownMenuItem asChild>
                    <Link href={ADMIN_MEDIA_EDIT(_id)}>
                      <Pen color="green" /> Edit
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={async () => {
                      await navigator.clipboard.writeText(secure_url);
                      toast.success("Link Copyed!");
                    }}
                  >
                    <Link2 /> Copy Link
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handelDelete([_id], "SD")}>
                    <ArchiveRestore />
                    Move into Trash
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem onClick={() => handelDelete([_id], "RSD")}>
                    <ArchiveRestore color="blue" />
                    Restore
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuItem onClick={() => handelDelete([_id], "PD")}>
                <Trash color="red" />
                Delete Permanently
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      {/* { public_id.split('/')[0]} */}
      <div onClick={handleToggle}>
        <Image
          src={secure_url}
          alt={alt || `image-${_id}`}
          width={300}
          height={300}
          placeholder="blur"
          blurDataURL="..."
          className="md:h-40 h-24 object-cover"
        />
      </div>
    </div>
  );
};
