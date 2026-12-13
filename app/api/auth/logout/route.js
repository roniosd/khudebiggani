import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage, response } from "@/lib/HelperFuncation";
import { cookies } from "next/headers";

export const POST = async (request) => {
  try {
    await ConnectDB();
    const { token } = await request.json();
    const cookieStore = await cookies();
    cookieStore.delete(token);
    return response(true, 200, "Logout Successfuly");
  } catch (error) {
    errormessage(error);
  }
};
