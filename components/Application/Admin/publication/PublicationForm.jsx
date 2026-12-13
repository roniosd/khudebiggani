"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { Form } from "@/components/ui/form";
import { Card, CardTitle } from "@/components/ui/card";
import ButtonWithLoading from "../../ButtonWithLoading";
import CustomFormField from "../../CustomFormField";
import { useFormMutation } from "@/hooks/useFormMutation";
import { UploadModel } from "@/components/Global/UploadModel";
import { SlugGeneratorFields } from "../SlugGeneratorFields";
import Select from "@/components/Global/SearchSelect";
import { publicationSchema } from "@/lib/publicationSchema";
import { ToggleButton } from "@/components/Global/ToggleButton";

export const PublicationForm = ({ id, title }) => {
  const formSchema = publicationSchema.pick({
    en_publication: true,
    bn_publication: true,
    publisher: true,
    established: true,
    publisherSlug: true,
    website: true,
    address: true,
    award: true,
    description: true,
    tnt: true,
    email: true,
    photo: true,
    password: true,
    bm_discount: true,
    re_discount: true,
    pre_discount: true,
    status: true,
    showInFrontPage: true,
  });

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      en_publication: "",
      bn_publication: "",
      publisher: "",
      established: "",
      publisherSlug: "",
      website: "",
      address: "",
      award: "",
      description: "",
      tnt: "",
      email: "",
      photo: "",
      password: "",
      bm_discount: 0,
      re_discount: 0,
      pre_discount: 0,
      showInFrontPage: false,
      status: "",
    },
  });
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState(false);

  // Create / Update
  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/publisher/edit/${id}`, values)
      : await axios.post("/api/publisher/add", values);

    return data;
  };

  useEffect(() => {
    form.setValue("showInFrontPage", status);
  }, [status]);
  useEffect(() => {
    form.setValue("photo", preview ? preview?.split("/").pop() : "");
  }, [preview]);

  // Single Fetch
  const fetchPublisher = async (id) => {
    const { data } = await axios.get(`/api/publisher/show/${id}`);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["publisher", id],
    queryFn: () => fetchPublisher(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.publication) {
      form.reset(data.publication);
      setPreview(
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/publishersphoto/${data?.publication?.photo}`,
      );
      form.setValue("status", data?.publication?.status ? "1" : "0");
    }
  }, [data]);

  const { mutate, isPending } = useFormMutation(mutationFn, form, id);

  const onSubmit = (values) => {
    mutate(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex gap-5 justify-between"
      >
        <Card className={"w-full p-4"}>
          <CardTitle className="text-2xl font-bold">{title}</CardTitle>
          <div className="gap-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  w-full">
            <SlugGeneratorFields
              form={form}
              label="Publication Name"
              name1="bn_publication"
              name2="en_publication"
              name3="publisherSlug"
            />

            {/* Publisher */}
            <CustomFormField
              form={form}
              label="Publisher"
              name="publisher"
              placeholder="Enter publisher name"
            />

            {/* Established */}
            <CustomFormField
              form={form}
              label="Established"
              name="established"
              placeholder="e.g. 2001"
            />

            {/* Website */}
            <CustomFormField
              form={form}
              label="Website"
              name="website"
              placeholder="https://example.com"
            />

            {/* TNT */}
            <CustomFormField
              form={form}
              label="Contact Number"
              name="tnt"
              placeholder="Enter contact number"
            />

            {/* Email */}
            <CustomFormField
              required
              form={form}
              label="Email"
              name="email"
              placeholder="Enter email"
              type="email"
            />

            {/* BM Discount */}
            <CustomFormField
              form={form}
              label="BM Discount (%)"
              name="bm_discount"
              type="number"
              placeholder="0"
            />

            {/* RE Discount */}
            <CustomFormField
              form={form}
              label="RE Discount (%)"
              name="re_discount"
              type="number"
              placeholder="0"
            />

            {/* PRE Discount */}
            <CustomFormField
              form={form}
              label="PRE Discount (%)"
              name="pre_discount"
              type="number"
              placeholder="0"
            />

            {/* Slider Status */}
            <CustomFormField
              form={form}
              required
              label="Publication Status"
              name="status"
            >
              <Select
                options={[
                  { label: "Select publication status", value: "" },
                  { label: "Published", value: "1" },
                  { label: "Unpublished", value: "0" },
                ]}
              />
            </CustomFormField>

            {/* Address */}
            <CustomFormField
              form={form}
              label="Address"
              name="address"
              placeholder="Enter address"
              type="textarea"
            />

            {/* Award */}
            <CustomFormField
              form={form}
              label="Award"
              name="award"
              placeholder="Enter award details"
              type="textarea"
            />

            <div className="flex items-center">
              <ToggleButton
                label={"Show In Front Page"}
                {...{ setStatus, status }}
              />
            </div>

            {/* Description */}
            <div className="col-span-full">
              <CustomFormField
                form={form}
                label="Description"
                name="description"
                placeholder="Enter description"
                type="textarea"
              />
            </div>

            {/* Submit */}
            <div className="col-span-full">
              <ButtonWithLoading
                isPending={isPending}
                title={id ? "Update Publication" : "Create Publication"}
                type="submit"
              />
            </div>
          </div>
        </Card>
        <UploadModel
          isShow
          type="publishersPhoto"
          {...{ setPreview, preview }}
        />
      </form>
    </Form>
  );
};
