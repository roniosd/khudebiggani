import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage } from "@/lib/HelperFuncation";
import ReactionModel from "@/models/Reaction.model";
import { NextResponse } from "next/server";

export const GET = async (request) => {
  try {
    await ConnectDB();

    const searchParams = request.nextUrl.searchParams;

    const limit = parseInt(searchParams.get("limit"), 10) || 10;
    const page = parseInt(searchParams.get("page"), 10) || 1;

    const skip = (page - 1) * limit;

    const data = await ReactionModel.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await ReactionModel.countDocuments();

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
