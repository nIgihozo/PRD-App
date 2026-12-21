import "server-only";
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { Locale } from "../i18n/config";

/**
 * Sign-in session (PRD: phone number + code, session lasts 30 days).
 *
 * The cookie holds only a random token. It is HttpOnly, so scripts in the
 * page cannot read it. The token maps to the phone number in memory for now;
 * in Slice 2 it maps to a row in PostgreSQL.
 */
const COOKIE_NAME = "amasezerano_session";
const SESSION_DAYS = 30;

export type SessionUser = {
  phone: string;
  /** Demo name until real profiles exist. */
  name: string;
};

const globalSessions = globalThis as unknown as {
  __sessions?: Map<string, SessionUser & { expiresAt: number }>;
};
const sessions = (globalSessions.__sessions ??= new Map());

export async function createSession(phone: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const maxAge = SESSION_DAYS * 24 * 60 * 60;
  sessions.set(token, {
    phone,
    name: "Aline",
    expiresAt: Date.now() + maxAge * 1000,
  });

  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  });
}

export async function getSessionUser(): Promise<SessionUser | null> {
  // The expiry check reads the clock, so wait for a real request first.
  // (Next.js refuses to read the time while it prepares a page ahead.)
  await connection();
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;
  const found = sessions.get(token);
  if (!found || found.expiresAt <= Date.now()) {
    sessions.delete(token);
    return null;
  }
  return { phone: found.phone, name: found.name };
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (token) sessions.delete(token);
  jar.delete(COOKIE_NAME);
}

/** Use at the top of any page that needs a signed-in person. */
export async function requireUser(locale: Locale): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect(`/${locale}/login`);
  return user;
}