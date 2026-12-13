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
import axios from "axios";
import Select from "@/components/Global/SearchSelect";
import { UploadModel } from "@/components/Global/UploadModel";
import { useGetAll } from "@/hooks/useGetAll";
import { useAdministrator } from "@/hooks/useAdministrator";
import z from "zod";
import { PasswordUpdation } from "../../Reader/PasswordUpdation";
import { useDispatch, useSelector } from "react-redux";
import { ADMIN_SIGNIN } from "@/routes/AdminPanelRoute";
import { adminLogin, adminLogout } from "@/reducer/AuthReducer";

export const AdministratorForm = ({ id, title }) => {
  const auth = useSelector((store) => store.authStore.adminauth);
  const formSchema = zodSchema
    .pick({
      password: true,
      email: true,
      username: true,
      fullname: true,
      phone: true,
      role: true,
      img: true,
    })
    .extend({
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Password and confirm password must be same!",
      path: ["confirmPassword"],
    });

  const updateSchema = zodSchema.pick({
    email: true,
    username: true,
    fullname: true,
    phone: true,
    role: true,
    img: true,
  });
  const [preview, setPreview] = useState("");

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(!id ? formSchema : updateSchema),
    defaultValues: {
      password: "",
      email: "",
      username: "",
      fullname: "",
      phone: "",
      role: "",
      img: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    form.setValue("img", preview ? preview.split("/").pop() : "");
  }, [preview]);

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/administrator/edit/${id}`, values)
      : await axios.post("/api/administrator/add", values);
    return data;
  };

  const { data } = useAdministrator(id);

  useEffect(() => {
    if (data?.admin) {
      form.reset(data?.admin);
    }
    if (data?.admin?.img)
      setPreview(
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.admin?.img}`,
      );
  }, [data]);

  const {
    mutate,
    isPending,
    isSuccess,
    data: updateData,
  } = useFormMutation(mutationFn, form, id);

  const dispatch = useDispatch();
  useEffect(() => {
    if (isSuccess && !id) setPreview("");
    if (auth?._id === id) {
      dispatch(
        adminLogin({
          _id: id,
          email: updateData?.data?.email,
          name: updateData?.data?.fullname,
          isAdmin: true,
          avatar: updateData?.data?.img
            ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${updateData?.data?.img}`
            : "",
        }),
      );
    }
  }, [isSuccess]);

  const onSubmit = (values) => {
    mutate(values);
  };
  const { data: allPermissions } = useGetAll("roles", "/api/role");
  const options = allPermissions?.data?.map((role) => ({
    label: role.name,
    value: String(role._id),
  }));

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex gap-5 justify-between mb-4"
        >
          <Card className="w-full p-5">
            <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>

            <div className="gap-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  w-full">
              <CustomFormField
                form={form}
                required
                label="Full Name"
                name="fullname"
                placeholder="Enter your full name"
              />

              <CustomFormField
                form={form}
                required
                label="Username"
                name="username"
                placeholder="Choose a unique username"
              />

              <CustomFormField
                form={form}
                label="Phone"
                name="phone"
                placeholder="Enter the phone"
              />

              {!id && (
                <>
                  <CustomFormField
                    form={form}
                    required
                    label="Email Address"
                    name="email"
                    placeholder="Enter your email address"
                  />
                  <CustomFormField
                    form={form}
                    required
                    label="Password"
                    name="password"
                    placeholder="Create a strong password"
                  />

                  <CustomFormField
                    form={form}
                    required
                    label="Confirm Password"
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                  />
                </>
              )}

              <CustomFormField form={form} label="User Role" name="role">
                <Select options={options} placeholder="Select a role" />
              </CustomFormField>

              <div className="col-span-full">
                <ButtonWithLoading
                  isPending={isPending}
                  title={title}
                  type="submit"
                />
              </div>
            </div>
          </Card>

          <UploadModel type="upload" {...{ setPreview, preview }} />
        </form>
      </Form>
      {auth?._id === id && (
        <Card className={"w-xl"}>
          <PasswordUpdation
            {...{ id }}
            apiend="/api/auth/update-pass-admin"
            redirecturl={ADMIN_SIGNIN}
            logoutfn={adminLogout}
            isReader={false}
          />
        </Card>
      )}
    </>
  );
};
