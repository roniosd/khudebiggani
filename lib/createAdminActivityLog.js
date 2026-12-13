import mongoose from "mongoose";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

import AdminActivityLogModel from "@/models/AdminActivityLog.model";
import { secretKeyGen } from "@/lib/HelperFuncation";

const getChanges = (before = {}, after = {}) => {
  const fields = new Set([
    ...Object.keys(before || {}),
    ...Object.keys(after || {}),
  ]);

  return Object.fromEntries(
    [...fields]
      .filter((field) => !["_id", "createdAt", "updatedAt"].includes(field))
      .filter(
        (field) =>
          JSON.stringify(before?.[field]) !== JSON.stringify(after?.[field]),
      )
      .map((field) => [
        field,
        {
          before: before?.[field] ?? null,
          after: after?.[field] ?? null,
        },
      ]),
  );
};

export const createAdminActivityLog = async ({
  modelType,
  modelId,
  action,
  before = {},
  after = {},
}) => {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("book_admin_token")?.value;

    if (!token) return;

    const { payload } = await jwtVerify(token, secretKeyGen);
    const rawAdminId = payload?._id;
    const adminId =
      typeof rawAdminId === "string"
        ? rawAdminId
        : rawAdminId?.buffer
          ? Buffer.from(Object.values(rawAdminId.buffer)).toString("hex")
          : null;

    if (!mongoose.isValidObjectId(adminId)) return;

    return await AdminActivityLogModel.create({
      adminId: new mongoose.Types.ObjectId(adminId),
      modelType,
      modelId,
      action,
      changes: getChanges(before, after),
    });
  } catch (error) {
    console.error("Activity Log Error:", error);
  }
};
