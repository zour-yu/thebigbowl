import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getSessionCookieOptions,
  isAdminConfigured,
  isAuthenticatedAdmin,
  verifyPasscode,
} from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json({
      configured: false,
      authenticated: false,
    });
  }
  const authenticated = await isAuthenticatedAdmin(request);
  return NextResponse.json({
    configured: true,
    authenticated,
  });
}

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "ADMIN_PASSCODE is not configured on the server. Add it to .env.local or your hosting settings.",
      },
      { status: 503 }
    );
  }

  let body: { passcode?: unknown };
  try {
    body = (await request.json()) as { passcode?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const passcode = typeof body.passcode === "string" ? body.passcode : "";
  if (!verifyPasscode(passcode)) {
    return NextResponse.json(
      { error: "Incorrect passcode. Please try again." },
      { status: 401 }
    );
  }

  const token = createSessionToken();
  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, getSessionCookieOptions());
  return response;
}
