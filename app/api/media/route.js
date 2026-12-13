import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage } from "@/lib/HelperFuncation";
import MediaModel from "@/models/Media.model";
import { NextResponse } from "next/server";

export const GET = async (request) => {
  try {
    await ConnectDB();

    const searchParams = request.nextUrl.searchParams;

    const limit = parseInt(searchParams.get("limit"), 10) || 10;
    const page = parseInt(searchParams.get("page"), 10) || 1;
    const type = searchParams.get("type");
    const fileFor = searchParams.get("fileFor");
    const entity = searchParams.get("entity");

    const skip = (page - 1) * limit;

    let filter = {};
    if (fileFor === "upload") {
      filter.fileFor = null;
      filter.entityId = null;
    } else {
      if (fileFor && fileFor !== "null") filter.fileFor = fileFor;
      if (type && type !== "null") filter.fileType = type;
      if (entity && entity !== "null") filter.entityId = entity;
    }

    const data =  await MediaModel.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await MediaModel.countDocuments(filter);

    return NextResponse.json({
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    errormessage(error);
  }
};
