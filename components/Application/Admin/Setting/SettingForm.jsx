/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Card, CardTitle } from "@/components/ui/card";
import ButtonWithLoading from "../../ButtonWithLoading";
import CustomFormField from "../../CustomFormField";
import { Form } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useFormMutation } from "@/hooks/useFormMutation";
import axios from "axios";
import { useGetAll } from "@/hooks/useGetAll";
import { UploadModel } from "@/components/Global/UploadModel";
import { Textarea } from "@/components/ui/textarea";

export const SettingForm = ({ title, social }) => {
  const [logopreview, setLogoPreview] = useState();
  const [faviconpreview, setFaviconPreview] = useState();
  const [footerLogopreview, setfooterLogoPreview] = useState();
  const form = useForm({
    defaultValues: {
      siteName: "",
      siteTitle: "",
      contact1: "",
      contact2: "",
      copyright: "",
      email: "",
      address: "",
      facebook: "",
      twitter: "",
      youtube: "",
      instagram: "",
      siteDescription: "",
      sitePrivacy: "",
      siteFavicon: "",
      siteLogo: "",
      footerLogo: "",
      footerMenu1: "",
      footerMenu2: "",
      delChargeInDhaka: 0,
      delChargeOutDhaka: 0,
    },
  });

  const mutationFn = async (values) => {
    const { data } = await axios.put("/api/siteSetting/edit", values);
    return data;
  };

  const { data } = useGetAll("setting", `/api/siteSetting`);

  useEffect(() => {
    if (data) {
      form.reset(data);
      data?.siteLogo &&
        setLogoPreview(
          `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.siteLogo}`,
        );
      data?.siteFavicon &&
        setFaviconPreview(
          `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.siteFavicon}`,
        );
      data?.footerLogo &&
        setfooterLogoPreview(
          `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${data?.footerLogo}`,
        );
    }
  }, [data]);

  useEffect(() => {
    form.setValue(
      "siteFavicon",
      faviconpreview ? faviconpreview.split("/").pop() : "",
    );
    form.setValue("siteLogo", logopreview ? logopreview.split("/").pop() : "");
    form.setValue(
      "footerLogo",
      footerLogopreview ? footerLogopreview.split("/").pop() : "",
    );
  }, [faviconpreview, logopreview, footerLogopreview]);

  const { mutate, isPending } = useFormMutation(mutationFn);

  const onSubmit = (values) => {
    mutate(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex gap-5 justify-between"
      >
        {social ? (
          <Card className="w-150 h-fit p-5">
            <CardTitle className={"text-2xl font-bold"}>
              Social Accounts{" "}
            </CardTitle>
            {["facebook", "twitter", "youtube", "instagram"].map((item) => (
              <CustomFormField
                key={item}
                form={form}
                label={`${item} URL`}
                name={item}
                placeholder={`Enter ${item} URL`}
              />
            ))}
            {/* Submit */}
            <div className="col-span-full  mt-5 flex justify-end">
              <ButtonWithLoading
                isPending={isPending}
                title={title}
                type="submit"
              />
            </div>
          </Card>
        ) : (
          <>
            <Card className="w-full p-5">
              <CardTitle className={"text-2xl font-bold"}>{title}</CardTitle>
              <div className="grid gap-4 sm:grid-cols-4">
                {/* Site Name */}
                <CustomFormField
                  form={form}
                  label="Site Name"
                  name="siteName"
                  placeholder="Enter site name"
                />

                {/* Site Title */}
                <CustomFormField
                  form={form}
                  label="Site Title"
                  name="siteTitle"
                  placeholder="Enter site title"
                />

                {/* Contact 1 */}
                <CustomFormField
                  form={form}
                  label="Primary Contact"
                  name="contact1"
                  placeholder="Enter primary contact number"
                />

                {/* Contact 2 */}
                <CustomFormField
                  form={form}
                  label="Secondary Contact"
                  name="contact2"
                  placeholder="Enter secondary contact number"
                />

                {/* Email */}
                <CustomFormField
                  form={form}
                  label="Email Address"
                  name="email"
                  placeholder="Enter email address"
                  type="email"
                />

                {/* Copyright */}
                <CustomFormField
                  form={form}
                  label="Copyright Text"
                  name="copyright"
                  placeholder="Enter copyright text"
                />

                {/* 
                <CustomFormField
                  form={form}
                  label="Footer Menu 1"
                  name="footerMenu1"
                  placeholder="Enter footer menu 1 ID"
                />
 
                <CustomFormField
                  form={form}
                  label="Footer Menu 2"
                  name="footerMenu2"
                  placeholder="Enter footer menu 2 ID"
                /> */}

                {/* Address */}
                <CustomFormField
                  form={form}
                  label="Address"
                  name="address"
                  placeholder="Enter full address"
                  type="textarea"
                />
                {/* Privacy Policy */}
                <CustomFormField
                  form={form}
                  label="Privacy Policy"
                  name="sitePrivacy"
                  placeholder="Enter privacy policy"
                  type="textarea"
                />
                {/* Delivery Charge Inside Dhaka */}
                <CustomFormField
                  form={form}
                  label="Delivery Charge (Inside Dhaka)"
                  name="delChargeInDhaka"
                  placeholder="Enter delivery charge inside Dhaka"
                  type="number"
                />

                {/* Delivery Charge Outside Dhaka */}
                <CustomFormField
                  form={form}
                  label="Delivery Charge (Outside Dhaka)"
                  name="delChargeOutDhaka"
                  placeholder="Enter delivery charge outside Dhaka"
                  type="number"
                />

                {/* Site Description */}
                <div className="col-span-full">
                  <CustomFormField
                    form={form}
                    label="Site Description"
                    name="siteDescription"
                  >
                    <Textarea />
                  </CustomFormField>
                </div>

                {/* Submit */}
                <div className="col-span-full  mt-5 flex justify-end">
                  <ButtonWithLoading
                    isPending={isPending}
                    title={title}
                    type="submit"
                  />
                </div>
              </div>
            </Card>

            <div className="min-w-xs space-y-5 bg-accent h-fit p-4 rounded-xl">
              <CardTitle className={"text-2xl font-bold"}>
                Site Logo(s)
              </CardTitle>
              <UploadModel
                label="Upload site logo"
                type="upload"
                preview={logopreview}
                setPreview={setLogoPreview}
              />
              <UploadModel
                label="Upload site favicon"
                type="upload"
                preview={faviconpreview}
                setPreview={setFaviconPreview}
              />
              <UploadModel
                label="Upload site footer logo"
                type="upload"
                preview={footerLogopreview}
                setPreview={setfooterLogoPreview}
              />
            </div>
          </>
        )}
      </form>
    </Form>
  );
};
