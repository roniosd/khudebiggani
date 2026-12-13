import { ConnectDB } from "@/lib/DatabaseConnection";
import { response, errormessage } from "@/lib/HelperFuncation";
import { zodSchema } from "@/lib/zodSchema";
import SiteSettingModel from "@/models/SiteSetting.model";

export const PUT = async (request) => {
  try {
    await ConnectDB();

    // Get payload
    const payload = await request.json();

    // Update single settings document
    const updatedSetting = await SiteSettingModel.findOneAndUpdate(
      {},
      payload,
      {
        new: true,
        upsert: true,
      },
    );

    return response(true, 200, "Settings updated successfully", updatedSetting);
  } catch (error) {
    return errormessage(error);
  }
};
