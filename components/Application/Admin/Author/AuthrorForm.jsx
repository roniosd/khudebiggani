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
import { UploadModel } from "@/components/Global/UploadModel";
import { SlugGeneratorFields } from "../SlugGeneratorFields";
import { TextEditor } from "@/components/Global/TextEditor";
import { Textarea } from "@/components/ui/textarea";
import Select from "@/components/Global/SearchSelect";
import { ToggleButton } from "@/components/Global/ToggleButton";
export const AuthrorForm = ({ id, title }) => {
  const formSchema = zodSchema.pick({
    authorSlug: true,
    bn_author: true,
    en_author: true,
    social: true,
    phone: true,
    email: true,
    dob: true,
    status: true,
    photo: true,
    bio: true,
    award: true,
    gender: true,
    showInFrontPage: true,
  });

  const [preview, setPreview] = useState("");

  const [status, setStatus] = useState(false);
  const form = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      authorSlug: "",
      bn_author: "",
      en_author: "",
      social: "",
      phone: "",
      email: "",
      dob: "",
      status: "",
      photo: "",
      bio: "",
      showInFrontPage: false,
      award: "",
      gender: "",
    },
  });

  useEffect(() => {
    form.setValue("photo", preview ? preview.split("/").pop() : "");
  }, [preview]);

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/author/edit/${id}`, values)
      : await axios.post("/api/author/add", values);
    return data;
  };
  const fetchAuthor = async (id) => {
    const { data } = await axios.get(`/api/author/show/${id}`);
    return data;
  };

  useEffect(() => {
    form.setValue("showInFrontPage", status);
  }, [status]);

  const { data } = useQuery({
    queryKey: ["author", id],
    queryFn: () => fetchAuthor(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.author) {
      form.reset({
        ...data.author,
        dob:
          data?.author?.dob &&
          new Date(data?.author?.dob || "")?.toISOString().split("T")[0],
      });
      form.setValue("status", String(data?.author?.status));
      setStatus(Boolean(data?.author?.showInFrontPage));
      if (data?.author?.photo)
        setPreview(
          `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/authorsPhoto/${data?.author?.photo}`,
        );
    }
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
              label="Author Name"
              name1="bn_author"
              name2="en_author"
              name3="authorSlug"
            />
            <CustomFormField
              form={form}
              label="Social Links"
              name="social"
              placeholder={"Enter the Social Links"}
            />
            <CustomFormField
              form={form}
              label="Email"
              name="email"
              placeholder={"Enter the Email"}
            />{" "}
            <CustomFormField
              form={form}
              label="Phone"
              name="phone"
              placeholder={"Enter the Phone"}
            />
            <CustomFormField
              form={form}
              label="Dob"
              name="dob"
              type="date"
              placeholder={"Enter the Dob"}
            />
            <CustomFormField form={form} required label="Status" name="status">
              <Select
                options={[
                  { label: "Select status", value: "" },
                  { label: "Active", value: "1" },
                  { label: "Inactive", value: "0" },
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
                label="Award Description"
                name="award"
              >
                <Textarea form={form} />
              </CustomFormField>
            </div>
            <div className="col-span-full">
              <CustomFormField
                form={form}
                label="Enter a author bio"
                name="bio"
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
        <Card className="min-w-xs h-fit">
          <UploadModel type="authorsPhoto" {...{ setPreview, preview }} />
          <CustomFormField form={form} required label="Gender" name="gender">
            <Select
              options={[
                { label: "Select gender", value: "" },
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Prefer not to say", value: "nts" },
              ]}
            />
          </CustomFormField>
        </Card>
      </form>
    </Form>
  );
};
