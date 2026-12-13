import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
    },
    email: {
      type: String,
    },
    otp: {
      required: true,
      type: String,
    },
    expiresAt: {
      required: true,
      type: Date,
      default: () => new Date(Date.now() + 10 * 60 * 1000),
    },
  },
  { timestamps: true },
);

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const OtpModel =
  mongoose.models.OTP || mongoose.model("OTP", otpSchema, "otps");
export default OtpModel;
