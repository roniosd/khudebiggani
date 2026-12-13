"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { CreditCard } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

import { Form } from "@/components/ui/form";
import { UploadModel } from "@/components/Global/UploadModel";
import ButtonWithLoading from "@/components/Application/ButtonWithLoading";
import CustomFormField from "@/components/Application/CustomFormField";
import { useFormMutation } from "@/hooks/useFormMutation";
import { InfoCard } from "./InfoCard";
import { SimpleModel } from "../../SimpleModel";

const formSchema = z.object({
  transaction_id: z.string().trim().min(1, "Transaction ID is required"),
  profOfPayment: z.string().trim().min(1, "Proof of payment is required"),
});

export const PaymentStatusChange = ({ data }) => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState("");
  const orderId = data?._id;
  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      transaction_id: "",
      profOfPayment: "",
    },
  });

  const mutationFn = async (values) => {
    const response = await axios.post("/api/order/paymentstatus", {
      id: orderId,
      ...values,
    });
    return response.data;
  };

  const { mutate, isSuccess, isPending } = useFormMutation(mutationFn, form);

  useEffect(() => {
    form.setValue("profOfPayment", preview ? preview.split("/").pop() : "");
  }, [form, preview]);

  useEffect(() => {
    if (!isSuccess) return;
    queryClient.invalidateQueries({ queryKey: ["orders"] });
    queryClient.invalidateQueries({ queryKey: ["order", orderId] });
    setOpen(false);
    setPreview("");
  }, [orderId, isSuccess, queryClient]);

  return (
    <>
      <InfoCard title="Payment Status">
        <SimpleModel
          className={"lg:max-w-sm no-scrollbar"}
          icon={CreditCard}
          trigger={data?.transectionstatus}
          title={"Change Payment Status"}
          {...{ open, setOpen }}
        >
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(mutate)}
              className="space-y-4 flex flex-col justify-center items-center"
            >
              <CustomFormField
                form={form}
                required
                label="Transaction ID"
                name="transaction_id"
                placeholder="Enter transaction ID"
              />

              <UploadModel
                label="Proof of Payment"
                type="upload"
                required
                className="w-full p-0 bg-transparent "
                preview={preview}
                setPreview={setPreview}
              />

              <ButtonWithLoading
                type="submit"
                title="Confirm Payment"
                isPending={isPending}
              />
            </form>
          </Form>
        </SimpleModel>
      </InfoCard>
    </>
  );
};
