/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Card, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useFormMutation } from "@/hooks/useFormMutation";
import axios from "axios";
import { useGetAll } from "@/hooks/useGetAll";
import Select from "@/components/Global/SearchSelect";
import ButtonWithLoading from "../../ButtonWithLoading";
import CustomFormField from "../../CustomFormField";
import { useQuery } from "@tanstack/react-query";

export const SectionForm = ({ title, id }) => {
  const form = useForm({
    defaultValues: {
      sectiontype: "",
      sectionid: "",
      numberofitem: "",
      template: "",
      listorder: "",
      status: "",
      title: "",
      url: "",
    },
  });

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/homepagesetting/edit/${id}`, values)
      : await axios.post("/api/homepagesetting/add", values);
    return data;
  };

  const fetchHomepagesetting = async (id) => {
    const { data } = await axios.get(`/api/homepagesetting/show/${id}`);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["homepagesetting", id],
    queryFn: () => fetchHomepagesetting(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data) {
      form.reset({
        sectiontype: data?.sectiontype || "",
        sectionid: data?.sectionid || "",
        numberofitem: data?.numberofitem || "",
        template: data?.template || "",
        listorder: data?.listorder || "",
        status: String(data?.status) || "",
        title: data?.title || "",
        url: data?.url || "",
      });
    }
  }, [data]);

  const { mutate, isPending } = useFormMutation(mutationFn, form, id);

  const onSubmit = (values) => {
    mutate(values);
  };

  const { data: getData } = useGetAll(
    form.watch("sectiontype"),
    "/api/options",
    {
      model: form.watch("sectiontype"),
    },
  );
  const sections = getData?.data?.map((sec) => ({
    label: sec.title,
    value: sec._id,
  }));

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex gap-5 justify-between"
      >
        <Card className="w-full p-5">
          <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>

          <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
            {/* Title Of section */}
            <CustomFormField
              form={form}
              label="Section Title"
              name="title"
              placeholder="Enter Section Title"
            />
            {/* Section Type */}
            <CustomFormField
              form={form}
              label="Select Section Type"
              name="sectiontype"
            >
              <Select
                options={[
                  { label: "Select One", value: "" },
                  { label: "Collection", value: "collection" },
                  { label: "Category", value: "category" },
                  { label: "New Books", value: "newbook" },
                  { label: "Pre Order Books", value: "preorder" },
                  { label: "Ads", value: "ads" },
                ]}
              />
            </CustomFormField>
            {/* Section Id */}
            <CustomFormField
              form={form}
              label="Select Section"
              name="sectionid"
            >
              <Select options={sections} />
            </CustomFormField>

            {/* Number Of Item */}
            <CustomFormField
              form={form}
              label="Number Of Item"
              name="numberofitem"
              placeholder="Enter number of items"
              type="number"
            />

            {/* Template */}
            <CustomFormField
              form={form}
              required
              label="Select Template"
              name="template"
            >
              <Select
                options={[
                  { label: "Hero Slider", value: "hero-slider" },
                  { label: "Category Template", value: "category" },
                  { label: "Slider Template", value: "slider" },
                  { label: "Simple Template", value: "simple" },
                  { label: "Author Template", value: "author" },
                  { label: "Publisher Template", value: "publisher" },
                  { label: "Blog Template", value: "blog" },
                  { label: "Review Template", value: "review" },
                  { label: "Ads Template", value: "ads" },
                  { label: "Blog Template", value: "blog" },
                ]}
              />
            </CustomFormField>

            <CustomFormField
              form={form}
              label="View All Link"
              name="url"
              placeholder="Enter the view all link"
            />

            {/* List Order */}
            <CustomFormField
              form={form}
              required
              label="List Order"
              name="listorder"
              placeholder="Enter list order"
              type="number"
            />

            {/* Status */}
            <CustomFormField
              form={form}
              required
              label="Select Status"
              name="status"
            >
              <Select
                options={[
                  { label: "Active", value: "1" },
                  { label: "Inactive", value: "0" },
                ]}
              />
            </CustomFormField>

            {/* Submit */}
            <div className="col-span-full mt-5 flex justify-end">
              <ButtonWithLoading
                isPending={isPending}
                title={title}
                type="submit"
              />
            </div>
          </div>
        </Card>
      </form>
    </Form>
  );
};
