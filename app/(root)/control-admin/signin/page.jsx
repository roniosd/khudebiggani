"use client";
import { zodSchema } from "@/lib/zodSchema";
import { ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import z from "zod";
import { adminLogin } from "@/reducer/AuthReducer";
import { useFormMutation } from "@/hooks/useFormMutation";
import { SignLayout } from "@/components/signin/SigninLayout";

export const adminLoginSchema = zodSchema
  .pick({
    username: true,
  })
  .extend({
    password: z.string().min(8, "Password must be at least 8 characters"),
  });

export const AdminSignIn = () => {
  const dispatch = useDispatch();
  const [isForget, setIsForget] = useState(false);
  const forgetSchema = zodSchema.pick({
    email_or_phone: true,
    isAdmin: true,
  });
  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(isForget ? forgetSchema : adminLoginSchema),
    defaultValues: {
      username: "",
      password: "",
      email_or_phone: "",
      isAdmin: 1,
    },
  });

  const mutationFn = async (values) => {
    const { data } = await axios.post(
      isForget ? "/api/auth/reset-pass" : "/api/auth/admin-login",
      values,
    );
    return data;
  };

  const { mutate, isPending, isSuccess, data } = useFormMutation(
    mutationFn,
    form,
  );

  useEffect(() => {
    if (isSuccess) {
      if (isForget) {
        setIsForget(false);
        return;
      } else {
        dispatch(adminLogin(data.data));
        window.location.href = ADMIN_DASHBORD;
      }
    }
  }, [isSuccess]);

  const onSubmit = async (values) => {
    mutate(values);
  };
  return (
    <SignLayout
      onSubmit={form.handleSubmit(onSubmit)}
      {...{
        form,
        isForget,
        setIsForget,
        isPending,
      }}
    />
  );
};

export default AdminSignIn;
