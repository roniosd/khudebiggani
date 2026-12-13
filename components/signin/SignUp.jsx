"use client";
import { LeftSite } from "@/components/signin/LeftSite";
import { SignInFotter } from "@/components/signin/SigninFotter";
import { SignInHeader } from "@/components/signin/SigninHeader";
import { Form } from "@/components/ui/form";
import { zodSchema } from "@/lib/zodSchema";
import { login } from "@/reducer/AuthReducer";
import { READER_PROFILE, READER_SIGNIN } from "@/routes/ReaderRoute";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import z from "zod";
import CustomFormField from "../Application/CustomFormField";
import ButtonWithLoading from "../Application/ButtonWithLoading";
import { MdOutlineAssignmentReturn } from "react-icons/md";
export const userLoginSchema = zodSchema
  .pick({
    email: true,
    phone: true,
    fullname: true,
    password: true,
    username: true,
  })
  .extend({
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password and confirm password must be same!",
    path: ["confirmPassword"],
  });

export const SignUP = () => {
  const route = useRouter();

  const dispatch = useDispatch();
  const [isPending, setIsPending] = useState(false);

  const form = useForm({
    resolver: zodResolver(userLoginSchema),
    mode: "onChange",
    defaultValues: {
      fullname: "",
      password: "",
      phone: "",
      email: "",
      username: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values) => {
    setIsPending(true);

    try {
      const { data } = await axios.post("/api/auth/register", values);
      if (!data.success) throw new Error(data.message);

      toast.success(data.message || "Success!");

      if (data.success) {
        window.location.href = READER_PROFILE;
        dispatch(login(data.data));
      }
      form.reset();
    } catch (err) {
      toast.error(err?.message || "Errrrr!");
      console.log(err);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section className="bg-linear-to-r from-blue-50 to-indigo-100 flex justify-center items-center min-h-screen p-5">
      <div
        className={`bg-white rounded-2xl flex flex-col md:flex-row lg:flex-row-reverse gap-8 w-full max-w-6xl transition-all duration-500`}
      >
        {/* Left side image */}
        <LeftSite isSignup />

        {/* Right side form */}
        <div className="flex-1 p-8 animate-slide-in-from-bottom">
          <SignInHeader />

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <div className="flex gap-2 col-span-full">
                <CustomFormField
                  form={form}
                  name="fullname"
                  label="Enter your name"
                  placeholder="Enter your name"
                />{" "}
                <CustomFormField
                  form={form}
                  name="username"
                  label="Enter your username"
                  placeholder="Enter your username"
                />{" "}
              </div>
              <CustomFormField
                form={form}
                label="Email"
                name="email"
                type="email"
                placeholder="roni@gmail.com"
              />
              <div className="flex gap-2 col-span-full">
                <CustomFormField
                  form={form}
                  label="Password"
                  name="password"
                  type="password"
                  className="w-full"
                  placeholder="************"
                />
                <CustomFormField
                  form={form}
                  className="w-full"
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  placeholder="Re-enter the password"
                />
              </div>
              <CustomFormField
                form={form}
                label="Phone Number"
                placeholder="01..."
                name="phone"
              />
              <ButtonWithLoading
                className={"w-full h-12 text-sm font-medium "}
                isPending={isPending}
                type="submit"
                title={"Register"}
                icon={<MdOutlineAssignmentReturn />}
              />
            </form>
          </Form>

          <SignInFotter link={READER_SIGNIN} isSignup />
        </div>
      </div>
    </section>
  );
};

export default SignUP;
