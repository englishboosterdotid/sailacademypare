import { createToken, getSecret } from "../_lib/auth.js";
import { json, error, readJson, sessionCookie } from "../_lib/http.js";
import { verifyAdminPassword, getSessionVersion } from "../_lib/admin.js";
import { readSettings } from "../_lib/settings.js";

export async function onRequestPost({ request, env }) {
  const settings = await readSettings(env);
  const configured = Boolean(settings.admin_password_hash) || Boolean(env.ADMIN_PASSWORD);
  if (!configured) {
    return error("Password admin belum diatur di environment.", 500);
  }
  const body = await readJson(request);
  if (!body || typeof body.password !== "string" || !body.password) {
    return error("Password wajib diisi.", 400);
  }
  if (!(await verifyAdminPassword(env, body.password))) {
    await new Promise((r) => setTimeout(r, 500));
    return error("Password salah.", 401);
  }
  const version = await getSessionVersion(env);
  const token = await createToken(getSecret(env), 7 * 24 * 3600, version);
  return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(request, token, 7 * 24 * 3600) });
}
