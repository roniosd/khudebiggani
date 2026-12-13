"use client";
import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { AdministratorForm } from "@/components/Application/Admin/Administrator/AdministratorForm";

import { Card } from "@/components/ui/card";
import {
  ADMIN_ADMINISTRATOR_SHOW,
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
      label: "Administrators",
      url: ADMIN_ADMINISTRATOR_SHOW,
    },
    {
      label: "Edit Administrator",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
      <>
        <AdministratorForm id={id} title={"Update Administrator"} />
      </>
    </div>
  );
}

export default MediaEdit;
