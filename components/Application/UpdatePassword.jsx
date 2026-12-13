"use client";
import { useForm } from "react-hook-form";
import { Form } from "../ui/form";
import ButtonWithLoading from "./ButtonWithLoading";
import CustomFormField from "./CustomFormField";
import z from "zod";
import { zodSchema } from "@/lib/zodSchema";
import axios from "axios";
import { toast } from "react-toastify";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { SITE_LOGIN } from "@/routes/UserPanelRoute";

export const UpdatePassword = ({ email }) => {
  const router = useRouter();

  const formSchema = zodSchema
    .pick({
      password: true,
      email: true,
    })
    .extend({
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Password and confirm password must be same!",
    });

  const [isPending, setIsPending] = useState(false);

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: email,
      password: "",
      confirmPassword: "",
    },
  });

  const onUpdatePassSubmit = async (values) => {
    try {
      setIsPending(true);
      const { data } = await axios.put("/api/auth/update-pass", values);
      toast.success(data.message || "Success!");
      router.push(SITE_LOGIN);
    } catch (err) {
      toast.error(err?.message || "Errrrr!");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onUpdatePassSubmit)}
        className="space-y-8"
      >
        <CustomFormField
          form={form}
          label="Password"
          name="password"
          type="password"
          placeholder="************"
        />
        <CustomFormField
          form={form}
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="************"
        />
        <ButtonWithLoading
          isPending={isPending}
          title={"Update Password"}
          type="submit"
          className="w-full bg-blue-400 hover:bg-blue-600"
        />
      </form>
    </Form>
  );
};
