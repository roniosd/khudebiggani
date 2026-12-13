import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { errormessage, secretKeyGen } from "@/lib/HelperFuncation";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
      return NextResponse.json({ success: false });
    }

    await jwtVerify(token, secretKeyGen);

    return NextResponse.json({ success: true });
  } catch (error) {
    return errormessage(error);
  }
}
