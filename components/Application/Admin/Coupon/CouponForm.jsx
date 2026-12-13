/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { CardTitle } from "@/components/ui/card";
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
import { Button } from "@/components/ui/button";
import { RefreshCcw } from "lucide-react";

export const CouponForm = ({ id, title }) => {
  const formSchema = zodSchema.pick({
    code: true,
    minAmount: true,
    validity: true,
    couponDiscount: true,
  });

  const form = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      code: "",
      minAmount: 0,
      validity: "",
      couponDiscount: "",
    },
  });

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/coupon/edit/${id}`, values)
      : await axios.post("/api/coupon/add", values);
    return data;
  };

  const fetchCoupon = async (id) => {
    const { data } = await axios.get(`/api/coupon/show/${id}`);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["coupon", id],
    queryFn: () => fetchCoupon(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.coupon) {
      form.reset({
        ...data.coupon,
        validity: new Date(data.coupon.validity).toISOString().split("T")[0],
      });
    }
  }, [data]);

  const { mutate, isPending } = useFormMutation(mutationFn, form, id);
  const GenCoupon = () => {
    const shortCode =
      "#" +
      Array.from(
        { length: 8 },
        () =>
          "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 36)]
      ).join("");

    form.setValue("code", shortCode);
  };
  useEffect(() => {
    GenCoupon();
  }, []);
  const onSubmit = (values) => {
    mutate(values);
  };

  return (
    <>
      <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>
      <div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="gap-3 grid sm:grid-cols-2   "
          >
            <div className="flex w-full gap-2">
              {/* Input Field */}
              <div className="flex-1">
                <CustomFormField
                  form={form}
                  label="Enter a code"
                  name="code"
                  placeholder="Enter the code"
                />
              </div>

              {/* Button */}
              <Button
                type="button"
                onClick={() => GenCoupon()}
                className={"mt-auto py-6"}
              >
                <RefreshCcw size={24} />
              </Button>
            </div>

            <CustomFormField
              form={form}
              label="Enter a min amount"
              type="number"
              name="minAmount"
              placeholder={"Enter the min amount"}
            />
            
            <CustomFormField
              form={form}
              type="number"
              label="Enter a coupon discount"
              name="couponDiscount"
              placeholder={"Enter the coupon discount"}
            />

            <CustomFormField
              form={form}
              label="Enter a validity"
              name="validity"
              placeholder={"Enter the validity"}
              type="date"
            />
            <div className="col-span-full">
              <ButtonWithLoading
                isPending={isPending}
                title={title}
                type={"submit"}
              />
            </div>
          </form>
        </Form>
      </div>
    </>
  );
};
