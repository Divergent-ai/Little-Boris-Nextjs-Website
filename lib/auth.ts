import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "little_boris_member";
const SESSION_LENGTH_SECONDS = 60 * 60 * 24 * 7;

type SessionPayload = {
  role: "member";
  exp: number;
};

function getSecret(): string {
  const secret = process.env.AUTH_SECRET;

  if (secret) return secret;
  if (process.env.NODE_ENV !== "production") {
    return "development-only-little-boris-secret-change-me";
  }

  throw new Error("AUTH_SECRET must be configured in production.");
}

function sign(value: string): string {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

function encodeSession(payload: SessionPayload): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

function decodeSession(token: string | undefined): SessionPayload | null {
  if (!token) return null;

  const [body, signature] = token.split(".");
  if (!body || !signature || !safeEqual(sign(body), signature)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8"),
    ) as SessionPayload;

    if (parsed.role !== "member" || parsed.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function accessCodeIsValid(candidate: string): boolean {
  const expected = process.env.MEMBER_ACCESS_CODE || "tea-and-chaos";
  return safeEqual(candidate.trim(), expected);
}

export async function createMemberSession(): Promise<void> {
  const store = await cookies();
  const payload: SessionPayload = {
    role: "member",
    exp: Math.floor(Date.now() / 1000) + SESSION_LENGTH_SECONDS,
  };

  store.set(COOKIE_NAME, encodeSession(payload), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_LENGTH_SECONDS,
  });
}

export async function destroyMemberSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function isMember(): Promise<boolean> {
  const store = await cookies();
  return Boolean(decodeSession(store.get(COOKIE_NAME)?.value));
}
