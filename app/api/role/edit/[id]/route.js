import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage, response } from "@/lib/HelperFuncation";
import { zodSchema } from "@/lib/zodSchema";
import RoleModel from "@/models/Role.model";
import { isValidObjectId } from "mongoose";

export const PUT = async (request, { params }) => {
  try {
    await ConnectDB();
    const payload = await request.json();

    const validateData = zodSchema.pick({
      name: true,
      actions: true,
      status: true,
    });

    const parsed = validateData.safeParse(payload);
    if (!parsed.success)
      return response(
        false,
        400,
        parsed?.error?.issues[0]?.message || "Invalid input!",
      );

    const { id } = await params;

    if (!isValidObjectId(id))
      return response(false, 400, parsed.error.errors[0].message);

    const updatedrole = await RoleModel.findByIdAndUpdate(
      { _id: id },
      parsed.data,
    );

    if (!updatedrole) return response(false, 404, "Role Not Found");

    return response(true, 200, "Role updated success");
  } catch (error) {
    errormessage(error);
  }
};
