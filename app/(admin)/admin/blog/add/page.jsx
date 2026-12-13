import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { BlogForm } from "@/components/Application/Admin/Blog/BlogForm";

import { ADMIN_BLOG_SHOW, ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";
export const metadata = {
  title: "Blog",
};

function Page() {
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
      label: "Add Blog",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />

      <BlogForm title={"Add Blog"} />
    </div>
  );
}

export default Page;
