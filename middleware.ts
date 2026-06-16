import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export type userRole = "customer" | "seller" | "admin";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const isAuthPage =
    request.nextUrl.pathname === "/login" ||
    request.nextUrl.pathname === "/signup";

  if (!token) {
    if (!isAuthPage) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
  }

  const payload = await verifyToken(token);

  console.log("Payload:", payload);

  if (!payload) {
    const response = NextResponse.redirect(new URL("/login", request.url));

    response.cookies.delete("token");
    return response;
  }

  //Role defining starts here !

  const role = payload.role as userRole | undefined;

  const pathname = request.nextUrl.pathname;

  // Admin routes

  if (pathname.startsWith("/admin") && role != "admin") {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  // Seller Routes

  if (pathname.startsWith("/seller") && role != "seller" && role != "admin") {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  //Customer Routes

  if (pathname.startsWith("/customer") && role !== "customer") {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  //Auth Routes Protection

  if (isAuthPage) {
    switch (role) {
      case "admin":
        return NextResponse.redirect(new URL("/admin/dashboard", request.url));

      case "seller":
        return NextResponse.redirect(new URL("/seller/dashboard", request.url));

      default:
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/login",
    "/signup",
    "/profile/:path*",
    "/seller/:path*",
    "/admin/:path*",
  ],
};
