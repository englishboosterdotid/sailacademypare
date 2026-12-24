import { readSettings } from "./settings.js";
import { verifyPassword } from "./password.js";
import { timingSafeEqual } from "./auth.js";

// Password admin: utamakan hash di tabel settings (diubah dari panel), fallback ke secret ADMIN_PASSWORD.
export async function verifyAdminPassword(env, password) {
  const s = await readSettings(env);
  const hash = String(s.admin_password_hash || "");
  if (hash) return verifyPassword(password, hash);
  const envPw = String((env && env.ADMIN_PASSWORD) || "");
  if (!envPw) return false;
  return timingSafeEqual(password, envPw);
}

// Versi sesi dinaikkan setiap password diganti, sehingga cookie lama otomatis tidak berlaku.
export async function getSessionVersion(env) {
  const s = await readSettings(env);
  return String(s.admin_session_version || "0");
}
