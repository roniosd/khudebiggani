"use client";
import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { CategoryForm } from "@/components/Application/Admin/Category/CategoryForm";
import { Card } from "@/components/ui/card";
import { ADMIN_CATEGORY_SHOW, ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";
import { use } from "react";

function MediaEdit({ params }) {
  const { id } = use(params);

  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Catagories",
      url: ADMIN_CATEGORY_SHOW,
    },
    {
      label: "Edit Catagory",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
      <>
        <CategoryForm id={id} title={"Update Category"} />
      </>
    </div>
  );
}

export default MediaEdit;
