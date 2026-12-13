import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage } from "@/lib/HelperFuncation";
import SiteSettingModel from "@/models/SiteSetting.model";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await ConnectDB();

    const data = await SiteSettingModel.findOne().lean();

    return NextResponse.json(data);
  } catch (error) {
    errormessage(error);
  }
};
