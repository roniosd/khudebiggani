import { ConnectDB } from "@/lib/DatabaseConnection";
import { response } from "@/lib/HelperFuncation";
import RoleModel from "@/models/Role.model";
import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";

export const GET = async (request, { params }) => {
  try {
    await ConnectDB();

    const { id_slug } = await params; // can be _id OR slug

    let role;

    //! Check Mongo ObjectId or slug
    if (isValidObjectId(id_slug)) {
      role = await RoleModel.findById(id_slug).lean();
    }
    //! 🔹 ADD: otherwise treat as slug
    else {
      role = await RoleModel.findOne({ slug: id_slug }).lean();
    }

    if (!role) {
      return response(false, 404, "Blog not found");
    }

    return NextResponse.json({
      success: true,
      role,
    });
  } catch (error) {
    return response(false, 500, error?.message || "Server Error");
  }
};
