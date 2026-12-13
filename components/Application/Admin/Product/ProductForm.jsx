/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useFormMutation } from "@/hooks/useFormMutation";
import axios from "axios";
import { UploadModel } from "@/components/Global/UploadModel";
import { BasicInfo } from "./BasicInfo";
import { PriceInfor } from "./PriceInfo";
import { AdditonalInfo } from "./AdditonalInfo";
import { OthersIfo } from "./OthersIfo";
import { bookzodSchema } from "@/lib/bookZodSchema";
import { useGetAll } from "@/hooks/useGetAll";
import { useGetSingleData } from "@/hooks/useGetSingleData";
import { useSelector } from "react-redux";

export const ProductForm = ({ id, title, isAdmin }) => {
  const Pubauth = useSelector((store) => store.authStore.publisherauth);

  const [preview, setPreview] = useState("");
  const [publisher, setPublisher] = useState("");
  const [lookinside, setLookInside] = useState("");
  const [isEditor, setIsEditor] = useState(false);

  const formSchema = bookzodSchema.pick({
    nameInBangla: true,
    nameInEnglish: true,
    translator: true,
    bookSlug: true,
    authorId: true,
    publisherId: true,
    relatedBooks: true,
    categoryId: true,
    isbn: true,
    series: true,
    edition: true,
    coverType: true,
    coverDesigner: true,
    numberOfPages: true,
    stock: true,
    sku: true,
    language: true,
    dimension: true,
    readingAge: true,
    condition: true,
    flap: true,
    lookInside: true,
    cover: true,
    year: true,
    desc: true,
    discount: true,
    coverPrice: true,
    salePrice: true,
    saleType: true,
    preOrderDate: true,
    status: true,
    country: true,
    weight: true,
    color: true,
    isEditor: true,
  });

  useEffect(() => {
    form.setValue("cover", preview ? preview.split("/").pop() : "");
  }, [preview]);

  useEffect(() => {
    form.setValue("lookInside", lookinside || "");
  }, [lookinside]);

  useEffect(() => {
    form.setValue("isEditor", isEditor);
  }, [isEditor]);

  const form = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      ...Object.fromEntries(
        Object.keys(formSchema.shape).map((key) => [key, ""]),
      ),
      relatedBooks: [],
      lookInside: "",
      isEditor: 0,
    },
  });

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/products/edit/${id}`, values)
      : await axios.post("/api/products/add", values);
    return data;
  };

  const { data } = useGetSingleData(id, "api/products/show-pro", "product");

  useEffect(() => {
    const book = data?.product;
    if (book) {
      form.reset(book);
      setPreview(
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${book?.publisherId}/${book?.cover}`,
      );
      form.setValue("status", String(book?.status));
      setIsEditor(Boolean(book?.isEditor));
      setLookInside(book?.lookInside || " ");
      const ids = book?.relatedBooks
        ?.map((item) => String(item.bookid))
        .filter(Boolean);

      form.setValue("relatedBooks", ids);
    }
  }, [data, setPreview, setLookInside]);

  useEffect(() => {
    const publisherId = form.getValues("publisherId");
    if (publisherId) setPublisher(publisherId);
  }, [form.watch("publisherId")]);

  const { mutate, isPending, isSuccess } = useFormMutation(
    mutationFn,
    form,
    id,
  );

  useEffect(() => {
    if (isSuccess && !id) {
      setPreview("");
      setLookInside("");
      form.setValue("relatedBooks", []);
    }
  }, [isSuccess, form]);

  const publisherId = form.watch("publisherId");
  const categoryId = form.watch("categoryId");
  const authorId = form.watch("authorId");

  const { data: book } = useGetAll("productOptions", "/api/options", {
    model: "product",
    categoryId,
    authorId,
  });

  const onSubmit = (values) => {
    const formattedRelatedBooks = values.relatedBooks.map((id) => {
      const option = book?.data?.find((o) => String(o._id) === String(id));

      return {
        bookid: String(id),
        label: option?.nameInBangla || option?.nameInEnglish || "",
      };
    });

    values.relatedBooks = formattedRelatedBooks;

    mutate(values);
  };
  useEffect(() => {
    if (Pubauth?._id && !isAdmin) form.setValue("publisherId", Pubauth?._id);
  }, [Pubauth?._id, isAdmin]);

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex gap-5 justify-between"
        >
          <div className="space-y-5 w-full">
            <BasicInfo {...{ form, isAdmin, setIsEditor, isEditor }} />
            <PriceInfor form={form} />
            <AdditonalInfo
              form={form}
              books={book?.data}
              {...{
                setLookInside,
                lookinside,
                isPending,
                title,
                publisherId,
                categoryId,
                authorId,
              }}
            />
          </div>

          <div className="min-w-xs space-y-5">
            <UploadModel
              disabled={!form.watch("publisherId")}
              entity={publisher}
              type="publishersPhoto"
              {...{ setPreview, preview }}
            />
            <OthersIfo form={form} />
          </div>
        </form>
      </Form>
    </>
  );
};
