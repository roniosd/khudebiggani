"use client";
import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
import { AppSidebar } from "./SideBar/AppSidebar";
import TopBar from "./TopBar";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import { useAdministrator } from "@/hooks/useAdministrator";
import AccessDenied from "./AccessDenied";
import { Footer } from "./Footer";
const matchRoute = (pattern, path) => {
  const regex = new RegExp("^" + pattern.replace(/:[^/]+/g, "[^/]+") + "$");
  return regex.test(path);
};
function AdminProvider({ children }) {
  const pathname = usePathname();
  const auth = useSelector((store) => store.authStore.adminauth);
  const { data, isPending } = useAdministrator(auth?._id);
  const permissions = data?.admin?.permissions;

  const hasAccess =
    data?.admin?.role === "69f8f376ebc842a772b6b788"
      ? true
      : permissions?.some((perm) => matchRoute(perm, pathname));

  return (
    <>
      <SidebarProvider>
        <AppSidebar />

        <main className="flex-1 min-w-0 bg-white dark:bg-slate-700">
          <TopBar fors="book_admin_token" />

          <div className="pt-20 px-3 lg:px-5 pb-15">
            {!hasAccess && !isPending ? <AccessDenied /> : children}
          </div>
          <Footer />
        </main>
      </SidebarProvider>
    </>
  );
}

export default AdminProvider;
