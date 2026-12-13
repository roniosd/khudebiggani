"use client";

import { Form } from "@/components/ui/form";
import { useFormMutation } from "@/hooks/useFormMutation";
import { zodSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useForm } from "react-hook-form";
import z from "zod";
import CustomFormField from "../CustomFormField";
import ButtonWithLoading from "../ButtonWithLoading";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { logout } from "@/reducer/AuthReducer";
import { READER_SIGNIN } from "@/routes/ReaderRoute";
import { useRouter } from "next/navigation";
const schma = zodSchema
  .pick({
    password: true,
  })
  .extend({
    oldpassword: z.string().min(1, {
      message: "Current password is required",
    }),

    confirmPassword: z.string().min(1, {
      message: "Please confirm your new password",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "New password and confirm password do not match",
    path: ["confirmPassword"],
  });

export const PasswordUpdation = ({
  id,
  apiend,
  redirecturl,
  logoutfn,
  isReader = true,
}) => {
  const form = useForm({
    resolver: zodResolver(schma),
    mode: "onChange",
    defaultValues: {
      id,
      oldpassword: "",
      password: "",
      confirmPassword: "",
    },
  });
  const mutationFn = async (values) => {
    const { data } = await axios.put(apiend || `/api/auth/update-pass`, values);

    return data;
  };
  const dispatch = useDispatch();
  const router = useRouter();

  const { mutate, isPending, isSuccess } = useFormMutation(mutationFn, form);
  useEffect(() => {
    if (isSuccess) {
      dispatch(logoutfn || logout());
      router.push(redirecturl || READER_SIGNIN);
    }
  }, [isSuccess]);

  const onSubmit = async (values) => {
    mutate({ id, ...values });
  };
  return (
    <div className={isReader ? "border-t" : ""}>
      <div className={isReader ? "space-y-4 w-1/2 mt-5" : ""}>
        <h1 className="text-2xl mb-2 font-bold text-[#11142D] dark:text-white">Update Password</h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <CustomFormField
              form={form}
              label="Current Password"
              name="oldpassword"
              type="password"
              placeholder="Enter your current password"
            />

            <CustomFormField
              form={form}
              label="New Password"
              name="password"
              type="password"
              placeholder="Create a strong new password"
            />

            <CustomFormField
              form={form}
              label="Confirm New Password"
              name="confirmPassword"
              type="password"
              placeholder="Re-enter your new password"
            />

            <ButtonWithLoading
              isPending={isPending}
              title="Update Password"
              type="submit"
            />
          </form>
        </Form>
      </div>
    </div>
  );
};
