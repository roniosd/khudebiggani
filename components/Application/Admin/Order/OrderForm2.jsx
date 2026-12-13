/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { BooksSelection } from "@/components/Application/Admin/CreateOrder/BooksSelection";
import { CreateOrderHeader } from "@/components/Application/Admin/CreateOrder/CreateOrderHeader";
import {
  createOrderSchema,
  defaultCreateOrderValues,
} from "@/components/Application/Admin/CreateOrder/createOrderConfig";
import { CustomerInformation } from "@/components/Application/Admin/CreateOrder/CustomerInformation";
import { DeliveryInformation } from "@/components/Application/Admin/CreateOrder/DeliveryInformation";
import { ShippingSummary } from "@/components/Application/Admin/CreateOrder/ShippingSummary";
import { StickyActionBar } from "@/components/Application/Admin/CreateOrder/StickyActionBar";
import { Form } from "@/components/ui/form";
import { useFormMutation } from "@/hooks/useFormMutation";
import { useGetAll } from "@/hooks/useGetAll";
import { PaymentSummary } from "./PaymentSummary";

export const OrderForm2 = ({ title = "Create Order" }) => {
  const [customerType, setCustomerType] = useState("existing");
  const [quantities, setQuantities] = useState({});
  const [selectaddress, setSelectedAddress] = useState({});

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(createOrderSchema(Boolean(selectaddress?._id))),
    defaultValues: defaultCreateOrderValues,
  });
  useEffect(() => {
    if (Object.keys(form.formState.errors).length > 0) {
      console.log("Validation Errors:", form.formState.errors);
    }
  }, [form.formState.errors]);

  const { data: books, isLoading } = useGetAll(
    "productOptions",
    "/api/options",
    {
      model: "product",
    },
  );
  const { data: readers, isPending: readerPending } = useGetAll(
    "readerOptions",
    "/api/options",
    {
      model: "reader",
    },
  );

  const selectedBookIds = form.watch("orderbooks") || [];
  const shippingCharge = Number(form.watch("shippingcharge") || 0);

  const readerOption = readers?.data?.map((reader) => ({
    label: reader.fullname,
    label2: reader.phone,
    value: String(reader._id),
  }));

  const booksOption = books?.data?.map((book) => ({
    label: book.nameInBangla,
    label2: book.nameInEnglish,
    value: String(book._id),
  }));

  const selectedReader = readers?.data?.find(
    (reader) => String(reader._id) === form.watch("readerId"),
  );

  const selectedBooks =
    books?.data?.filter((book) => selectedBookIds.includes(String(book._id))) ||
    [];

  const subtotal = selectedBooks.reduce((total, book) => {
    const qty = quantities[book._id] || 1;
    return total + qty * Number(book.salePrice || 0);
  }, 0);
  const grandTotal = subtotal + shippingCharge;

  const { mutate, isPending, isSuccess } = useFormMutation(async (values) => {
    const { data } = await axios.post("/api/order/add", values);
    return data;
  }, form);

  const handleQtyChange = (id, type) => {
    setQuantities((prev) => {
      const currentQty = prev[id] || 1;
      const nextQty = type === "increase" ? currentQty + 1 : currentQty - 1;
      return { ...prev, [id]: Math.max(1, nextQty) };
    });
  };

  const handleRemoveBook = (id) => {
    form.setValue(
      "orderbooks",
      selectedBookIds.filter((bookId) => bookId !== String(id)),
      { shouldValidate: true },
    );
  };

  const handleReset = () => {
    form.reset();
    setCustomerType("existing");
    setQuantities({});
    setSelectedAddress({});
  };
  
  useEffect(() => {
    if (isSuccess) {
      handleReset();
    }
  }, [isSuccess]);

  const district = form.watch("districts");
  const city = form.watch("city");
  const address = form.watch("address");
  const canCreateOrder =
    (customerType === "existing"
      ? Boolean(form.watch("readerId"))
      : Boolean(form.watch("fullname") && form.watch("phone"))) &&
    (Boolean(selectaddress?._id) ||
      (Boolean(district) && Boolean(city) && Boolean(address))) &&
    selectedBooks.length > 0;

  const totalQuantity = selectedBooks.reduce((total, book) => {
    return total + (quantities[book._id] || 1);
  }, 0);
  const onSubmit = (values) => {
    mutate({
      ...values,
      amount: grandTotal,
      address: Boolean(selectaddress?._id)
        ? {
            ...selectaddress,
            districts: selectaddress?.districts || selectaddress?.city || "N/A",
          }
        : { districts: district, city, address },
      readerId: customerType === "existing" ? values.readerId : "",
      shippingcharge: shippingCharge,
      products: selectedBooks.map((book) => {
        const qty = quantities[book._id] || 1;
        return {
          productId: book._id,
          quantity: qty,
          price: qty * Number(book.salePrice || 0),
          productName: book?.nameInBangla,
          author: book?.authorId,
        };
      }),
    });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="min-h-screen pb-28 font-sans text-slate-950"
      >
        <div className="mx-auto w-full max-w-440 px-6 py-10">
          <CreateOrderHeader title={title} />

          <div className="grid grid-cols-1 gap-8 xl:grid-cols-[38fr_62fr]">
            <div className="space-y-6">
              <CustomerInformation
                {...{
                  form,
                  customerType,
                  readerOption,
                  setCustomerType,
                  selectedReader,
                  readerPending,
                }}
              />
              <DeliveryInformation
                {...{
                  form,
                  shippingCharge,
                  selectaddress,
                  setSelectedAddress,
                  totalQuantity,
                }}
                id={form.watch("readerId")}
              />
              <ShippingSummary shippingCharge={shippingCharge} />
            </div>

            <div className="space-y-6">
              <BooksSelection
                {...{
                  form,
                  booksOption,
                  handleQtyChange,
                  isLoading,
                  handleRemoveBook,
                  quantities,
                  selectedBookIds,
                  selectedBooks,
                }}
              />
              <PaymentSummary
                {...{
                  amount: subtotal,
                  shippingcharge: shippingCharge,
                  grandTotal,
                }}
              />
            </div>
          </div>
        </div>

        <StickyActionBar
          canCreateOrder={canCreateOrder}
          handleReset={handleReset}
          isPending={isPending}
        />
      </form>
    </Form>
  );
};
