import { checkExistingUser } from "@/lib/checkExistingUser";
import { ConnectDB } from "@/lib/DatabaseConnection";
import { errormessage, response } from "@/lib/HelperFuncation";
import { zodSchema } from "@/lib/zodSchema";
import UserModel from "@/models/User.model";

export const POST = async (request) => {
  try {
    // 2. Connect DB
    await ConnectDB();

    // 3. Get and validate payload
    const payload = await request.json();

    const validateData = zodSchema.pick({
      password: true,
      email: true,
      username: true,
      fullname: true,
      phone: true,
      role: true,
      img: true,
    });

    const parsed = validateData.safeParse(payload);

    if (!parsed.success)
      return response(
        false,
        400,
        parsed?.error?.issues[0]?.message || "Invalid input!",
      );

    // Check There exating username, email
    const { phone, email, username } = parsed.data;

    const error = await checkExistingUser(UserModel, {
      email,
      phone,
      username,
    });
    if (error) return error;

    // 4. Create admin in DB
    await UserModel.create(parsed.data);

    // 5. Return success response
    return response(true, 200, "Successfully added admin!");
  } catch (error) {
    return errormessage(error);
  }
};
