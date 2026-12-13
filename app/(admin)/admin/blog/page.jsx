import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { BlogTabel } from "@/components/Application/Admin/Blog/BlogTabel";
 
import { ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";

export const metadata = {
  title: "Blog",
  description: "App description",
};
function Page() {
  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Blogs",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
      <BlogTabel />
    </div>
  );
}

export default Page;
