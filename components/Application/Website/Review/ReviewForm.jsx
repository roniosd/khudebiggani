/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import ButtonWithLoading from "../../ButtonWithLoading";
import CustomFormField from "../../CustomFormField";
import { Form } from "@/components/ui/form";
import { zodSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useFormMutation } from "@/hooks/useFormMutation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import Rating from "@/components/Global/Rating";
import { useSelector } from "react-redux";
import { TextEditor } from "@/components/Global/TextEditor";
import { ArrowRight } from "lucide-react";
import { useGetSingleData } from "@/hooks/useGetSingleData";
export const ReviewForm = ({
  nameInBangla,
  authorId,
  productId,
  id,
  setOpen,
}) => {
  const queryClient = useQueryClient();
  const auth = useSelector((store) => store.authStore.auth);
  const formSchema = zodSchema.pick({
    rating: true,
    readerId: true,
    review: true,
    bookName: true,
    writer: true,
    bookId: true,
  });

  const form = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      bookId: productId,
      rating: 0,
      bookName: nameInBangla,
      writer: authorId,
      readerId: auth?._id,
      review: "",
    },
  });

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/bookreview/edit/${id}`, values)
      : await axios.post("/api/bookreview/add", values);
    return data;
  };

  const { data } = useGetSingleData(id, "api/bookreview/show", "Review");

  useEffect(() => {
    if (data?.review) {
      form.reset(data?.review);
    }
  }, [data]);

  const { mutate, isPending, isSuccess } = useFormMutation(
    mutationFn,
    form,
    id,
  );

  const onSubmit = (values) => {
    mutate(values);
  };

  useEffect(() => {
    if (isSuccess) {
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["reviewsList"] });
    }
  }, [isSuccess, queryClient]);

  return (
    <>
      <div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <CustomFormField form={form} label="Give a Rating" name="rating">
              <Rating size={50} />
            </CustomFormField>

            <CustomFormField form={form} label="Write something" name="review">
              <TextEditor form={form} name="review" />
            </CustomFormField>

            <ButtonWithLoading
              className="w-full h-12 text-sm font-medium col-span-full mt-3"
              type="submit"
              isPending={isPending}
              title={id ? "Update Review" : "Add Review"}
              icon={<ArrowRight />}
            />
          </form>
        </Form>
      </div>
    </>
  );
};
