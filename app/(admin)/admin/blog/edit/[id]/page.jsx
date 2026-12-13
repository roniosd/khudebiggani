"use client";
import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { BlogForm } from "@/components/Application/Admin/Blog/BlogForm";

import { Card } from "@/components/ui/card";
import {
  ADMIN_BLOG_SHOW,
  ADMIN_CATEGORY_SHOW,
  ADMIN_DASHBORD,
} from "@/routes/AdminPanelRoute";
import { use } from "react";

function MediaEdit({ params }) {
  const { id } = use(params);

  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Blogs",
      url: ADMIN_BLOG_SHOW,
    },
    {
      label: "Edit Blog",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
      <>
        <BlogForm id={id} title={"Update Blog"} />
      </>
    </div>
  );
}

export default MediaEdit;
