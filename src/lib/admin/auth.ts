import { cookies } from "next/headers";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

import { DEFAULT_ADMIN_PASSWORD } from "@/lib/admin/constants";

const SESSION_COOKIE = "portfolio_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

/**
 * The admin password.
 *
 * Resolution order:
 *   1. `ADMIN_PASSWORD` environment variable (recommended).
 *   2. The built-in default below.
 *
 * The default is intentionally mid-strength: memorable enough to type on a
 * phone, but not something you would want published. Override it before
 * deploying anything you care about.
 */
export { DEFAULT_ADMIN_PASSWORD };

/** A stable, per-install secret used to sign the session cookie. */
function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    DEFAULT_ADMIN_PASSWORD
  );
}

function hashPassword(password: string, salt: string): string {
  return createHmac("sha256", salt).update(password).digest("hex");
}

/**
 * Compares a candidate password against the configured one.
 *
 * Uses a constant-time comparison so the check does not leak the password
 * length or content through timing.
 */
export function verifyPassword(candidate: string): boolean {
  if (typeof candidate !== "string" || candidate.length === 0) return false;

  const expected = process.env.ADMIN_PASSWORD ?? DEFAULT_ADMIN_PASSWORD;
  const salt = getSessionSecret();

  const candidateHash = Buffer.from(hashPassword(candidate, salt));
  const expectedHash = Buffer.from(hashPassword(expected, salt));

  if (candidateHash.length !== expectedHash.length) return false;

  return timingSafeEqual(candidateHash, expectedHash);
}

/** Creates a signed, random session token. */
function createSessionToken(): string {
  const nonce = randomBytes(16).toString("hex");
  const signature = createHmac("sha256", getSessionSecret())
    .update(nonce)
    .digest("hex");

  return `${nonce}.${signature}`;
}

/** Validates a session token's signature. */
function isValidSessionToken(token: string | undefined): boolean {
  if (!token) return false;

  const [nonce, signature] = token.split(".");

  if (!nonce || !signature) return false;

  const expected = createHmac("sha256", getSessionSecret())
    .update(nonce)
    .digest("hex");

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);

  if (a.length !== b.length) return false;

  return timingSafeEqual(a, b);
}

/** Sets the admin session cookie. */
export async function createAdminSession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

/** Clears the admin session cookie. */
export async function destroyAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

/** Returns true when the current request carries a valid admin session. */
export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  return isValidSessionToken(token);
}
