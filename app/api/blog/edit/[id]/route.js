import { ConnectDB } from "@/lib/DatabaseConnection";
import { createAdminActivityLog } from "@/lib/createAdminActivityLog";
import { errormessage, response } from "@/lib/HelperFuncation";
import { zodSchema } from "@/lib/zodSchema";
import BlogModel from "@/models/Blog.model";
import { isValidObjectId } from "mongoose";

export const PUT = async (request, { params }) => {
  try {
    await ConnectDB();
    // 3. Get and validate payload
    const payload = await request.json();

    const validateData = zodSchema.pick({
      postCategory: true,
      titleInBangla: true,
      slug: true,
      postimg: true,
      postdes: true,
      uid: true,
    });

    const parsed = validateData.safeParse(payload);

    const { id } = await params;

    if (!isValidObjectId(id)) return response(false, 400, "Id is not Valid");

    const { slug } = parsed?.data;

    const isHave = await BlogModel.findOne({
      slug,
      _id: { $ne: id },
    }).lean();

    if (isHave) {
      return response(
        false,
        400,
        "এই টাইটেলটি ইতোমধ্যে অন্য একটি ব্লগ/স্টোরিতে ব্যবহার করা হয়েছে। অনুগ্রহ করে ভিন্ন একটি টাইটেল ব্যবহার করুন।",
      );
    }

    const previousBlog = await BlogModel.findById(id).lean();

    const updatedBlog = await BlogModel.findByIdAndUpdate(
      { _id: id },
      parsed.data,
      { new: true },
    );

    if (!updatedBlog) return response(false, 404, "Blog Not Found");

    await createAdminActivityLog({
      modelType: "Blog",
      modelId: updatedBlog._id,
      action: "updated",
      before: previousBlog,
      after: updatedBlog.toObject(),
    });

    return response(true, 200, "Blog updated success");
  } catch (error) {
    errormessage(error);
  }
};
