/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import UploadMedia from "@/components/Application/Admin/UploadMedia";
import ButtonWithLoading from "@/components/Application/ButtonWithLoading";
import CustomFormField from "@/components/Application/CustomFormField";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { zodSchema } from "@/lib/zodSchema";
import {
  ADMIN_CATEGORY_SHOW,
  ADMIN_DASHBORD,
  ADMIN_MEDIA_EDIT,
  ADMIN_MEDIA_SHOW,
} from "@/routes/AdminPanelRoute";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import Image from "next/image";
import { use, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

function MediaEdit({ params }) {
  const { id } = use(params);

  const fetchMedia = async (id) => {
    const { data } = await axios.get(`/api/media/show/${id}`);
    return data;
  };
  const updateMedia = async (id, values) => {
    const { data } = await axios.put(`/api/media/edit/${id}`, values);
    return data;
  };

  const { data } = useQuery({
    queryKey: ["media", id],
    queryFn: () => fetchMedia(id),
    enabled: !!id,
  });

  const formSchema = zodSchema.pick({
    alt: true,
    title: true,
  });

  const form = useForm({
    mode: "onChange",
    resolver: zodResolver(formSchema),
    defaultValues: Object.fromEntries(
      Object.keys(formSchema.shape).map((key) => [key, ""]),
    ),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (values) => updateMedia(id, values),
    onSuccess: (data) => {
      if (!data.success) throw new Error(data.message);
      toast.success(data.message);
    },
    onError: (data) => {
      toast.error(data.message);
    },
  });

  useEffect(() => {
    if (data?.media) {
      form.reset(data.media);
    }
  }, [data]);

  const onSubmit = (values) => {
    mutate(values);
  };
  const categoryBre = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Medias",
      url: ADMIN_MEDIA_SHOW,
    },
    {
      label: "Edit Media",
    },
  ];

  return (
    <>
      <AdminBreadcrumb element={categoryBre} />
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-2xl ">
          <CardHeader>
            <CardTitle className={"text-2xl text-center font-bold"}>
              Edit Your Media
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                {" "}
                <CustomFormField
                  form={form}
                  label="Enter a alt"
                  name="alt"
                  placeholder={"Enter the alt"}
                />
                <CustomFormField
                  form={form}
                  label="Enter a title"
                  name="title"
                  placeholder={"Enter the title"}
                />
                <div className="w-full max-h-90 overflow-hidden rounded">
                  <Image
                    src={data?.media?.secure_url || "/logo-black.png"}
                    alt={data?.media?.alt || `image`}
                    width={500}
                    height={300}
                    placeholder="blur"
                    blurDataURL="..."
                    className="w-full h-full object-cover"
                  />
                </div>
                <UploadMedia isMultiple={false} id={id} />
                <ButtonWithLoading
                  isPending={isPending}
                  title={"Update Media"}
                  type={"submit"}
                  className="w-full bg-blue-400 hover:bg-blue-600"
                />
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

export default MediaEdit;
