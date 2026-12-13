import { ConnectDB } from "@/lib/DatabaseConnection";
import { response } from "@/lib/HelperFuncation";
import BlogModel from "@/models/Blog.model";
import ReactionModel from "@/models/Reaction.model";
import ReaderModel from "@/models/Reader.model";
import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";

export const GET = async (request, { params }) => {
  try {
    await ConnectDB();

    const { id_slug } = await params; // can be _id OR slug

    let blog;

    //! Check Mongo ObjectId or slug
    if (isValidObjectId(id_slug)) {
      blog = await BlogModel.findById(id_slug).lean();
    }
    //! 🔹 ADD: otherwise treat as slug
    else {
      blog = await BlogModel.findOne({ slug: id_slug }).lean();
    }

    if (!blog) {
      return response(false, 404, "Blog not found");
    }
    const user =
      (await ReaderModel.findById(blog.uid)
        .select("readerPhoto gender")
        .lean()) || {};

    const reactions = await ReactionModel.find({ blogid: blog?._id });

    return NextResponse.json({
      success: true,
      blog,
      user,
      reactions,
    });
  } catch (error) {
    return response(false, 500, error?.message || "Server Error");
  }
};
