import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage } from "@/lib/HelperFuncation";
import ActioinModel from "@/models/Actioin.model";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await ConnectDB();

    const data = await ActioinModel.find().sort({ createdAt: -1 }).lean();

    return NextResponse.json(data);
  } catch (error) {
    errormessage(error);
  }
};
