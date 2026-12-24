// Auth helpers (Web Crypto, works in Cloudflare Workers / Pages Functions)

const enc = new TextEncoder();

function b64url(bytes) {
  let s = "";
  const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) s += String.fromCharCode(arr[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(data, secret) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return b64url(sig);
}

export function timingSafeEqual(a, b) {
  const x = String(a || "");
  const y = String(b || "");
  if (x.length !== y.length) return false;
  let r = 0;
  for (let i = 0; i < x.length; i++) r |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return r === 0;
}

export function getSecret(env) {
  if (env.SESSION_SECRET) return String(env.SESSION_SECRET);
  if (env.ADMIN_PASSWORD) return "sail-session:" + String(env.ADMIN_PASSWORD);
  return "";
}

export async function createToken(secret, ttlSeconds = 7 * 24 * 3600, version = "0") {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const sig = await sign("admin:" + exp + ":" + String(version || "0"), secret);
  return exp + "." + sig;
}

export async function verifyToken(token, secret, version = "0") {
  if (!token || !secret) return false;
  const parts = String(token).split(".");
  if (parts.length !== 2) return false;
  const exp = Number(parts[0]);
  if (!exp || exp < Math.floor(Date.now() / 1000)) return false;
  const expected = await sign("admin:" + exp + ":" + String(version || "0"), secret);
  return timingSafeEqual(parts[1], expected);
}
