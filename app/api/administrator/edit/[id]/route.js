import { checkExistingUser } from "@/lib/checkExistingUser";
import { ConnectDB } from "@/lib/DatabaseConnection";
import { response } from "@/lib/HelperFuncation";
import { zodSchema } from "@/lib/zodSchema";
import UserModel from "@/models/User.model";
import { isValidObjectId } from "mongoose";

export const PUT = async (request, { params }) => {
  try {
    await ConnectDB();
    // 3. Get and validate payload
    const payload = await request.json();
    const { id } = await params;

    const validateData = zodSchema.pick({
      email: true,
      username: true,
      fullname: true,
      phone: true,
      role: true,
      img: true,
    });

    const parsed = validateData.safeParse(payload);
    if (!parsed.success)
      return response(
        false,
        400,
        parsed?.error?.issues[0]?.message || "Invalid input!",
      );

    // Check There exating username, email
    const { phone, email, username } = parsed.data;

    const error = await checkExistingUser(
      UserModel,
      {
        email,
        phone,
        username,
      },
      id,
    );
    if (error) return error;

    if (!isValidObjectId(id)) return response(false, 400, "id miss");

    const updatedAdmin = await UserModel.findByIdAndUpdate(id, parsed.data, {
      new: true,
    });

    if (!updatedAdmin) return response(false, 404, "Admin Not Found");

    return response(true, 200, "Admin updated success", updatedAdmin);
  } catch (error) {
    console.error(error);
  }
};
