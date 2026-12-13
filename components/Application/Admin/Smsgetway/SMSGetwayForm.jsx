/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Card, CardTitle } from "@/components/ui/card";
import ButtonWithLoading from "../../ButtonWithLoading";
import CustomFormField from "../../CustomFormField";
import { Form } from "@/components/ui/form";
import { zodSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

import { useFormMutation } from "@/hooks/useFormMutation";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import z from "zod";

export const SmsgatewayForm = ({ id, title }) => {
  const formSchema = zodSchema
    .pick({
      apikey: true,
      username: true,
      sender: true,
    })
    .extend({ password: z.string().min(1, "Password is required") });

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      apikey: "",
      username: "",
      password: "",
      sender: "",
    },
  });

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/smsgateway/edit/${id}`, values)
      : await axios.post("/api/smsgateway/add", values);
    return data;
  };
  const fetchSmsgateway = async (id) => {
    const { data } = await axios.get(`/api/smsgateway/show/${id}`);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["smsgateway", id],
    queryFn: () => fetchSmsgateway(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.smsgategoy) {
      form.reset(data?.smsgategoy);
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

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full border-2 flex-col lg:flex-row gap-5 justify-between"
      >
        <Card className="w-full lg:p-5">
          <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>

          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
            {/* API Key */}
            <CustomFormField
              form={form}
              required
              label="API Key"
              name="apikey"
              placeholder="Enter API Key"
            />

            {/* Username */}
            <CustomFormField
              form={form}
              required
              label="Username"
              name="username"
              placeholder="Enter Username"
            />

            {/* Password */}
            <CustomFormField
              form={form}
              required
              type="password"
              label="Password"
              name="password"
              placeholder="Enter Password"
            />

            {/* Sender */}
            <CustomFormField
              form={form}
              required
              label="Sender"
              name="sender"
              placeholder="Enter Sender ID"
            />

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
      </form>
    </Form>
  );
};
