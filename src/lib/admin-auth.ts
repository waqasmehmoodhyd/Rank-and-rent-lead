import crypto from "crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "dryboise_admin_session";

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    process.env.ADMIN_PASSWORD?.trim() ||
    "dryboise-local-dev-secret-change-me"
  );
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUser = process.env.ADMIN_USERNAME?.trim();
  const expectedPass = process.env.ADMIN_PASSWORD?.trim();
  if (!expectedUser || !expectedPass) return false;

  const userBuf = Buffer.from(username.trim());
  const expUserBuf = Buffer.from(expectedUser);
  const passBuf = Buffer.from(password);
  const expPassBuf = Buffer.from(expectedPass);

  if (userBuf.length !== expUserBuf.length || passBuf.length !== expPassBuf.length) {
    return false;
  }

  return (
    crypto.timingSafeEqual(userBuf, expUserBuf) &&
    crypto.timingSafeEqual(passBuf, expPassBuf)
  );
}

export function createSessionToken(username: string): string {
  const payload = `${username}:${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}:${sig}`).toString("base64url");
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf-8");
    const parts = decoded.split(":");
    if (parts.length !== 3) return false;
    const [username, ts, sig] = parts;
    const expectedUser = process.env.ADMIN_USERNAME?.trim();
    if (!expectedUser || username !== expectedUser) return false;

    // 7-day session expiry
    const ageMs = Date.now() - Number(ts);
    if (Number.isNaN(ageMs) || ageMs < 0 || ageMs > 7 * 24 * 60 * 60 * 1000) {
      return false;
    }

    const expectedSig = crypto
      .createHmac("sha256", getSecret())
      .update(`${username}:${ts}`)
      .digest("hex");

    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, expBuf);
  } catch {
    return false;
  }
}

export function isAdminRequest(req: NextRequest): boolean {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
