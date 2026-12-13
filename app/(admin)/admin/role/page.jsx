import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { RoleTable } from "@/components/Application/Admin/Role/RoleTable";
import { ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";

export const metadata = {
  title: "Role",
  description: "App description",
};
function Page() {
  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Role List",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
    </div>
  );
}

export default Page;
