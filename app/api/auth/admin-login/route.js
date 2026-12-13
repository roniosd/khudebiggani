import { errormessage, response, secretKeyGen } from "@/lib/HelperFuncation";
import z from "zod";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import { ConnectDB } from "@/lib/DatabaseConnection";
import { zodSchema } from "@/lib/zodSchema";
import { NextResponse } from "next/server";
import UserModel from "@/models/User.model";
export const POST = async (request) => {
  try {
    await ConnectDB();
    const payload = await request.json();
    const validateData = zodSchema
      .pick({
        username: true,
      })
      .extend({
        password: z.string().min(8, "Password must be at least 8 characters"),
      });

    const parsed = validateData.safeParse(payload);

    if (!parsed.success) {
      return response(false, 400, "Invalid input!");
    }
    const { username, password } = parsed.data;

    //*Find then admin
    const admin = await UserModel.findOne({
      $or: [{ email: username }, { username }],
    }).select("+password");

    if (!admin) return response(false, 400, "Admin not found!");

    //!Cheack password
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) return response(false, 400, "Wrong credintial");

    const { _id, fullname, isAdmin, img, email } = admin;

    const loginUserdata = {
      _id: _id.toString(),
      email,
      name: fullname,
      isAdmin: isAdmin,
      avatar: img
        ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${img}`
        : "",
    };

    //Make a secret key;
    const secret = secretKeyGen;
    const token = await new SignJWT(loginUserdata)
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("24h")
      .sign(secret);

    const cookieStore = await cookies();

    cookieStore.set({
      name: "book_admin_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
    });

    return NextResponse.json({
      success: true,
      statusCode: 200,
      message: "Login Successfully!",
      data: loginUserdata,
    });
  } catch (error) {
    errormessage(error);
  }
};
