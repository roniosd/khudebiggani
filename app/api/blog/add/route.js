import { ConnectDB } from "@/lib/DatabaseConnection";
import { createAdminActivityLog } from "@/lib/createAdminActivityLog";
import { errormessage, response } from "@/lib/HelperFuncation";
import { zodSchema } from "@/lib/zodSchema";
import BlogModel from "@/models/Blog.model"; 

export const POST = async (request) => {
  try {
    // 2. Connect DB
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
    const { slug } = parsed?.data;

    const isHave = await BlogModel.findOne({ slug }).lean();

 

    if (isHave) {
      return response(
        false,
        400,
        "এই টাইটেলটি ইতোমধ্যে অন্য একটি ব্লগ/স্টোরিতে ব্যবহার করা হয়েছে। অনুগ্রহ করে ভিন্ন একটি টাইটেল ব্যবহার করুন।",
      );
    }

    if (!parsed.success) {
      return response(false, 400, parsed?.error?.message || "Invalid input!");
    }

    // 4. Create category in DB
    const blog = await BlogModel.create(parsed.data);

    await createAdminActivityLog({
      modelType: "Blog",
      modelId: blog._id,
      action: "created",
      after: blog.toObject(),
    });

    // 5. Return success response
    return response(
      true,
      200,
      "আপনার গল্প সফলভাবে জমা হয়েছে। আপনার সৃজনশীল অবদানের জন্য ধন্যবাদ!",
    );
  } catch (error) {
    return errormessage(error);
  }
};
