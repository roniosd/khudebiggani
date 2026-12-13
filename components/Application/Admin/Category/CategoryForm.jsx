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
import { ToggleButton } from "@/components/Global/ToggleButton";

export const CategoryForm = ({ id, title }) => {
  const formSchema = zodSchema.pick({
    nameinBangla: true,
    nameinEnglish: true,
    slug: true,
    categoryType: true,
    status: true,
    description: true,
    img: true,
    svgIcon: true,
    isIconCategory: true,
  });
  const [preview, setPreview] = useState("");
  const [svgPreview, setSvgPreview] = useState("");

  const [status, setStatus] = useState(false);
  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      nameinBangla: "",
      nameinEnglish: "",
      slug: "",
      categoryType: "",
      status: "",
      description: "",
      img: "",
      svgIcon: "",
      isIconCategory: false,
    },
  });

  useEffect(() => {
    console.log(form.formState.errors);
  }, [form.formState.errors]);

  useEffect(() => {
    form.setValue("img", preview ? preview.split("/").pop() : "");
  }, [preview]);

  useEffect(() => {
    form.setValue("svgIcon", svgPreview ? svgPreview.split("/").pop() : "");
  }, [svgPreview]);

  useEffect(() => {
    form.setValue("isIconCategory", status);
  }, [status]);

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/category/edit/${id}`, values)
      : await axios.post("/api/category/add", values);
    return data;
  };
  const fetchCategory = async (id) => {
    const { data } = await axios.get(`/api/category/show/${id}`);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["category", id],
    queryFn: () => fetchCategory(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.category) {
      form.reset(data?.category);
    }
    form.setValue("status", String(data?.category?.status));
    setStatus(Boolean(data?.category?.isIconCategory));
    if (data?.category?.img)
      setPreview(
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.category?.img}`,
      );
    if (data?.category?.svgIcon)
      setSvgPreview(
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.category?.svgIcon}`,
      );
  }, [data]);

  const { mutate, isPending, isSuccess } = useFormMutation(
    mutationFn,
    form,
    id,
  );

  useEffect(() => {
    if (isSuccess && !id) {
      setPreview("");
      setSvgPreview("");
    }
  }, [isSuccess]);

  const onSubmit = (values) => {
    mutate(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full flex-col lg:flex-row gap-5 justify-between"
      >
        <Card className="w-full lg:p-5">
          <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>

          <div className="gap-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  w-full">
            <SlugGeneratorFields
              form={form}
              label="Category Name"
              name1="nameinBangla"
              name2="nameinEnglish"
              name3="slug"
            />

            <CustomFormField
              form={form}
              required
              label="Type"
              name="categoryType"
            >
              <Select
                options={[
                  { label: "Select category type", value: "" },
                  { label: "Book", value: "book" },
                  { label: "Post", value: "post" },
                  { label: "Graphice", value: "graphice" },
                ]}
              />
            </CustomFormField>

            <CustomFormField form={form} required label="Status" name="status">
              <Select
                options={[
                  { label: "Select status", value: "" },
                  { label: "Publihed", value: "1" },
                  { label: "Unpublihed", value: "0" },
                ]}
              />
            </CustomFormField>
            <div className="flex items-center">
              <ToggleButton
                label={"Show In Front Page"}
                {...{ setStatus, status }}
              />
            </div>

            <div className="col-span-full">
              <CustomFormField
                form={form}
                label="Enter a category description"
                name="description"
              >
                <TextEditor form={form} />
              </CustomFormField>
            </div>

            <div className="col-span-full">
              <ButtonWithLoading
                isPending={isPending}
                title={title}
                type={"submit"}
              />
            </div>
          </div>
        </Card>

        <Card className={"w-md"}>
          <UploadModel
            label="Category Image"
            type="upload"
            {...{ setPreview, preview }}
          />
          <UploadModel
            label="Svg Icon"
            type="upload"
            {...{ setPreview: setSvgPreview, preview: svgPreview }}
          />
        </Card>
      </form>
    </Form>
  );
};
