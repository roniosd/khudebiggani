import { errormessage, response } from "@/lib/HelperFuncation";
import { ConnectDB } from "@/lib/DatabaseConnection";
import { zodSchema } from "@/lib/zodSchema";
import ReaderModel from "@/models/Reader.model";
import { sendMail } from "@/lib/SendMail";
import { SendSMS } from "@/lib/SendSMS";
import crypto from "crypto";
import bcrypt from "bcrypt";
import UserModel from "@/models/User.model";
import PublisherModel from "@/models/Publisher.model";

export const POST = async (request) => {
  try {
    await ConnectDB();

    const payload = await request.json();

    // Validate payload
    const validateData = zodSchema.pick({
      email_or_phone: true,
      isAdmin: true,
      isPublisher: true,
    });
    const parsed = validateData.safeParse(payload);
    if (!parsed.success) {
      return response(false, 400, "Invalid input!");
    }

    const {
      email_or_phone,
      isAdmin = false,
      isPublisher = false,
    } = parsed.data;

    // Strong password generation (keeps same intent, improves security)
    const newPassword = crypto.randomBytes(6).toString("base64").slice(0, 10);

    // Find and update user
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    var user = {};
    if (isAdmin) {
      user = await UserModel.findOneAndUpdate(
        {
          $or: [
            { email: email_or_phone },
            { phone: email_or_phone },
            { username: email_or_phone },
          ],
        },
        { $set: { password: hashedPassword } },
        { new: true },
      ).lean();
    } else if (isPublisher)
      user = await PublisherModel.findOneAndUpdate(
        {
          $or: [{ email: email_or_phone }, { phone: email_or_phone }],
        },
        { $set: { password: hashedPassword } },
        { new: true },
      ).lean();
    else
      user = await ReaderModel.findOneAndUpdate(
        {
          $or: [{ email: email_or_phone }, { phone: email_or_phone }],
        },
        { $set: { password: hashedPassword } },
        { new: true },
      ).lean();

    if (!user) {
      return response(false, 400, "User not found!");
    }

    const message = `Hi ${user?.fullname || user?.en_publication}, \nYour password has been reset.\nNew Password: "${newPassword}" \nPlease log in and change your password immediately. \nLogin:https://bookmark.com.bd/${isPublisher ? "publisher" : !isAdmin ? "auth/signin" : "admin"}\n   - Bookmark Team`;

    // Send notifications (non-blocking optimization optional)
    if (user.phone || user.tnt) {
      await SendSMS({ phone: user.phone || user.tnt, message });
    }

    if (user.email) {
      await sendMail("Reset Your Password", user.email, message);
    }

    return response(
      true,
      200,
      "We've sent a new password to your email or phone. Please log in and change it immediately for security.",
    );
  } catch (error) {
    errormessage(error);
  }
};
