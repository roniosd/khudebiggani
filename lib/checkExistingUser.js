import mongoose from "mongoose";
import { response } from "./HelperFuncation";

export const checkExistingUser = async (Model, fields, id = null) => {
  const query = {
    $or: Object.entries(fields).map(([key, value]) => ({
      [key]: value,
    })),
  };

  // Ignore current document while editing
  if (id) {
    query._id = {
      $ne: new mongoose.Types.ObjectId(id),
    };
  }

  const existingUser = await Model.findOne(query);

  if (existingUser) {
    for (const [key, value] of Object.entries(fields)) {
      if (existingUser[key] === value) {
        return response(
          false,
          400,
          `${key.charAt(0).toUpperCase() + key.slice(1)} already exists`,
        );
      }
    }
  }

  return null;
};
