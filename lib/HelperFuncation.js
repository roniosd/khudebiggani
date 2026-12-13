import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const response = (success, statusCode, message, data = {}) => {
  return NextResponse.json({ success, statusCode, message, data });
};

export const errormessage = (error) => {
  // Handle duplicate key error (MongoDB)
  if (error.code === 11000) {
    const keys = Object.keys(error.keyPattern).join(", ");
    error.message = `Duplicate field(s): ${keys}. These must be unique.`;
  }

  let message = error.message || "Server Error!";

  if (process.env.NODE_ENV === "development") {
    console.error(error);
  }
  // Use 500 as default if no error code
  const statusCode =
    error.code && typeof error.code === "number" ? error.code : 500;

  return response(false, statusCode, message);
};

export const secretKeyGen = new TextEncoder().encode(process.env.SECRET_KEY);
