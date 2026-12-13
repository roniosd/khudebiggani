import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage, response } from "@/lib/HelperFuncation";
import BlogModel from "@/models/Blog.model";
import { isValidObjectId } from "mongoose";

export const POST = async (request) => {
  try {
    await ConnectDB();

    const { blogId, commentId, comment } = await request.json();

    if (!isValidObjectId(blogId)) {
      return response(false, 400, "Invalid Blog Id");
    }

    if (!isValidObjectId(commentId)) {
      return response(false, 400, "Invalid Comment Id");
    }

    let updateQuery = {};
    let message = "";

    // Edit Comment
    if (comment?.trim()) {
      updateQuery = {
        $set: {
          "comments.$.comment": comment.trim(),
        },
      };

      message = "Comment updated successfully";

      await BlogModel.updateOne(
        {
          _id: blogId,
          "comments._id": commentId,
        },
        updateQuery,
      );
    }

    // Delete Comment
    else {
      updateQuery = {
        $pull: {
          comments: {
            _id: commentId,
          },
        },
      };

      message = "Comment deleted successfully";

      await BlogModel.updateOne({ _id: blogId }, updateQuery);
    }

    return response(true, 200, message);
  } catch (error) {
    return errormessage(error);
  }
};
