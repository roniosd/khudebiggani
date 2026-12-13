import { orderConfirmationEmail } from "@/email/orderConfirmationEmail";
import { sendMail } from "./SendMail";
import { SendSMS } from "./SendSMS";

export const ConformationMessage = async ({ phone, email = null, order }) => {
  try {
    const message = `Thank you! Your order (${order?.orderId}) has been confirmed. We're preparing it for delivery.`;
    // ✅ Send SMS
    if (phone) {
      await SendSMS({ phone, message });
    }

    // ✅ Send Email
    if (email) {
      await sendMail(
        "Order Confirmation",
        email,
        orderConfirmationEmail({ order }),
      );
    }

    return true;
  } catch (error) {
    console.error("OTP Error:", error.message);
    throw new Error("Failed to send OTP");
  }
};
