import mongoose from "mongoose";

const SystemTokenSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true, // ensures only one document per key
  },
  value: {
    type: String,
    required: true,
  },
  expireAt: {
    type: Date,
    required: true,
  },
});

// 🔥 Auto delete when expireAt passes
SystemTokenSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

const SystemTokenModel =
  mongoose.models.SystemToken ||
  mongoose.model("SystemToken", SystemTokenSchema, "systemToken");
export default SystemTokenModel;
