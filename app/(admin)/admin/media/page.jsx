import AdminBreadcrumb from "@/components/Application/Admin/AdminBreadcrumb";
import { AllMedias } from "@/components/Application/Admin/Media/AllMedia";
import { Card } from "@/components/ui/card";
export const metadata = {
  title: "Media",
  description: "App description",
};
function Page() {
  const mediabreadcrumb = [
    {
      label: "Dashboard",
      url: "/admin/dashboard",
    },
    {
      label: "Media",
    },
  ];

  return (
    <div>
      <AdminBreadcrumb element={mediabreadcrumb} />
        <AllMedias />
    </div>
  );
}

export default Page;
