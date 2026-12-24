import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "hl_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

declare global {
  // eslint-disable-next-line no-var
  var __hlLoginAttempts: Map<string, { count: number; resetAt: number }> | undefined;
}

function getAttemptsMap() {
  if (!globalThis.__hlLoginAttempts) {
    globalThis.__hlLoginAttempts = new Map();
  }
  return globalThis.__hlLoginAttempts;
}

export function getAdminConfig() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  const sessionSecret = process.env.SESSION_SECRET ?? "";
  return {
    password,
    sessionSecret,
    configured: password.length > 0 && sessionSecret.length >= 16,
  };
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminPassword(candidate: string): boolean {
  const { password, configured } = getAdminConfig();
  if (!configured || !candidate) return false;
  const hashA = crypto.createHash("sha256").update(candidate).digest();
  const hashB = crypto.createHash("sha256").update(password).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function createSessionToken(): string {
  const { sessionSecret, configured } = getAdminConfig();
  if (!configured) {
    throw new Error("Admin authentication is not configured.");
  }
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    role: "admin",
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
    nonce: crypto.randomBytes(12).toString("base64url"),
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = signPayload(payloadB64, sessionSecret);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const { sessionSecret, configured } = getAdminConfig();
  if (!configured) return false;

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return false;
  const payloadB64 = token.slice(0, dotIdx);
  const signature = token.slice(dotIdx + 1);
  if (!payloadB64 || !signature) return false;

  const expected = signPayload(payloadB64, sessionSecret);
  if (!safeEqualString(signature, expected)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { role?: string; exp?: number };
    const now = Math.floor(Date.now() / 1000);
    return parsed.role === "admin" && typeof parsed.exp === "number" && parsed.exp > now;
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireAdminApi(): Promise<NextResponse | null> {
  const { configured } = getAdminConfig();
  if (!configured) {
    return NextResponse.json(
      { error: "Admin dashboard is not configured. Set ADMIN_PASSWORD and SESSION_SECRET." },
      { status: 503 }
    );
  }
  const ok = await isAdminAuthenticated();
  if (!ok) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export function shouldUseSecureCookie(req: Request): boolean {
  if (process.env.COOKIE_SECURE === "true") return true;
  if (process.env.COOKIE_SECURE === "false") return false;
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return req.url.startsWith("https://");
}

export function setSessionCookie(
  res: NextResponse,
  token: string,
  req: Request
): void {
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
    secure: shouldUseSecureCookie(req),
  });
}

export function clearSessionCookie(res: NextResponse, req: Request): void {
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    secure: shouldUseSecureCookie(req),
  });
}

export function checkLoginRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const map = getAttemptsMap();
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxAttempts = 8;

  const current = map.get(clientKey);
  if (!current || current.resetAt <= now) {
    map.set(clientKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }

  if (current.count >= maxAttempts) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  map.set(clientKey, current);
  return { allowed: true };
}

export function clearLoginRateLimit(clientKey: string): void {
  getAttemptsMap().delete(clientKey);
}
