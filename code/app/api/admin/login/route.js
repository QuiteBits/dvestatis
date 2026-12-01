import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminCookieOptions,
  createAdminToken,
  isValidAdminPassword,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  const token = typeof body?.token === "string" ? body.token : "";

  if (!isValidAdminPassword(token)) {
    return NextResponse.json(
      { success: false, error: "Incorrect passkey." },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(
    ADMIN_COOKIE,
    createAdminToken(),
    adminCookieOptions(request)
  );

  return response;
}
