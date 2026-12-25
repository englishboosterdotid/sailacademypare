// Site settings stored in D1 (table `settings`), editable from the admin panel.
// Keys: imagekit_private_key, imagekit_folder, social_instagram, social_tiktok,
// social_facebook, social_youtube, social_threads, social_pinterest, social_linkedin.

export const SOCIAL_KEYS = ["instagram", "tiktok", "facebook", "youtube", "threads", "pinterest", "linkedin"];

export async function readSettings(env) {
  if (!env || !env.DB) return {};
  try {
    const r = await env.DB.prepare("SELECT key, value FROM settings").all();
    const out = {};
    for (const row of r.results || []) out[row.key] = row.value;
    return out;
  } catch (e) {
    return {};
  }
}

export async function writeSettings(env, entries) {
  if (!env || !env.DB) throw new Error("D1 tidak terhubung");
  const now = new Date().toISOString();
  const stmts = Object.entries(entries).map(([k, v]) =>
    env.DB.prepare(
      "INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
    ).bind(k, String(v == null ? "" : v), now)
  );
  if (stmts.length) await env.DB.batch(stmts);
}

export function socialFromSettings(settings) {
  const out = {};
  for (const k of SOCIAL_KEYS) {
    const v = String((settings && settings["social_" + k]) || "").trim();
    if (v) out[k] = v;
  }
  return out;
}

export function imagekitConfig(env, settings) {
  return {
    privateKey: String((settings && settings.imagekit_private_key) || (env && env.IMAGEKIT_PRIVATE_KEY) || "").trim(),
    folder: String((settings && settings.imagekit_folder) || (env && env.IMAGEKIT_FOLDER) || "/blog").trim() || "/blog",
  };
}
