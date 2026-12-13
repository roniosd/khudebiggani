"use client";

import axios from "axios";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Edit, 
  Trash, 
  X,
} from "lucide-react";

import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";

import CustomFormField from "../../CustomFormField";
import Select from "@/components/Global/SearchSelect";

import { useFormMutation } from "@/hooks/useFormMutation";
import { zodSchema } from "@/lib/zodSchema";
import { useEffect, useState } from "react";
import { useGetAll } from "@/hooks/useGetAll";
import { DeleteButton } from "../DeleteButton";
import ButtonWithLoading from "../../ButtonWithLoading";
import { useQueryClient } from "@tanstack/react-query";
import { ToggleButton } from "@/components/Global/ToggleButton";

export function MenuRow({ menu, type }) {
  const [edit, setEdit] = useState(true);
  const [status, setStatus] = useState(false);
  const queryClient = useQueryClient();
  const formSchema = zodSchema.pick({
    item: true,
    type: true,
    routeType: true,
    route: true,
    place: true,
    parentId: true,
    isActive: true,
    position: true,
  });

  const form = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      item: "",
      type: "",
      routeType: "",
      route: "",
      place: "",
      parentId: "",
      position: "",
      isActive: "",
    },
  });

  useEffect(() => {
    form.reset(menu);
    setStatus(menu?.isActive);
  }, [menu]);

  useEffect(() => {
    form?.setValue("isActive", status);
  }, [status]);

  const mutationFn = async (values) => {
    const { data } = await axios.put(`/api/menus/edit/${menu._id}`, values);

    return data;
  };

  const { mutate, isPending, isSuccess } = useFormMutation(
    mutationFn,
    form,
    menu._id,
  );

  useEffect(() => {
    if (isSuccess) {
      setEdit(true);
      queryClient.invalidateQueries(["menus"]);
    }
  }, [isSuccess]);

  const onSubmit = (values) => {
    mutate(values);
  };

  const { data: getcategory } = useGetAll("categoryOptions", "/api/options", {
    model: "category",
  });
  const categoryoptions = getcategory?.data?.map((cat) => ({
    label: cat.nameinEnglish,
    value: cat.slug,
  }));
  const { data: getpage } = useGetAll("pageOptions", "/api/options", {
    model: "page",
  });
  const pageoptions = getpage?.data?.map((cat) => ({
    label: cat.title,
    value: cat.url,
  }));
  const { data } = useGetAll("menus", "/api/options", {
    type: "submenu",
    model: "menu",
  });
  const parantoptions = data?.data?.map((cat) => ({
    label: cat.item,
    value: cat._id,
  }));
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="w-300 lg:w-full bg-white transition hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/60">
          <div className="grid grid-cols-[4%_14%_14%_14%_14%_14%_14%_12%] items-center">
            {/* Status */}
            <div className="px-4 py-4">
              <ToggleButton disabled={edit} {...{  setStatus, status }} />
             
            </div>

            {/* Name */}
            <div className="px-4 py-4">
              <CustomFormField
                disabled={edit}
                form={form}
                name="item"
                placeholder="Enter the item"
              />
            </div>

            {/* Route Type */}
            <div className="px-4 py-4">
              <CustomFormField form={form} name="routeType">
                <Select
                  isDisable={edit}
                  options={[
                    { label: "Url", value: "url" },
                    { label: "Category", value: "category" },
                    { label: "Page", value: "page" },
                  ]}
                />
              </CustomFormField>
            </div>

            {/* Route */}
            <div className="px-4 py-4">
              {form.watch("routeType") === "url" ? (
                <CustomFormField
                  disabled={edit}
                  form={form}
                  name="route"
                  placeholder="Enter the route"
                />
              ) : (
                <CustomFormField form={form} name="route">
                  <Select
                    isDisable={edit}
                    options={
                      form.watch("routeType") === "category"
                        ? categoryoptions
                        : pageoptions
                    }
                  />
                </CustomFormField>
              )}
            </div>

            {/* Type */}
            <div className="px-4 py-4">
              <CustomFormField form={form} name="type">
                <Select
                  isDisable={edit}
                  options={[
                    { label: "Main menu", value: "mainmenu" },
                    { label: "Sub menu", value: "submenu" },
                    { label: "Sub menu item", value: "submenuitem" },
                    { label: "Footer Menu", value: "footermenu" },
                  ]}
                />
              </CustomFormField>
            </div>

            {/* Place */}
            <div className="px-4 py-4">
              {type === "submenuitem" ? (
                <CustomFormField form={form} name="parentId">
                  <Select isDisable={edit} options={parantoptions} />
                </CustomFormField>
              ) : (
                <CustomFormField form={form} name="place">
                  <Select
                    isDisable={edit}
                    options={[
                      { label: "Topbar", value: "topbar" },
                      { label: "Submenuitem", value: "submenuitem" },
                      { label: "Footer 1", value: "footer1" },
                      { label: "Footer 2", value: "footer2" },
                    ]}
                  />
                </CustomFormField>
              )}
            </div>

            {/* Position */}
            <div className="px-4 py-4">
              <CustomFormField
                disabled={edit}
                form={form}
                name="position"
                placeholder="Enter the position"
              />
            </div>

            {/* Actions */}
            <div className="px-4 py-4">
              <div className="flex items-center gap-2">
                <Button
                  onClick={() => setEdit(!edit)}
                  type="button"
                  variant="outline"
                  size="icon"
                >
                  {edit ? <Edit color="green" size={16} /> : <X size={16} />}
                </Button>

                {!edit && (
                  <ButtonWithLoading
                    isPending={isPending}
                    className={"w-fit"}
                    title={"Save"}
                    type={"submit"}
                  />
                )}

                <DeleteButton
                  icon={Trash}
                  queryKey="menus"
                  apiEndPoint="/api/menus/delete"
                  ids={[menu._id]}
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
}
