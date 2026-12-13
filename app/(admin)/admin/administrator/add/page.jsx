import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { AdministratorForm } from "@/components/Application/Admin/Administrator/AdministratorForm";
import { CategoryForm } from "@/components/Application/Admin/Category/CategoryForm";
import { Card } from "@/components/ui/card";

import {
  ADMIN_ADMINISTRATOR_SHOW,
  ADMIN_CATEGORY_SHOW,
  ADMIN_DASHBORD,
} from "@/routes/AdminPanelRoute";
export const metadata = {
  title: "Administrator",
  description: "App description",
};

function AddCategory() {
  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Admin List",
      url: ADMIN_ADMINISTRATOR_SHOW,
    },
    {
      label: "Add Admin",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
      <>
        <AdministratorForm title={"Add Admin"} />
      </>
    </div>
  );
}

export default AddCategory;
