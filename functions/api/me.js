import { verifyToken, getSecret } from "../_lib/auth.js";
import { json, getCookie } from "../_lib/http.js";
import { getSessionVersion } from "../_lib/admin.js";

export async function onRequestGet({ request, env }) {
  const token = getCookie(request, "sail_admin");
  const version = await getSessionVersion(env);
  const ok = await verifyToken(token, getSecret(env), version);
  if (!ok) return json({ ok: false }, 401);
  return json({ ok: true });
}
