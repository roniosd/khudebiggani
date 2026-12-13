import { NextResponse } from "next/server";
import { ADMIN_DASHBORD, ADMIN_SIGNIN } from "./routes/AdminPanelRoute";
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "https://khudebiggani.org",
  "https://www.khudebiggani.org",
  "http://10.218.88.182:3000",
];
export function proxy(request) {
  const path = request.nextUrl.pathname;
  const origin = request.headers.get("origin");

  // CORS
  if (path.startsWith("/api")) {
    const response =
      request.method === "OPTIONS"
        ? new NextResponse(null, { status: 204 })
        : NextResponse.next();

    if (origin && allowedOrigins.includes(origin)) {
      response.headers.set("Access-Control-Allow-Origin", origin);
      response.headers.set(
        "Access-Control-Allow-Methods",
        "GET,POST,PUT,PATCH,DELETE,OPTIONS",
      );
      response.headers.set(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization",
      );
      response.headers.set("Access-Control-Allow-Credentials", "true");
      response.headers.set("Vary", "Origin");
    }

    return response;
  }

  const adminToken = request.cookies.get("book_admin_token")?.value;

  // Protect admin routes (exclude control-admin)
  if (path.startsWith("/admin") && !adminToken) {
    return NextResponse.redirect(new URL(ADMIN_SIGNIN, request.url));
  }
  // Prevent admin accessing control-admin again
  if (path.startsWith("/control-admin") && adminToken) {
    return NextResponse.redirect(new URL(ADMIN_DASHBORD, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/auth/:path*",
    "/control-admin/:path*",
    "/admin/:path*",
  ],
};
