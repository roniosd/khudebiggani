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
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Select from "@/components/Global/SearchSelect";
import { UploadModel } from "@/components/Global/UploadModel";
import { useGetAll } from "@/hooks/useGetAll";

export const SliderForm = ({ id, title }) => {
  const formSchema = zodSchema.pick({
    slidertitle: true,
    btntext: true,
    btnlink: true,
    imgurl: true,
    alttext: true,
    sliderCategoryId: true,
    sliderStatus: true,
  });
  const [preview, setPreview] = useState("");

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: {
      slidertitle: "",
      btntext: "",
      btnlink: "",
      imgurl: "",
      alttext: "",
      sliderCategoryId: "",
      sliderStatus: "",
    },
  });

  useEffect(() => {
    if (preview) {
      form.setValue("imgurl", preview?.split("/").pop());
    } else {
      form.setValue("imgurl", "");
    }
  }, [preview]);

  const mutationFn = async (values) => {
    const { data } = id
      ? await axios.put(`/api/slider/edit/${id}`, values)
      : await axios.post("/api/slider/add", values);
    return data;
  };
  const fetchSlider = async (id) => {
    const { data } = await axios.get(`/api/slider/show/${id}`);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["slider", id],
    queryFn: () => fetchSlider(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data?.slider) {
      form.reset(data?.slider);
    }
    form.setValue("sliderStatus", String(data?.slider?.sliderStatus));
    if (data?.slider?.imgurl)
      setPreview(
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.slider?.imgurl}`,
      );
  }, [data]);

  const { mutate, isPending, isSuccess } = useFormMutation(
    mutationFn,
    form,
    id,
  );
  const { data: getcategory } = useGetAll("categoryOptions", "/api/options", {
    model: "category",
    categoryType: "graphics",
  });
  const options = getcategory?.data?.map((cat) => ({
    label: cat.nameinEnglish,
    value: cat._id,
  }));

  useEffect(() => {
    if (isSuccess && !id) setPreview("");
  }, [isSuccess]);

  const onSubmit = (values) => {
    mutate(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex gap-5 justify-between"
      >
        <Card className="w-full p-5">
          <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4 w-full">
            {/* Slider Title */}
            <CustomFormField
              form={form}
              required
              label="Slider Title"
              name="slidertitle"
              placeholder="Enter a beautiful slider title"
            />

            {/* Button Text */}
            <CustomFormField
              form={form}
              required
              label="Button Text"
              name="btntext"
              placeholder="Enter button text (Example: Shop Now)"
            />

            {/* Button Link */}
            <CustomFormField
              form={form}
              required
              label="Button Link"
              name="btnlink"
              placeholder="Enter redirect URL"
            />

            {/* Alt Text */}
            <CustomFormField
              form={form}
              required
              label="Image Alt Text"
              name="alttext"
              placeholder="Describe the image for accessibility"
            />

            {/* Slider Category */}
            <CustomFormField
              form={form}
              required
              label="Slider Category"
              name="sliderCategoryId"
            >
              <Select options={options} />
            </CustomFormField>

            {/* Slider Status */}
            <CustomFormField
              form={form}
              required
              label="Slider Status"
              name="sliderStatus"
            >
              <Select
                options={[
                  { label: "Select slider status", value: "" },
                  { label: "Published", value: "1" },
                  { label: "Draft", value: "0" },
                ]}
              />
            </CustomFormField>

            {/* Submit Button */}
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
  );
};
