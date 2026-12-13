"use client";
import { LeftSite } from "@/components/signin/LeftSite";
import { SignInFotter } from "@/components/signin/SigninFotter";
import { SignInHeader } from "@/components/signin/SigninHeader";
import { SignInInputs } from "@/components/signin/SignInInputs";
import { Form } from "@/components/ui/form";
import { zodSchema } from "@/lib/zodSchema";
import { login } from "@/reducer/AuthReducer";
import { READER_PROFILE, READER_SIGNUP } from "@/routes/ReaderRoute";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import z from "zod";
import { Otpinput } from "./OtpInput";
import { insertAll } from "@/reducer/CartReducer";

const TABS = {
  email: "Login with Email",
  mobile: "Login with Mobile",
  forget: "Forget Password",
};

export const userLoginSchema = zodSchema
  .pick({
    email: true,
  })
  .extend({
    password: z.string().min(8, "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে"),
  });

/* A Bangladeshi mobile number, with or without the +88 country code. */
const otpLoginSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+?88)?01[3-9]\d{8}$/,
      "১১ ডিজিটের সঠিক মোবাইল নম্বর লিখুন (যেমন ০১৭১২৩৪৫৬৭৮)",
    ),
});

const forgetSchema = z.object({
  email_or_phone: z
    .string()
    .trim()
    .min(1, "ইমেইল অথবা মোবাইল নম্বর লিখুন"),
});

export const SignIn = ({ inModel = false, setOpen = null }) => {
  const cart = useSelector((store) => store.cartStore);
  const params = useSearchParams();
  const callback = params.get("callback");

  const dispatch = useDispatch();
  const [isPending, setIsPending] = useState(false);
  const [activeTab, setActiveTab] = useState(
    inModel ? TABS.mobile : TABS.email,
  );

  /* Read the remembered tab after mount: reading localStorage while
     rendering makes the client markup disagree with the server's. */
  useEffect(() => {
    if (inModel) return;
    const saved = localStorage.getItem("activeTab");
    if (saved === TABS.email || saved === TABS.mobile) setActiveTab(saved);
  }, [inModel]);

  useEffect(() => {
    if (inModel || activeTab === TABS.forget) return;
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab, inModel]);

  const isOtplogin = activeTab === TABS.mobile;
  const isForget = activeTab === TABS.forget;

  const [OtpPhone, setOtpPhone] = useState();

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(
      isOtplogin ? otpLoginSchema : isForget ? forgetSchema : userLoginSchema,
    ),
    defaultValues: {
      email: "",
      phone: "",
      password: "",
      email_or_phone: "",
    },
  });

  /* Switching method should not carry the previous method's errors over. */
  const changeTab = (tab) => {
    setActiveTab(tab);
    form.clearErrors();
  };

  const onSubmit = async (values) => {
    setIsPending(true);

    const guestCart = cart.products;

    const apiEndponi = isForget
      ? "/api/auth/reset-pass"
      : isOtplogin
        ? "/api/auth/send-otp"
        : "/api/auth/login";

    try {
      const { data } = await axios.post(apiEndponi, values);
      if (!data.success) throw new Error(data.message);

      toast.success(data.message || "Success!");

      if (data.success && isOtplogin) {
        setOtpPhone(values?.phone);
        return;
      }
      if (data.success && isForget) {
        changeTab(TABS.email);
        return;
      }

      if (data.success) {
        dispatch(login(data.data));

        const carts = data?.carts || [];
        if (carts.length > 0) dispatch(insertAll({ items: carts }));

        const userId = data?.data?._id;

        if (guestCart.length > 0) {
          const items = guestCart.map(
            ({
              nameInBangla,
              productId,
              salePrice,
              qty,
              cover,
              coverPrice,
              authorBnName,
            }) => ({
              readerId: userId,
              productId,
              productName: nameInBangla,
              author: authorBnName,
              price: salePrice,
              coverPrice,
              cover,
              quantity: Number(qty),
            }),
          );
          if (userId) await axios.post("/api/cart/add-array", { items });
        }
        const safeCallback =
          callback && !isOtplogin ? callback : READER_PROFILE;
        if (!inModel && !isOtplogin) {
          window.location.href = safeCallback;
        }
      }

      form.reset();
    } catch (err) {
      toast.error(err?.message || "Error!");
      console.log(err);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section
      className={
        !inModel
          ? "relative flex min-h-svh flex-col bg-linear-to-br from-[#102f68] via-[#1d58ae] to-[#2c75d2] sm:px-4 sm:py-8"
          : ""
      }
    >
      {/* Decorative glow. Clipped and inert so it can never push or hide content. */}
      {!inModel && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        </div>
      )}

      <div
        className={
          !inModel
            ? "animate-in fade-in slide-in-from-bottom-4 relative z-10 mx-auto mt-auto flex w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl duration-500 motion-reduce:animate-none sm:m-auto sm:rounded-3xl md:flex-row dark:bg-card"
            : "w-full"
        }
      >
        {/* Cover image, desktop only */}
        {!inModel && <LeftSite />}

        {/* Form */}
        <div
          className={
            !inModel
              ? "flex-1 px-5 pt-7 pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))] sm:px-8 sm:py-10 md:px-10 md:py-12"
              : ""
          }
        >
          <SignInHeader compact={inModel} />
          {OtpPhone ? (
            <Otpinput
              phone={OtpPhone}
              callback={callback}
              onChangePhone={() => setOtpPhone(undefined)}
              {...{ setOpen, inModel }}
            />
          ) : (
            <>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-5 sm:space-y-6"
                >
                  <SignInInputs
                    {...{ isPending, activeTab, form, inModel }}
                    setActiveTab={changeTab}
                  />
                </form>
              </Form>
              {!inModel && (
                <SignInFotter
                  link={READER_SIGNUP}
                  {...{ activeTab }}
                  setActiveTab={changeTab}
                />
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default SignIn;
