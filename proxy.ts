import { betterFetch } from "@better-fetch/fetch";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { Session } from "@/lib/types/session";

export default async function proxy(request: NextRequest) {
  const { data: session } = await betterFetch<Session>(
    "/api/auth/get-session",
    {
      baseURL: request.nextUrl.origin,
      headers: {
        cookie: request.headers.get("cookie") || "",
      },
    },
  );

  const pathname = request.nextUrl.pathname;
  const isAuthRoute = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ].includes(pathname);
  const isProtectedRoute = pathname.startsWith("/dashboard");

  if (!session) {
    if (isProtectedRoute) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  } else {
    if (!session.user.emailVerified) {
      if (pathname !== "/verify-email" && !pathname.startsWith("/api/auth")) {
        return NextResponse.redirect(new URL("/verify-email", request.url));
      }
    } else {
      if (pathname === "/verify-email") {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
      if (isAuthRoute) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/verify-email",
  ],
};
