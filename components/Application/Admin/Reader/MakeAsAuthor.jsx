"use client";

import axios from "axios";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useFormMutation } from "@/hooks/useFormMutation";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

export const MakeAsAuthor = ({ id, authorId }) => {
  const query = useQueryClient();
  const { mutate, isPending, isSuccess } = useFormMutation(async (values) => {
    const { data } = await axios.put(`/api/readers/edit/${id}`, values);
    return data;
  });
  useEffect(() => {
    if (isSuccess) query.invalidateQueries(["readers"]);
  }, [isSuccess]);

  const handleConfirm = () => {
    mutate({
      authorVerification: {
        claimStatus: "success",
        authorId: authorId,
        isAuthor: true,
      },
      isAdmin: 1,
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button className="h-7 px-2" size="sm">
          {isPending ?"Processing...":"Make as Author"}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>লেখক হিসেবে অনুমোদন করবেন?</AlertDialogTitle>

          <AlertDialogDescription>
            এই ব্যবহারকারীকে লেখক হিসেবে যাচাই (Verify) করা হবে এবং তিনি লেখক
            প্রোফাইলের নিয়ন্ত্রণ পাবেন।
            <br />
            <br />
            আপনি কি নিশ্চিত?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>বাতিল</AlertDialogCancel>

          <AlertDialogAction onClick={handleConfirm} disabled={isPending}>
            {isPending ? "অনুমোদন হচ্ছে..." : "হ্যাঁ, অনুমোদন করুন"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
