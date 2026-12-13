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
import Select from "@/components/Global/SearchSelect";
import { useGetAll } from "@/hooks/useGetAll";

export const RoleForm = ({ id, title }) => {
  const formSchema = zodSchema.pick({
    name: true,
    actions: true,
    status: true,
  });
  const [preview, setPreview] = useState("");

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      actions: "",
      status: "",
    },
  });

  useEffect(() => {
    form.setValue("img", preview ? preview.split("/").pop() : "");
  }, [preview]);

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/role/edit/${id}`, values)
      : await axios.post("/api/role/add", values);
    return data;
  };
  const fetchRole = async (id) => {
    const { data } = await axios.get(`/api/role/show/${id}`);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["role", id],
    queryFn: () => fetchRole(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.role) {
      form.reset(data?.role);
    }
    form.setValue("status", data?.role?.status ? "1" : "0");
    if (data?.role?.img)
      setPreview(
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.role?.img}`,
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

  const { data: allPermissions = [] } = useGetAll(
    "permissions",
    "/api/permissions",
  );
  const permissions = [
    ...allPermissions,
    {
      label: "Download Backup",
      value: "backup",
    },
    {
      label: "Today Report",
      value: "report",
    },
  ];

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex gap-5 justify-between"
      >
        <Card className="w-full p-5">
          <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>

          <div className="gap-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  w-full">
            <CustomFormField
              form={form}
              required
              label="Enter a name"
              name="name"
              placeholder={"Enter the name"}
            />

            <CustomFormField form={form} label="Action List" name="actions">
              <Select
                value={form.watch("actions") || []}
                onChange={(val) => form.setValue("actions", val)}
                options={permissions}
                isMulti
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
            <div className="col-span-full">
              <ButtonWithLoading
                isPending={isPending}
                title={title}
                type={"submit"}
              />
            </div>
          </div>
        </Card>
      </form>
    </Form>
  );
};
