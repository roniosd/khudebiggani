import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useFormMutation } from "@/hooks/useFormMutation";
import axios from "axios";
import { Edit, MoreHorizontal, Trash } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CommentForm } from "./CommentForm";

export const CommentItem = ({ comment, auth, id }) => {
  const [redercomment, setReaderComment] = useState(null);
  const [open, setOpen] = useState(false);
  const mutationFn = async (values) => {
    const { data } = await axios.post(`/api/blog/reaction/update`, values);
    return data;
  };
  const router = useRouter();
  const { mutate, isSuccess, isPending } = useFormMutation(mutationFn);
  useEffect(() => {
    if (isSuccess) {
      router.refresh();
      setReaderComment(null);
      setOpen(false);
    }
  }, [isSuccess]);
  const [show, setShow] = useState(240);

  const isLongComment = comment?.comment?.length > 240;
  return (
    <div className="p-5 border-b last:border-b-0">
      <div className="flex gap-3">
        <div className="size-12">
          <Image
            src={comment?.uPhoto}
            alt={comment?.uName}
            width={40}
            height={40}
            className="rounded-full object-cover shrink-0 size-full"
          />
        </div>
        <div className="flex-1 flex items-center gap-3">
          <div className="inline-block bg-gray-100 rounded-2xl px-4 py-3">
            <h4 className="font-semibold text-sm">{comment?.uName}</h4>

            <p className="mt-1 text-sm leading-6 whitespace-pre-wrap">
              {comment?.comment?.slice(0, show)}
              {show < comment?.comment?.length && "..."}
              {isLongComment && (
                <button
                  type="button"
                  className="text-blue-500 hover:underline font-bold text-sm pl-3 mt-1 cursor-pointer"
                  onClick={() =>
                    setShow(show === 240 ? comment.comment.length : 240)
                  }
                >
                  {show === 240 ? "See more" : "See less"}
                </button>
              )}{" "}
            </p>
          </div>

          {comment?.uid === auth?._id && (
            <DropdownMenu open={open} onOpenChange={setOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                >
                  <MoreHorizontal size={18} />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                side="top"
                align="end"
                sideOffset={8}
                className={"lg:max-w-3xl max-w-screen"}
              >
                {redercomment ? (
                  <CommentForm
                    {...{
                      isPending,
                    }}
                    comment={redercomment}
                    setComment={setReaderComment}
                    submitComment={() =>
                      mutate({
                        commentId: comment._id,
                        blogId: id,
                        comment: redercomment,
                      })
                    }
                    isEdit
                  />
                ) : (
                  <>
                    <Button
                      variant={"ghost"}
                      className="cursor-pointer w-full justify-start text-green-500"
                      onClick={() => setReaderComment(comment?.comment)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>

                    <DropdownMenuItem
                      className="cursor-pointer text-destructive focus:text-destructive"
                      onClick={() =>
                        mutate({ commentId: comment._id, blogId: id })
                      }
                    >
                      <Trash className="mr-2 h-4 w-4 text-red-500" />
                      Delete
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </div>
  );
};
