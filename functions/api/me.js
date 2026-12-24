import { verifyToken, getSecret } from "../_lib/auth.js";
import { json, getCookie } from "../_lib/http.js";

export async function onRequestGet({ request, env }) {
  const token = getCookie(request, "sail_admin");
  const ok = await verifyToken(token, getSecret(env));
  if (!ok) return json({ ok: false }, 401);
  return json({ ok: true });
}
