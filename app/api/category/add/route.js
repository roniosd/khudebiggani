import { ConnectDB } from "@/lib/DatabaseConnection";
import { createAdminActivityLog } from "@/lib/createAdminActivityLog";
import { errormessage, response } from "@/lib/HelperFuncation";
import { zodSchema } from "@/lib/zodSchema";
import CategoryModel from "@/models/Category.model";

export const POST = async (request) => {
  try {
    // 1. Authenticate admin

    // 2. Connect DB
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

    // 4. Create category in DB
    const category = await CategoryModel.create(parsed.data);
    
    await createAdminActivityLog({
      modelType: "Category",
      modelId: category._id,
      action: "created",
      after: category.toObject(),
    });

    // 5. Return success response
    return response(true, 200, "Successfully added category!");
  } catch (error) {
    return errormessage(error);
  }
};
