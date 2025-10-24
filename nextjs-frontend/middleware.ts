import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {jwtDecode} from "jwt-decode";

interface JWTPayload {
  exp: number;
}

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value || req.headers.get("authorization")?.split(" ")[1];

  // Public routes (accessible without login)
  const publicPaths = ["/login", "/signup", "/"];
  const isPublic = publicPaths.some((path) => req.nextUrl.pathname.startsWith(path));

  if (!token) {
    if (!isPublic) {
      return NextResponse.redirect(new URL("/signup", req.url));
    }
    return NextResponse.next();
  }

  try {
    const decoded = jwtDecode<JWTPayload>(token);
    const isExpired = decoded.exp * 1000 < Date.now();

    if (isExpired) {
      const response = NextResponse.redirect(new URL("/login", req.url));
      response.cookies.delete("token");
      return response;
    }

    // Token valid → proceed
    return NextResponse.next();
  } catch {
    // Invalid token → logout
    const response = NextResponse.redirect(new URL("/login", req.url));
    response.cookies.delete("token");
    return response;
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/settings/:path*"], // Protected routes
};
