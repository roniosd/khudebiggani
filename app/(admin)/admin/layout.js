"use client";
import AdminProvider from "@/components/Application/Admin/AdminProvider";
import { ThemeProvider } from "next-themes";

function AdminLayout({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AdminProvider>{children}</AdminProvider>
    </ThemeProvider>
  );
}

export default AdminLayout;
