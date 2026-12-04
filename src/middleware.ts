import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";
import { getAuthSecret } from "@/lib/auth/secret";

const { auth } = NextAuth({
  ...authConfig,
  secret: getAuthSecret() || "missing-auth-secret",
});

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isStudentArea = pathname.startsWith("/student") || pathname.startsWith("/consultant");
  const isAdminArea = pathname.startsWith("/admin");

  if (!isStudentArea && !isAdminArea) {
    return NextResponse.next();
  }

  const role = req.auth?.user?.role;
  if (!req.auth?.user || !role) {
    const loginUrl = req.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.search = `callbackUrl=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(loginUrl);
  }

  if (isAdminArea && role !== "ADMIN") {
    return NextResponse.redirect(new URL("/student/dashboard", req.nextUrl));
  }

  if (isStudentArea && role !== "STUDENT") {
    return NextResponse.redirect(new URL("/admin/dashboard", req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/student/:path*", "/admin/:path*", "/consultant", "/consultant/:path*"],
};
