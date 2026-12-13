import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage, response } from "@/lib/HelperFuncation";
import UserModel from "@/models/User.model";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";

export const PUT = async (request) => {
  try {
    await ConnectDB();

    const payload = await request.json();

    const { oldpassword, password, id } = payload;

    // Find admin
    const admin = await UserModel.findById(id);
    console.log(payload);

    if (!admin) {
      return response(false, 404, "Admin not found");
    }

    // Verify old password
    const isPasswordValid = await bcrypt.compare(oldpassword, admin.password);

    if (!isPasswordValid) {
      return response(false, 400, "Current password is incorrect");
    }

    // Prevent same password reuse
    const isSamePassword = await bcrypt.compare(password, admin.password);

    if (isSamePassword) {
      return response(
        false,
        400,
        "New password cannot be the same as current password",
      );
    }

    admin.password = password;

    await admin.save();

    const cookieStore = await cookies();
    cookieStore.delete("book_admin_token");

    return response(
      true,
      200,
      "Password updated successfully. Pleace Login Again!",
    );
  } catch (error) {
    return errormessage(error);
  }
};
