import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { RoleForm } from "@/components/Application/Admin/Role/RoleForm";
import { RoleTable } from "@/components/Application/Admin/Role/RoleTable";
import { Card } from "@/components/ui/card";
import { ADMIN_DASHBORD, ADMIN_ROLE_SHOW } from "@/routes/AdminPanelRoute";

export const metadata = {
  title: "Roleistrator",
  description: "App description",
};

function AddCategory() {
  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },

    {
      label: "Add Role",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
      <>
        <RoleForm title={"Add Role"} />
        <RoleTable />
      </>
    </div>
  );
}

export default AddCategory;
