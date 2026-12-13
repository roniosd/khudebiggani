import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { AdministratorTable } from "@/components/Application/Admin/Administrator/AdministratorTable";
import { ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";

export const metadata = {
  title: "Administrator",
  description: "App description",
};
function Page() {
  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Administrator List",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
      <AdministratorTable />
    </div>
  );
}

export default Page;
