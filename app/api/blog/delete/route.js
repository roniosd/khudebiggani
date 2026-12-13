import { ConnectDB } from "@/lib/DatabaseConnection";
import { createAdminActivityLog } from "@/lib/createAdminActivityLog";
import { errormessage, response } from "@/lib/HelperFuncation";
import BlogModel from "@/models/Blog.model";

export const DELETE = async (request) => {
  try {
    await ConnectDB();

    const { ids, com_id } = await request.json();

    if (!Array.isArray(ids) || ids.length === 0)
      return response(false, 400, "Invalid or empty ids");

    const authors = await BlogModel.find({ _id: { $in: ids } }).lean();

    if (!authors.length) return response(false, 400, "No authors found");

    await BlogModel.deleteMany({ _id: { $in: ids } });

    await Promise.all(
      authors.map((item) =>
        createAdminActivityLog({
          modelType: "Blog",
          modelId: item._id,
          action: "deleted",
          before: item,
        }),
      ),
    );

    return response(true, 200, "Blog(s) Deleted Successfully");
  } catch (error) {
    return errormessage(error);
  }
};
