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

export const PageForm = ({ id, title }) => {
  const formSchema = zodSchema.pick({
    title: true,
    url: true,
    image: true,
    description: true,
    template: true,
    excerpt: true,
    status: true,
  });
  const [preview, setPreview] = useState("");

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      url: "",
      image: "",
      description: "",
      template: "",
      excerpt: "",
      status: "",
    },
  });

  useEffect(() => {
    form.setValue("image", preview ? preview.split("/").pop() : "");
  }, [preview]);

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/page/edit/${id}`, values)
      : await axios.post("/api/page/add", values);
    return data;
  };
  const fetchPage = async (id) => {
    const { data } = await axios.get(`/api/page/show/${id}`);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["page", id],
    queryFn: () => fetchPage(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.page) {
      form.reset(data?.page);
    }
    form.setValue("status", data?.page?.status ? "1" : "0");

    if (data?.page?.image)
      setPreview(
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.page?.image}`,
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

          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Page Title + URL */}
            <SlugGeneratorFields
              form={form}
              label="Page Title"
              name2="title"
              name3="url"
            />

            {/* Template */}
            <CustomFormField
              form={form}
              required
              label="Template"
              name="template"
            >
              <Select
                options={[
                  { label: "Select Template", value: "" },
                  { label: "Default", value: "default" },
                  { label: "Full Width", value: "full-width" },
                  { label: "Sidebar Left", value: "sidebar-left" },
                  { label: "Sidebar Right", value: "sidebar-right" },
                ]}
              />
            </CustomFormField>

            {/* Status */}
            <CustomFormField form={form} required label="Status" name="status">
              <Select
                options={[
                  { label: "Select Status", value: "" },
                  { label: "Published", value: "1" },
                  { label: "Unpublished", value: "0" },
                ]}
              />
            </CustomFormField>

            {/* Excerpt */}
            <div className="lg:col-span-2">
              <CustomFormField
                form={form}
                label="Excerpt"
                name="excerpt"
                placeholder="Enter short excerpt"
              />
            </div>

            {/* Description */}
            <div className="col-span-full">
              <CustomFormField
                form={form}
                label="Page Description"
                name="description"
              >
                <TextEditor form={form} />
              </CustomFormField>
            </div>

            {/* Submit */}
            <div className="col-span-full">
              <ButtonWithLoading
                isPending={isPending}
                title={title}
                type="submit"
              />
            </div>
          </div>
        </Card>

        <UploadModel
          label={"Upload page photo"}
          type="upload"
          {...{ setPreview, preview }}
        />
      </form>
    </Form>
  );
};
