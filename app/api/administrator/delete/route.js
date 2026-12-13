import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage, response } from "@/lib/HelperFuncation";
import UserModel from "@/models/User.model";

export const DELETE = async (request) => {
  try {
    await ConnectDB();

    const { ids } = await request.json();

    if (!Array.isArray(ids) || ids.length === 0)
      return response(false, 400, "Invalid or empty ids");

    const authors = await UserModel.find({ _id: { $in: ids } }).lean();

    if (!authors.length) return response(false, 400, "No authors found");

    await UserModel.deleteMany({ _id: { $in: ids } });

    return response(true, 200, "Admin Deleted Successfully");
  } catch (error) {
    return errormessage(error);
  }
};
