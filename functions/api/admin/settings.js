import { json, error, readJson } from "../../_lib/http.js";
import { readSettings, writeSettings, SOCIAL_KEYS } from "../../_lib/settings.js";
import { notifyConfigured, notifyRecipients, notifyFrom } from "../../_lib/notify.js";

function mask(key) {
  if (!key) return "";
  return "••••••••" + String(key).slice(-4);
}

// GET /api/admin/settings — pengaturan ImageKit & sosial media
export async function onRequestGet({ env }) {
  const s = await readSettings(env);
  const dbKey = String(s.imagekit_private_key || "");
  const envKey = String((env && env.IMAGEKIT_PRIVATE_KEY) || "");
  const activeKey = dbKey || envKey;
  const social = {};
  for (const k of SOCIAL_KEYS) social[k] = String(s["social_" + k] || "");

  return json({
    settings: {
      imagekit_private_key_set: Boolean(activeKey),
      imagekit_private_key_source: dbKey ? "panel" : envKey ? "env" : "",
      imagekit_private_key_masked: mask(activeKey),
      imagekit_folder: String(s.imagekit_folder || (env && env.IMAGEKIT_FOLDER) || "/blog"),
      admin_password_source: s.admin_password_hash ? "panel" : (env && env.ADMIN_PASSWORD) ? "env" : "",
      resend_key_set: notifyConfigured(env),
      notify_to: notifyRecipients(env).join(", "),
      notify_from: notifyFrom(env),
      social,
    },
  });
}

// PUT /api/admin/settings — simpan sebagian atau semua pengaturan
export async function onRequestPut({ request, env }) {
  const body = await readJson(request);
  if (!body) return error("Format data tidak valid.", 400);
  if (!env.DB) return error("Database D1 belum terhubung.", 503);

  const has = (k) => Object.prototype.hasOwnProperty.call(body, k);
  const entries = {};
  const errors = [];

  if (has("imagekit_clear") && body.imagekit_clear) {
    entries.imagekit_private_key = "";
  } else if (has("imagekit_private_key")) {
    const key = String(body.imagekit_private_key || "").trim();
    if (key) {
      if (key.length < 10 || key.length > 200 || /\s/.test(key)) errors.push("Private key ImageKit tidak valid.");
      else entries.imagekit_private_key = key;
    }
  }

  if (has("imagekit_folder")) {
    let folder = String(body.imagekit_folder || "").trim() || "/blog";
    if (!folder.startsWith("/")) folder = "/" + folder;
    folder = folder.replace(/\/+$/, "") || "/blog";
    if (folder.length > 80 || !/^\/[A-Za-z0-9_\-/]*$/.test(folder)) {
      errors.push("Folder ImageKit hanya boleh huruf, angka, garis miring, dan tanda hubung.");
    } else {
      entries.imagekit_folder = folder;
    }
  }

  if (body.social && typeof body.social === "object") {
    for (const k of SOCIAL_KEYS) {
      if (!Object.prototype.hasOwnProperty.call(body.social, k)) continue;
      const url = String(body.social[k] || "").trim();
      if (url && !/^https?:\/\/[^\s"'<>]+$/i.test(url)) errors.push("URL " + k + " harus diawali https:// atau http://.");
      else if (url.length > 300) errors.push("URL " + k + " maksimal 300 karakter.");
      else entries["social_" + k] = url;
    }
  }

  if (errors.length) return json({ error: errors.join(" "), errors }, 400);
  if (!Object.keys(entries).length) return error("Tidak ada perubahan untuk disimpan.", 400);

  try {
    await writeSettings(env, entries);
  } catch (e) {
    return error("Gagal menyimpan pengaturan. Pastikan migrasi 0003_settings.sql sudah dijalankan.", 500);
  }
  return json({ ok: true });
}
