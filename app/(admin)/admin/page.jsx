import { ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";
import { redirect } from "next/navigation";

export const Admin = () => {
  return redirect(ADMIN_DASHBORD);
};

export default Admin;
