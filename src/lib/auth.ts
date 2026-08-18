import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { isDbConfigured } from "@/lib/db";

const SESSION_COOKIE = "admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days
const KEY_LENGTH = 64;

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not set. Add it to .env.local — see .env.example.");
  }
  return secret;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, expectedHex] = stored.split(":");
  if (!salt || !expectedHex) return false;
  const derived = scryptSync(password, salt, KEY_LENGTH);
  const expected = Buffer.from(expectedHex, "hex");
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

function signToken(payload: string): string {
  return createHmac("sha256", getSessionSecret()).update(payload).digest("hex");
}

function createSessionToken(adminId: number): string {
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const payload = `${adminId}.${expiresAt}`;
  return `${payload}.${signToken(payload)}`;
}

function verifySessionToken(token: string | undefined): number | null {
  if (!token) return null;
  const [adminId, expiresAt, signature] = token.split(".");
  if (!adminId || !expiresAt || !signature) return null;
  const payload = `${adminId}.${expiresAt}`;
  const expected = signToken(payload);
  const provided = Buffer.from(signature, "hex");
  const actual = Buffer.from(expected, "hex");
  if (provided.length !== actual.length || !timingSafeEqual(provided, actual)) return null;
  if (Number(expiresAt) < Date.now()) return null;
  return Number(adminId);
}

export async function createAdminSession(adminId: number): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSessionToken(adminId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_MAX_AGE_SECONDS,
    path: "/",
  });
}

export async function destroyAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

/** Returns the current admin id, or null when not signed in. */
export async function getAdminId(): Promise<number | null> {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}

/** Guards admin pages: redirects to /admin/login when not signed in. */
export async function requireAdmin(): Promise<number> {
  // Demo mode: without a database there are no credentials to check,
  // so let anyone browse the panel until DATABASE_URL is configured.
  if (!isDbConfigured()) {
    return 1;
  }
  const adminId = await getAdminId();
  if (adminId === null) {
    redirect("/admin/login");
  }
  return adminId;
}
