import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { CategoryTable } from "@/components/Application/Admin/Category/CategoryTabel";
import { ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";

export const metadata = {
  title: "Catagory",
  description: "App description",
};
function Page() {
  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Catagories",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
      <CategoryTable />
    </div>
  );
}

export default Page;
