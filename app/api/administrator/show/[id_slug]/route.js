import { ConnectDB } from "@/lib/DatabaseConnection";
import { response } from "@/lib/HelperFuncation";
import UserModel from "@/models/User.model";
import RoleModel from "@/models/Role.model";
import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";

export const GET = async (request, { params }) => {
  try {
    await ConnectDB();

    const { id_slug } = await params;

    let admin;

    if (isValidObjectId(id_slug)) {
      admin = await UserModel.findById(id_slug).lean();
    } else {
      admin = await UserModel.findOne({ slug: id_slug }).lean();
    }

    if (!admin) {
      return response(false, 404, "Admin not found");
    }

    // fetch role permissions
    const roleData = await RoleModel.findById(admin.role)
      .select("actions")
      .lean();

    const permissions = roleData?.actions || [];

    return NextResponse.json({
      success: true,
      admin: {
        ...admin,
        permissions,
      },
    });
  } catch (error) {
    console.error(error);
    return response(false, 500, error?.message || "Server Error");
  }
};
