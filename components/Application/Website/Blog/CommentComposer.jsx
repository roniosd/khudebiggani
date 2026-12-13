"use client";

import axios from "axios";
import { useEffect, useState } from "react";

import Image from "next/image";

import { useFormMutation } from "@/hooks/useFormMutation";
import { useRouter } from "next/navigation";
import { CommentForm } from "./CommentForm";

export const CommentComposer = ({ blogId, auth, readerimage, readername }) => {
  const [comment, setComment] = useState("");

  const fn = async (values) => {
    const { data } = await axios.put(`/api/blog/reaction/${blogId}`, values);
    return data;
  };

  const { mutate, isPending, isSuccess } = useFormMutation(fn);

  const submitComment = async () => {
    if (!comment?.trim()) return;
    mutate({
      readerid: auth?._id,
      comment,
      uName: readername,
      uPhoto: readerimage,
    });
  };
  const router = useRouter();

  useEffect(() => {
    if (isSuccess) {
      setComment("");
      router.refresh();
    }
  }, [isSuccess]);

  if (!auth) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm">মন্তব্য করতে লগইন করুন।</p>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <div className="size-15">
        <Image
          src={readerimage}
          alt={readername}
          width={44}
          height={44}
          className="
        rounded-full
        object-cover
        shrink-0 size-full
        "
        />
      </div>

      <CommentForm
        {...{
          comment,
          setComment,
          submitComment,
          isPending,
        }}
      />
    </div>
  );
};
