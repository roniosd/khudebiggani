import { ConnectDB } from "@/lib/DatabaseConnection";
import { createAdminActivityLog } from "@/lib/createAdminActivityLog";
import { response } from "@/lib/HelperFuncation";
import { zodSchema } from "@/lib/zodSchema";
import CategoryModel from "@/models/Category.model";
import { isValidObjectId } from "mongoose";
import z from "zod";

export const PUT = async (request, { params }) => {
  try {
    await ConnectDB();
    // 3. Get and validate payload
    const payload = await request.json();

    const validateData = zodSchema.pick({
      nameinBangla: true,
      nameinEnglish: true,
      slug: true,
      categoryType: true,
      status: true,
      description: true,
      img: true,
      svgIcon: true,
      isIconCategory: true,
    });

    const parsed = validateData.safeParse(payload);
    if (!parsed.success)
      return response(
        false,
        400,
        parsed?.error?.issues[0]?.message || "Invalid input!",
      );

    const { id } = await params;
    if (!isValidObjectId(id)) return response(false, 400, "id miss");
    const previousCategory = await CategoryModel.findById(id).lean();
    const updatedCategory = await CategoryModel.findByIdAndUpdate(
      id,
      parsed.data,
      {
        new: true,
      },
    );

    if (!updatedCategory) return response(false, 404, "Category Not Found");
    await createAdminActivityLog({ modelType: "Category", modelId: updatedCategory._id, action: "updated", before: previousCategory, after: updatedCategory.toObject() });

    return response(true, 200, "Category updated success", updatedCategory);
  } catch (error) {
    console.error(error);
  }
};
