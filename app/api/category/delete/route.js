import { ConnectDB } from "@/lib/DatabaseConnection";
import { createAdminActivityLog } from "@/lib/createAdminActivityLog";
import { errormessage, response } from "@/lib/HelperFuncation";
import CategoryModel from "@/models/Category.model";

export const DELETE = async (request) => {
  try {
    await ConnectDB();

    const { ids } = await request.json();

    if (!Array.isArray(ids) || ids.length === 0)
      return response(false, 400, "Invalid or empty ids");

    const categories = await CategoryModel.find({ _id: { $in: ids } }).lean();

    if (!categories.length) return response(false, 400, "No categories found");

    await CategoryModel.deleteMany({ _id: { $in: ids } });
    
    await Promise.all(
      categories.map((category) =>
        createAdminActivityLog({
          modelType: "Category",
          modelId: category._id,
          action: "deleted",
          before: category,
        }),
      ),
    );

    return response(true, 200, "Categories Deleted Successfully");
  } catch (error) {
    return errormessage(error);
  }
};
