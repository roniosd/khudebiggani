// lib/sendOtp.js

import OtpModel from "@/models/Otp.model";
import { sendMail } from "./SendMail";
import { SendSMS } from "./SendSMS";

export const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const sendOtp = async ({ phone, email = null }) => {
  try {
    const otp = generateOtp();

    // ✅ Delete old OTPs first
    await OtpModel.deleteMany({
      $or: [{ phone }, { email }],
    });

    // ✅ Save OTP
    await OtpModel.create({
      phone,
      email,
      otp,
    });
    const message = `Your mobile verification code for Bookmark ECOM is  ${otp}. Validity for this code is 120 seconds.`;

    // ✅ Send SMS
    if (phone) await SendSMS({ phone, message });

    // ✅ Send Email
    if (email) {
      await sendMail("OTP Verification", email, message);
    }

    return otp;
  } catch (error) { 
    throw new Error("We couldn't send the OTP. Please try again.");
  }
};
