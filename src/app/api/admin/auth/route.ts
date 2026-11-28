import { NextResponse } from "next/server";

import {
  createAdminSession,
  destroyAdminSession,
  isAdminAuthenticated,
  verifyPassword,
} from "@/lib/admin/auth";

/** Reports whether the current request holds a valid admin session. */
export async function GET() {
  const authenticated = await isAdminAuthenticated();

  return NextResponse.json({ authenticated });
}

/** Verifies the password and starts an admin session. */
export async function POST(request: Request) {
  let body: { password?: unknown };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const password = typeof body.password === "string" ? body.password : "";

  if (!verifyPassword(password)) {
    return NextResponse.json(
      { success: false, error: "Incorrect password." },
      { status: 401 },
    );
  }

  await createAdminSession();

  return NextResponse.json({ success: true });
}

/** Ends the admin session. */
export async function DELETE() {
  await destroyAdminSession();

  return NextResponse.json({ success: true });
}
