/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Card, CardTitle } from "@/components/ui/card";
import ButtonWithLoading from "../../ButtonWithLoading";
import CustomFormField from "../../CustomFormField";
import { Form } from "@/components/ui/form";
import { zodSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

import { useFormMutation } from "@/hooks/useFormMutation";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { TextEditor } from "@/components/Global/TextEditor";
import Select from "@/components/Global/SearchSelect";
import { UploadModel } from "@/components/Global/UploadModel";
import { SlugGeneratorFields } from "../SlugGeneratorFields";
import { useGetAll } from "@/hooks/useGetAll";

export const BlogForm = ({ id, title }) => {
  const formSchema = zodSchema.pick({
    postCategory: true,
    titleInBangla: true,
    slug: true,
    postimg: true,
    postdes: true,
    uid: true,
  });
  const [preview, setPreview] = useState("");

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      titleInBangla: "",
      slug: "",
      postimg: "",
      postdes: "",
      uid: "",
    },
  });

  const { data: readers } = useGetAll("readerOptions", "/api/options", {
    model: "reader",
  });
  const options = readers?.data?.map((reader) => ({
    label: reader.fullname,
    value: reader._id,
  }));

  const { data: categories } = useGetAll("blogcategory", "/api/blogcategory");
  const categoriesoptions = categories?.map((cat) => ({
    label: cat.title,
    value: String(cat._id),
  }));

  useEffect(() => {
    form.setValue("postimg", preview ? preview.split("/").pop() : "");
  }, [preview]);

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/blog/edit/${id}`, values)
      : await axios.post("/api/blog/add", values);
    return data;
  };
  const fetchBlog = async (id) => {
    const { data } = await axios.get(`/api/blog/show/${id}`);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["blog", id],
    queryFn: () => fetchBlog(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.blog) {
      form.reset(data?.blog);
    }
    form.setValue("status", String(data?.blog?.status));
    if (data?.blog?.img)
      setPreview(
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.blog?.img}`,
      );
  }, [data]);

  const { mutate, isPending, isSuccess } = useFormMutation(
    mutationFn,
    form,
    id,
  );

  useEffect(() => {
    if (isSuccess && !id) setPreview("");
  }, [isSuccess]);

  const onSubmit = (values) => {
    mutate(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex gap-5 justify-between"
      >
        <Card className="w-full p-5">
          <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>

          <div className="gap-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  w-full">
            <SlugGeneratorFields
              form={form}
              label="Blog Title"
              name2="titleInBangla"
              name3="slug"
              hideShotDes
            />

            <CustomFormField
              form={form}
              required
              label="Category"
              name="postCategory"
            >
              <Select options={categoriesoptions || []} />
            </CustomFormField>

            <CustomFormField form={form} label="Select a reader" name={"uid"}>
              <Select options={options || []} />
            </CustomFormField>

            <div className="col-span-full">
              <CustomFormField
                form={form}
                label="Enter a blog description"
                name="postdes"
              >
                <TextEditor form={form} />
              </CustomFormField>
            </div>
          </div>
        </Card>

        <Card className="lg:w-md p-4 h-fit">
          <UploadModel type="upload" {...{ setPreview, preview }} />
          <ButtonWithLoading
            isPending={isPending}
            title={title}
            className={"w-full"}
            type={"submit"}
          />
        </Card>
      </form>
    </Form>
  );
};
