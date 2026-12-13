import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { CategoryForm } from "@/components/Application/Admin/Category/CategoryForm";

import { ADMIN_CATEGORY_SHOW, ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";
export const metadata = {
  title: "Catagory",
  description: "App description",
};

function AddCategory() {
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
      label: "Add Catagory",
    },
  ];

  return (
    <>
      <AdminBreadcrumb element={mediabreadcrumb} />

      <CategoryForm title={"Add Category"} />
    </>
  );
}

export default AddCategory;
