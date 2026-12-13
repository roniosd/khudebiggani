import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage } from "@/lib/HelperFuncation";
import BlogCategoryModel from "@/models/BlogCategory.model";
import { NextResponse } from "next/server";

export const GET = async (request) => {
  try {
    await ConnectDB();
    const data = await BlogCategoryModel.find().lean();
    return NextResponse.json(data);
  } catch (error) {
    errormessage(error);
  }
};
