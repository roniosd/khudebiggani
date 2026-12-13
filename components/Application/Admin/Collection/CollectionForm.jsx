"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Card, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";

import { zodSchema } from "@/lib/zodSchema";
import { useFormMutation } from "@/hooks/useFormMutation";
import { useGetSingleData } from "@/hooks/useGetSingleData";
import { useGetAll } from "@/hooks/useGetAll";

import Select from "@/components/Global/SearchSelect";
import { UploadModel } from "@/components/Global/UploadModel";

import ButtonWithLoading from "../../ButtonWithLoading";
import CustomFormField from "../../CustomFormField";
import { SlugGeneratorFields } from "../SlugGeneratorFields";

export const CollectionForm = ({ id, title }) => {
  const [preview, setPreview] = useState("");
  const form = useForm({
    resolver: zodResolver(
      zodSchema.pick({
        title: true,
        titleInBangla: true,
        slug: true,
        image: true,
        books: true,
        status: true,
      }),
    ),
    defaultValues: {
      title: "",
      titleInBangla: "",
      slug: "",
      image: "",
      books: [],
      status: "",
      author: "",
      publisher: "",
      category: "", 
    },
  });
  useEffect(() => {
    form.setValue("image", preview ? preview.split("/").pop() : "");
  }, [preview]);

  const watch = form.watch();

  const mutationFn = async (values) => {
    const url = id ? `/api/collection/edit/${id}` : "/api/collection/add";

    const method = id ? axios.put : axios.post;

    const { data } = await method(url, values);

    return data;
  };

  const { data } = useGetSingleData(id, "api/collection/show", "collection");

  useEffect(() => {
    if (data?.collection) {
      form.reset({
        ...data.collection,
        status: String(data.collection.status),
      });
      if (data?.collection?.image)
        setPreview(
          `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.collection?.image}`,
        );
    }
  }, [data]);

  const { mutate, isPending } = useFormMutation(mutationFn, form, id);

  const onSubmit = (values) => mutate(values);

  const models = ["product", "category", "authors", "publisher"];

  const results = models.reduce((acc, model) => {
    acc[model] = useGetAll(`${model}Options`, "/api/options", {
      model,
    }).data?.data;

    return acc;
  }, {});

  const createOptions = (data, labelKey, labelKey2) =>
    data?.map((item) => ({
      label: item[labelKey2],
      label2: item[labelKey],
      value: item._id,
    })) || [];

  const cateoptions = createOptions(
    results.category,
    "nameinEnglish",
    "nameinBangla",
  );

  const puboptions = createOptions(
    results.publisher,
    "en_publication",
    "bn_publication",
  );

  const authoptions = createOptions(results.authors, "en_author", "bn_author");
  const hasFilter =
    watch.publisher || watch.category || watch.author;

  const productoptions =
    results.product
      ?.filter((product) => {
        if (!hasFilter) return true;

        return (
          (!watch.publisher || product.publisherId === watch.publisher) &&
          (!watch.category || product.categoryId === watch.category) &&
          (!watch.author || product.authorId === watch.author) 
        );
      })
      .map((item) => ({
        label: item.nameInBangla,
        label2: item.nameInEnglish,
        value: item._id,
        image: item.cover
          ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${item.publisherId}/${item.cover}`
          : "https://bookmark.com.bd/uploads/default-book.png",
      })) || [];

  const selectFields = [
    {
      label: "🔍Search Category",
      name: "category",
      options: cateoptions,
    },
    {
      label: "🔍Search Publisher",
      name: "publisher",
      options: puboptions,
    },
    {
      label: "🔍Search Author",
      name: "author",
      options: authoptions,
    },
  ];

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col lg:flex-row gap-4"
      >
        <Card className="w-full p-3 lg:p-5">
          <CardTitle className="text-2xl font-bold">{title}</CardTitle>

          <div className="grid gap-3 sm:grid-cols-3">
            <SlugGeneratorFields
              form={form}
              label="Title"
              name1="titleInBangla"
              name2="title"
              name3="slug"
            />

            <div className="col-span-full flex flex-col lg:flex-row gap-2">
              {selectFields.map((field) => (
                <CustomFormField
                  key={field.name}
                  form={form}
                  label={field.label}
                  name={field.name}
                >
                  <Select options={field.options || []} />
                </CustomFormField>
              ))}
            </div>

            <CustomFormField form={form} required label="Books" name="books">
              <Select
                isMulti
                options={productoptions}
                value={watch.books || []}
                onChange={(val) => form.setValue("books", val)}
              />
            </CustomFormField>
          </div>
        </Card>

        <Card className="lg:w-md p-4 h-fit">
          <UploadModel
            label="Upload collection photo"
            type="upload"
            {...{ preview, setPreview }}
          />

          <CustomFormField form={form} required label="Status" name="status">
            <Select
              options={[
                { label: "Select status", value: "" },
                { label: "Published", value: "1" },
                { label: "Unpublished", value: "0" },
              ]}
            />
          </CustomFormField>
          <div className="flex items-center justify-center">
            <ButtonWithLoading
              isPending={isPending}
              title={title}
              type="submit"
            />
          </div>
        </Card>
      </form>
    </Form>
  );
};
