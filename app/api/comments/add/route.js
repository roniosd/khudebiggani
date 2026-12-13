import mongoose from "mongoose";
import z from "zod";

import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage, response } from "@/lib/HelperFuncation";
import CommentModel from "@/models/Comment.model";

export const POST = async (request) => {
  try {
    // Connect Database
    await ConnectDB();

    // Get Request Body
    const payload = await request.json();

    // Validation
    const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ObjectId");

    const schema = z.object({
      entity_id: objectId,
      entity_type: z.enum(["blog", "review"]),
      comments: z.string().trim().min(1, "Comment is required"),
      reader_id: objectId,
      comment_id: z.string().optional(), 
    });

    const parsed = schema.safeParse(payload);

    if (!parsed.success) {
      return response(
        false,
        400,
        parsed.error.issues[0]?.message || "Invalid input!",
      );
    }

    const { comment_id, ...data } = parsed.data;

    // Create or Update
    const comment = await CommentModel.findOneAndUpdate(
      comment_id
        ? { _id: comment_id, reader_id: data.reader_id } // Update own comment
        : { _id: new mongoose.Types.ObjectId() }, // Create new comment
      {
        ...data,
        status: "published",
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );

    return response(
      true,
      200,
      comment_id
        ? "আপনার মন্তব্য সফলভাবে আপডেট করা হয়েছে।"
        : "ধন্যবাদ! আপনার মন্তব্য সফলভাবে যুক্ত হয়েছে।",
      comment,
    );
  } catch (error) {
    return errormessage(error);
  }
};
