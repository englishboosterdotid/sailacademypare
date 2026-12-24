import { json, error, readJson, sessionCookie } from "../../_lib/http.js";
import { verifyAdminPassword } from "../../_lib/admin.js";
import { hashPassword } from "../../_lib/password.js";
import { writeSettings, readSettings } from "../../_lib/settings.js";
import { createToken, getSecret } from "../../_lib/auth.js";

// PUT /api/admin/password — ganti password admin dari panel
export async function onRequestPut({ request, env }) {
  const body = await readJson(request);
  if (!body) return error("Format data tidak valid.", 400);
  if (!env.DB) return error("Database D1 belum terhubung.", 503);

  const current = String(body.current || "");
  const next = String(body.next || "");
  if (!current) return error("Password saat ini wajib diisi.", 400);
  if (next.length < 8) return error("Password baru minimal 8 karakter.", 400);
  if (next.length > 200) return error("Password baru maksimal 200 karakter.", 400);
  if (next === current) return error("Password baru harus berbeda dari password saat ini.", 400);

  if (!(await verifyAdminPassword(env, current))) {
    await new Promise((r) => setTimeout(r, 500));
    return error("Password saat ini salah.", 401);
  }

  const version = String(Date.now());
  try {
    await writeSettings(env, {
      admin_password_hash: await hashPassword(next),
      admin_session_version: version,
    });
  } catch (e) {
    return error("Gagal menyimpan password. Pastikan migrasi 0003_settings.sql sudah dijalankan.", 500);
  }

  // Cookie sesi baru dengan versi terbaru; sesi lama otomatis tidak berlaku.
  const token = await createToken(getSecret(env), 7 * 24 * 3600, version);
  return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(request, token, 7 * 24 * 3600) });
}
