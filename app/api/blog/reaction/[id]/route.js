import { ConnectDB } from "@/lib/DatabaseConnection";
import { response, errormessage } from "@/lib/HelperFuncation";
import BlogModel from "@/models/Blog.model";
import ReactionModel from "@/models/Reaction.model";
import { isValidObjectId } from "mongoose";

export const PUT = async (request, { params }) => {
  try {
    await ConnectDB();

    const { id } = await params;

    if (!isValidObjectId(id)) {
      return response(false, 400, "Invalid Blog Id");
    }

    const body = await request.json();

    const { readerid, reaction_type, comment, uName, uPhoto } = body;

    const blog = await BlogModel.findById(id);

    if (!blog) {
      return response(false, 404, "Blog not found");
    }

    // ----------------------
    // COMMENT
    // ----------------------
    if (comment) {
      blog.comments.push({
        uid: readerid,
        uName,
        comment,
        uPhoto,
        isAuthor: false,
      });

      await blog.save();
      return response(
        true,
        200,
        "ধন্যবাদ! আপনার মন্তব্য সফলভাবে যুক্ত হয়েছে।",
        blog,
      );
    }

    // ----------------------
    // REACTION
    // ----------------------

    const existingReaction = await ReactionModel.findOne({
      blogid: id,
      readerid,
    });

    // First Reaction
    if (!existingReaction) {
      await ReactionModel.create({
        blogid: id,
        readerid,
        reaction_type,
      });

      await BlogModel.findByIdAndUpdate(id, {
        $inc: {
          [`reactions.${reaction_type}`]: 1,
        },
      });

      return response(true, 200, "Reaction added");
    }

    // Same Reaction (Toggle Off)
    if (existingReaction.reaction_type === reaction_type) {
      await BlogModel.findByIdAndUpdate(id, {
        $inc: {
          [`reactions.${reaction_type}`]: -1,
        },
      });

      await existingReaction.deleteOne();

      return response(true, 200, "Your reaction has been removed.");
    }

    // Change Reaction

    const previousReaction = existingReaction.reaction_type;

    await BlogModel.findByIdAndUpdate(id, {
      $inc: {
        [`reactions.${previousReaction}`]: -1,
        [`reactions.${reaction_type}`]: 1,
      },
    });

    existingReaction.reaction_type = reaction_type;
    await existingReaction.save();

    return response(true, 200, "Your reaction has been updated.");
  } catch (error) {
    return errormessage(error);
  }
};
