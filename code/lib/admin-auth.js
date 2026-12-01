import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "devstatis_admin";
const ADMIN_SESSION_MAX_AGE = 60 * 60 * 24;

function getSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is missing.");
  return secret;
}

function sign(value) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

export function isValidAdminPassword(input) {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected || typeof input !== "string") return false;

  const provided = Buffer.from(input);
  const stored = Buffer.from(expected);

  if (provided.length !== stored.length) return false;
  return timingSafeEqual(provided, stored);
}

export function createAdminToken() {
  const payload = {
    admin: true,
    exp: Math.floor(Date.now() / 1000) + ADMIN_SESSION_MAX_AGE,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encoded}.${sign(encoded)}`;
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== "string") return false;

  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return false;

  const expected = sign(encoded);
  const providedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (
    providedBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(providedBuffer, expectedBuffer)
  ) {
    return false;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    );
    return payload.admin === true && payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

export function adminCookieOptions(request) {
  let secure = process.env.NODE_ENV === "production";

  if (request?.nextUrl) {
    secure = request.nextUrl.protocol === "https:";
  }

  return {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE,
  };
}
