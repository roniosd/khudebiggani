import { ConnectDB } from "@/lib/DatabaseConnection";
import { response } from "@/lib/HelperFuncation";
import CategoryModel from "@/models/Category.model";
import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";

export const GET = async (request, { params }) => {
  try {
    await ConnectDB();

    const { id_slug } = await params; // can be _id OR slug

    let category;

    // 🔹 ADD: check Mongo ObjectId first
    if (isValidObjectId(id_slug)) {
      category = await CategoryModel.findById(id_slug).lean();
    }
    // 🔹 ADD: otherwise treat as slug
    else {
      category = await CategoryModel.findOne({ slug: id_slug }).lean();
    }

    if (!category) {
      return response(false, 404, "Category not found");
    }

    return NextResponse.json({
      success: true,
      category,
    });
  } catch (error) {
    console.error(error);
    return response(false, 500, error?.message || "Server Error");
  }
};
