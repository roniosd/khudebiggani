import mongoose from "mongoose";

const AdminActivityLogSchema = new mongoose.Schema(
  {
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    modelId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    modelType: {
      type: String,
      required: true,
    },
    action: {
      type: String,
      enum: ["created", "updated", "deleted"],
      required: true,
    },
    changes: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true },
);

const AdminActivityLogModel =
  mongoose.models.AdminActivityLog ||
  mongoose.model(
    "AdminActivityLog",
    AdminActivityLogSchema,
    "adminactivitylogs",
  );

export default AdminActivityLogModel;
