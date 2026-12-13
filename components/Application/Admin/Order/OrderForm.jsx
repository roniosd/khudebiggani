/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { Card, CardTitle } from "@/components/ui/card";
import CustomFormField from "../../CustomFormField";
import { Form } from "@/components/ui/form";
import { zodSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

import { useFormMutation } from "@/hooks/useFormMutation";
import axios from "axios";
import Select from "@/components/Global/SearchSelect";
import { useGetAll } from "@/hooks/useGetAll";
import { ToggleButton } from "@/components/Global/ToggleButton";
import { Input } from "@/components/ui/input";
import z from "zod";

export const OrderForm = ({ title }) => {
  const [status, setStatus] = useState(false);
  const [quantities, setQuantities] = useState({});
  const formSchema = zodSchema
    .pick({
      email: true,
      address: true,
      districts: true,
      city: true,
      amount: true,
      shippingcharge: true,
    })
    .extend({
      fullname: z.string(),
      readerId: z.string(),
      phone: z.string(),
    });

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      readerId: "",
      phone: "",
      fullname: "",
      email: "",
      address: "",
      districts: "",
      city: "",
      amount: "",
      shippingcharge: "",
      orderbooks: "",
      products: [],
    },
  });

  const mutationFn = async (values) => {
    const { data } = await axios.post("/api/order/add", values);
    return data;
  };

  const { mutate, isPending } = useFormMutation(mutationFn, form);

  const onSubmit = (values) => {
    values.products = selectedBooks.map((book) => ({
      productId: book._id,
      quantity: quantities[book._id] || 1,
      price: (quantities[book._id] || 1) * book.salePrice,
      productName: book?.nameInBangla,
      author: book?.authorId,
    }));

    mutate(values);
  };

  const { data: books } = useGetAll("productOptions", "/api/options", {
    model: "product",
  });

  const { data: readers } = useGetAll("readerOptions", "/api/options", {
    model: "reader",
  });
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
  const extraBooks =
    Math.floor(Math.max(0, form.watch("orderbooks")?.length - 1) / 2) * 5;
  const handleQtyChange = (id, qty) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Number(qty) || 1,
    }));
  };
  const selectedBooks =
    books?.data?.filter((book) =>
      (form.watch("orderbooks") || []).includes(String(book._id)),
    ) || [];
  const totalPrice = selectedBooks.reduce((total, book) => {
    const qty = quantities[book._id] || 1;

    return total + qty * book.salePrice;
  }, 0);
  const shipping = Number(form.watch("shippingcharge") || 0);

  const grandTotal = totalPrice + shipping;

  useEffect(() => {
    form.setValue("amount", grandTotal);
  }, [grandTotal, form]);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex gap-5 justify-between"
      >
        <Card className="w-full p-5">
          <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>

          <div className="gap-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  w-full">
            <div className="flex items-center gap-2">
              <ToggleButton
                label={"Is New Customer? No "}
                {...{ status, setStatus }}
              />
              Yes
            </div>
            {status ? (
              <>
                <CustomFormField
                  form={form}
                  required
                  label="Enter a reader name"
                  name="fullname"
                  placeholder={"Enter the reader name"}
                />

                <CustomFormField
                  form={form}
                  required
                  label="Enter a reader phone"
                  name="phone"
                  placeholder={"Enter the reader phone"}
                />
                <CustomFormField
                  form={form}
                  type="email"
                  label="Enter a reader email"
                  name="email"
                  placeholder={"Enter the reader email"}
                />
              </>
            ) : (
              <CustomFormField form={form} label="Reader List" name="readerId">
                <Select
                  searchholder="Search by name and phone"
                  options={readerOption}
                />
              </CustomFormField>
            )}

            <CustomFormField form={form} label="Books List" name="orderbooks">
              <Select
                value={form.watch("orderbooks") || []}
                onChange={(val) => form.setValue("orderbooks", val)}
                options={booksOption}
                isMulti
              />
            </CustomFormField>

            <Card className="col-span-full flex items-center justify-center py-5 border-t">
              <div className="space-y-2 max-h-70 overflow-y-auto">
                {selectedBooks.map((book) => {
                  const qty = quantities[book._id] || 1;
                  const subtotal = qty * book.salePrice;

                  return (
                    <div
                      key={book._id}
                      className="grid grid-cols-4 gap-3 items-center"
                    >
                      <div>{book.nameInBangla}</div>

                      <div>Tk.{book.salePrice}</div>

                      <Input
                        type="number"
                        min={1}
                        value={qty}
                        onChange={(e) =>
                          handleQtyChange(book._id, e.target.value)
                        }
                      />

                      <div>Tk.{subtotal}</div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <CustomFormField
              form={form}
              label={`Shipping Inside-${extraBooks + 60}, Outside-${extraBooks + 70}`}
              name="shippingcharge"
              placeholder={"Enter shipping charge"}
            />

            <CustomFormField form={form} label={`Grant Total`} name="amount" />
          </div>
        </Card>
        {/* <OrderSideBar form={form} isPending={isPending} /> */}
      </form>
    </Form>
  );
};
