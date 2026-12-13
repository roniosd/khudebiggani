"use client";
import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { RoleForm } from "@/components/Application/Admin/Role/RoleForm";
import { ADMIN_DASHBORD, ADMIN_ROLE_ADD } from "@/routes/AdminPanelRoute";
import { use } from "react";

function RoleEdit({ params }) {
  const { id } = use(params);

  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: ADMIN_DASHBORD,
    },
    {
      label: "Role",
      url: ADMIN_ROLE_ADD,
    },
    {
      label: "Edit Role",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
      <>
        <RoleForm id={id} title={"Update Role"} />
      </>
    </div>
  );
}

export default RoleEdit;
