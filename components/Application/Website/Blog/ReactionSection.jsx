"use client";

import { useSelector } from "react-redux";
import { MessageCircle } from "lucide-react";
import { CommentComposer } from "./CommentComposer";
import { ReactionPicker } from "./ReactionPicker";
import { CommentList } from "./CommentList";

export const ReactionSection = ({
  id,
  reactions,
  comments = [],
  userReactions,
  readonly,
}) => {
  const auth = useSelector((store) => store.authStore.auth);
  const userReaction = userReactions?.find(
    (item) => item.readerid?.toString() === auth?._id?.toString(),
  )?.reaction_type;

  const readerimage =
    auth?.avatar ||
    `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/user.png`;

  const readername = auth?.name;

  return (
    <section className="mt-10 rounded-2xl border bg-white overflow-hidden">
      {/* Summary */}

      <div className="px-5 py-4 border-b">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <ReactionPicker blogId={id} {...{ auth, reactions, userReaction, readonly }} />

          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <MessageCircle size={16} />
            {comments.length} টি মন্তব্য
          </div>
        </div>
      </div>

      {/* Comment */}

      {!readonly && (
        <>
          <div className="p-5">
            <CommentComposer
              blogId={id}
              auth={auth}
              readerimage={readerimage}
              readername={readername}
            />
          </div>

          {/* Comments */}

          <div className="border-t">
            <CommentList {...{ comments, auth, id }} />
          </div>
        </>
      )}
    </section>
  );
};
