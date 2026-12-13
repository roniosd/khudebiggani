import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage, response } from "@/lib/HelperFuncation";
import RoleModel from "@/models/Role.model";

export const DELETE = async (request) => {
  try {
    await ConnectDB();

    const { ids } = await request.json();

    if (!Array.isArray(ids) || ids.length === 0)
      return response(false, 400, "Invalid or empty ids");

    const role = await RoleModel.find({ _id: { $in: ids } }).lean();

    if (!role.length) return response(false, 400, "No role found");

    await RoleModel.deleteMany({ _id: { $in: ids } });

    return response(true, 200, "Role Deleted Successfully");
  } catch (error) {
    return errormessage(error);
  }
};
