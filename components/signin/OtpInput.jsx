"use client";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { zodSchema } from "@/lib/zodSchema";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { login } from "@/reducer/AuthReducer";
import { READER_PROFILE } from "@/routes/ReaderRoute";
import ButtonWithLoading from "../Application/ButtonWithLoading";
import CustomFormField from "../Application/CustomFormField";
import { Form } from "../ui/form";
import { insertAll } from "@/reducer/CartReducer";
import { ArrowLeft } from "lucide-react";

const RESEND_SECONDS = 120;

/* 01712345678 -> 01712••••78 */
const maskPhone = (phone = "") =>
  phone.replace(/^(\+?\d{2,5})\d{4,}(\d{2})$/, "$1••••$2") || phone;

const formatCountdown = (total) => {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
};

export const Otpinput = ({
  phone,
  callback,
  setOpen,
  inModel,
  onChangePhone,
}) => {
  const dispatch = useDispatch();
  const [isPending, setIsPending] = useState(false);
  const [isResendPending, setisResendPending] = useState(false);
  const cart = useSelector((store) => store.cartStore);

  const OtpSchema = zodSchema.pick({
    otp: true,
    phone: true,
  });

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(OtpSchema),
    defaultValues: {
      phone,
      otp: "",
    },
  });

  const onSubmitOtp = async (values) => {
    if (!phone) {
      toast.error("মোবাইল নম্বর পাওয়া যায়নি। আবার চেষ্টা করুন।");
      return;
    }
    setIsPending(true);
    try {
      const { data } = await axios.post("/api/auth/otp", values);
      if (!data.success) throw new Error(data.message);
      const guestCart = cart.products;

      if (data.success) {
        toast.success(data.message || "Success!");
        dispatch(login(data.data));

        if (setOpen) setOpen(false);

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

        const safeCallback = callback || READER_PROFILE;
        if (!inModel) {
          window.location.href = safeCallback;
        }
      }

      form.reset();
    } catch (error) {
      toast.error(error?.message || "Errrrr!");
    } finally {
      setIsPending(false);
    }
  };

  const [timeLeft, setTimeLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleResend = async () => {
    setisResendPending(true);
    try {
      const { data } = await axios.post("/api/auth/resend-otp", {
        phone,
      });
      if (!data.success) throw new Error(data.message);

      toast.success(data.message || "Success!");
      setTimeLeft(RESEND_SECONDS);
    } catch (error) {
      toast.error(error?.message || "Errrrr!");
    } finally {
      setisResendPending(false);
    }
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-700 dark:bg-card">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
          কোডটি লিখুন
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          <span className="font-medium text-slate-900 dark:text-slate-100">
            {maskPhone(phone)}
          </span>{" "}
          নম্বরে ৬ ডিজিটের একটি কোড পাঠানো হয়েছে।
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmitOtp)}
          className="mt-6 space-y-5"
        >
          <div className="flex justify-center text-center">
            <CustomFormField form={form} name="otp">
              <InputOTP
                maxLength={6}
                inputMode="numeric"
                autoComplete="one-time-code"
                containerClassName="justify-center"
              >
                <InputOTPGroup>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <InputOTPSlot
                      autoFocus={i === 0}
                      key={i}
                      index={i}
                      className="h-12 w-11 text-base sm:h-14 sm:w-12 sm:text-lg"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </CustomFormField>
          </div>

          <ButtonWithLoading
            isPending={isPending}
            title="যাচাই করুন"
            type="submit"
            className="h-12 w-full rounded-xl bg-[#2864c2] text-base font-semibold hover:bg-[#1d58ae] active:scale-[.99]"
          />

          <div
            className="text-center text-sm text-slate-500 dark:text-slate-400"
            aria-live="polite"
          >
            {timeLeft > 0 ? (
              <span>{formatCountdown(timeLeft)} পরে আবার কোড পাঠাতে পারবেন</span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                disabled={isResendPending}
                className="cursor-pointer rounded-md font-semibold text-[#1d58ae] underline-offset-4 hover:underline focus-visible:ring-[3px] focus-visible:ring-[#2864c2]/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:text-blue-300"
              >
                {isResendPending ? "পাঠানো হচ্ছে..." : "আবার কোড পাঠান"}
              </button>
            )}
          </div>

          {onChangePhone && (
            <button
              type="button"
              onClick={onChangePhone}
              className="mx-auto flex cursor-pointer items-center gap-1.5 rounded-md text-sm text-slate-500 underline-offset-4 transition-colors hover:text-slate-900 hover:underline focus-visible:ring-[3px] focus-visible:ring-[#2864c2]/40 focus-visible:outline-none dark:text-slate-400 dark:hover:text-slate-100"
            >
              <ArrowLeft size={15} />
              নম্বর বদলান
            </button>
          )}
        </form>
      </Form>
    </div>
  );
};
