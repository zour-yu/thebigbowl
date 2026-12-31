import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "tbb_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

function getPasscode(): string | undefined {
  return process.env.ADMIN_PASSCODE?.trim() || undefined;
}

function getSigningSecret(): string | undefined {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret) return secret;
  // Derive fallback signing key deterministically from ADMIN_PASSCODE if separate secret is omitted
  const passcode = getPasscode();
  if (!passcode) return undefined;
  return crypto
    .createHash("sha256")
    .update(`the-big-bowl-admin:${passcode}`)
    .digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(aBuf, bBuf);
}

export function isAdminConfigured(): boolean {
  return Boolean(getPasscode());
}

export function verifyPasscode(candidate: string): boolean {
  const expected = getPasscode();
  if (!expected || !candidate) return false;
  return safeEqual(candidate.trim(), expected);
}

export function createSessionToken(): string {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error("ADMIN_PASSCODE is not configured.");
  }
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin.${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSigningSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [role, expiresStr, signature] = parts;
  if (role !== "admin") return false;

  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const payload = `${role}.${expiresStr}`;
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  return safeEqual(signature, expectedSig);
}

export async function isAuthenticatedAdmin(request?: Request): Promise<boolean> {
  // Support direct header check for API testing (e.g. curl/Postman)
  if (request) {
    const headerPasscode = request.headers.get("x-admin-passcode");
    if (headerPasscode && verifyPasscode(headerPasscode)) {
      return true;
    }
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
