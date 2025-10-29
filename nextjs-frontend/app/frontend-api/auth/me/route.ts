// /app/frontend-api/auth/me/route.ts
import { NextResponse, NextRequest } from "next/server";
import { jwtVerify } from "jose";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

//   console.log("🪙 Token in /api/auth/me:", token);

  if (!token) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.JWT_SECRET!)
    );

    const isExpired = payload.exp! * 1000 < Date.now();
    if (isExpired) {
      return NextResponse.json({ error: "expired" }, { status: 401 });
    }

    return NextResponse.json({ user: payload }, { status: 200 });
  } catch (err) {
    console.error("❌ JWT verification failed:", err);
    return NextResponse.json({ error: "invalid token" }, { status: 401 });
  }
}
