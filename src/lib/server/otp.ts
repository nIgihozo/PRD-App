import "server-only";
import { createHash, randomInt, timingSafeEqual } from "node:crypto";

/**
 * One-time codes, following PRD FR-1.2:
 * - a code lives 5 minutes
 * - 3 wrong tries lock that number for 30 minutes
 * - at most 5 codes per number per hour
 *
 * This keeps everything in memory, so it resets when the server restarts.
 * In Slice 2 the same rules move into PostgreSQL (the otp_events table).
 */
const CODE_LIFETIME_MS = 5 * 60 * 1000;
const MAX_WRONG_TRIES = 3;
const LOCK_MS = 30 * 60 * 1000;
const MAX_CODES_PER_HOUR = 5;
const HOUR_MS = 60 * 60 * 1000;
export const RESEND_AFTER_SECONDS = 30;

type CodeEntry = { hash: string; expiresAt: number; wrongTries: number };
type PhoneState = { sentAt: number[]; lockedUntil: number };

type Store = {
  codes: Map<string, CodeEntry>;
  phones: Map<string, PhoneState>;
};

// Survive hot reloads in development.
const globalStore = globalThis as unknown as { __otpStore?: Store };
const store: Store = (globalStore.__otpStore ??= {
  codes: new Map(),
  phones: new Map(),
});

function hashCode(phone: string, code: string): string {
  return createHash("sha256").update(`${phone}:${code}`).digest("hex");
}

function stateFor(phone: string): PhoneState {
  let state = store.phones.get(phone);
  if (!state) {
    state = { sentAt: [], lockedUntil: 0 };
    store.phones.set(phone, state);
  }
  return state;
}

export type IssueResult =
  | { ok: true; code: string }
  | { ok: false; reason: "locked" | "rate_limited" | "too_soon" };

export function issueOtp(phone: string, now = Date.now()): IssueResult {
  const state = stateFor(phone);
  if (state.lockedUntil > now) return { ok: false, reason: "locked" };

  state.sentAt = state.sentAt.filter((time) => now - time < HOUR_MS);
  const last = state.sentAt.at(-1);
  if (last !== undefined && now - last < RESEND_AFTER_SECONDS * 1000) {
    return { ok: false, reason: "too_soon" };
  }
  if (state.sentAt.length >= MAX_CODES_PER_HOUR) {
    return { ok: false, reason: "rate_limited" };
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  store.codes.set(phone, {
    hash: hashCode(phone, code),
    expiresAt: now + CODE_LIFETIME_MS,
    wrongTries: 0,
  });
  state.sentAt.push(now);
  return { ok: true, code };
}

export type CheckResult =
  | { status: "ok" }
  | { status: "wrong"; triesLeft: number }
  | { status: "expired" }
  | { status: "locked" };

export function checkOtp(
  phone: string,
  code: string,
  now = Date.now(),
): CheckResult {
  const state = stateFor(phone);
  if (state.lockedUntil > now) return { status: "locked" };

  const entry = store.codes.get(phone);
  if (!entry || entry.expiresAt <= now) {
    store.codes.delete(phone);
    return { status: "expired" };
  }

  const given = Buffer.from(hashCode(phone, code));
  const expected = Buffer.from(entry.hash);
  if (given.length === expected.length && timingSafeEqual(given, expected)) {
    store.codes.delete(phone); // a code works once
    return { status: "ok" };
  }

  entry.wrongTries += 1;
  if (entry.wrongTries >= MAX_WRONG_TRIES) {
    store.codes.delete(phone);
    state.lockedUntil = now + LOCK_MS;
    return { status: "locked" };
  }
  return { status: "wrong", triesLeft: MAX_WRONG_TRIES - entry.wrongTries };
}
