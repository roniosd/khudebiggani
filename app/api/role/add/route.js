import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage, response } from "@/lib/HelperFuncation";
import { zodSchema } from "@/lib/zodSchema";
import RoleModel from "@/models/Role.model";

export const POST = async (request) => {
  try {
    // 2. Connect DB
    await ConnectDB();

    // 3. Get and validate payload
    const payload = await request.json();

    const validateData = zodSchema.pick({
      name: true,
      actions: true,
      status: true,
    });

    const parsed = validateData.safeParse(payload);

    if (!parsed.success)
      return response(
        false,
        400,
        parsed?.error?.issues[0]?.message || "Invalid input!",
      );

    // 4. Create author in DB
    await RoleModel.create(parsed.data);

    // 5. Return success response
    return response(true, 200, "Successfully added Role!");
  } catch (error) {
    return errormessage(error);
  }
};
