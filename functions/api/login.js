import { createToken, getSecret, timingSafeEqual } from "../_lib/auth.js";
import { json, error, readJson, sessionCookie } from "../_lib/http.js";

export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD) {
    return error("ADMIN_PASSWORD belum diatur di environment.", 500);
  }
  const body = await readJson(request);
  if (!body || typeof body.password !== "string" || !body.password) {
    return error("Password wajib diisi.", 400);
  }
  if (!timingSafeEqual(body.password, env.ADMIN_PASSWORD)) {
    await new Promise((r) => setTimeout(r, 500));
    return error("Password salah.", 401);
  }
  const token = await createToken(getSecret(env));
  return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(request, token, 7 * 24 * 3600) });
}
