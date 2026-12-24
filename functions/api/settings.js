import { json } from "../_lib/http.js";
import { readSettings, socialFromSettings } from "../_lib/settings.js";
import chrome from "../../lib/chrome.js";
import site from "../../site.config.js";

// GET /api/settings — data publik untuk footer & halaman Kontak (tanpa rahasia)
export async function onRequestGet({ env }) {
  const s = await readSettings(env);
  const social = { ...(site.social || {}), ...socialFromSettings(s) };
  return json({
    social: socialFromSettings(s),
    html: chrome.socialLinks("social-link", social),
  });
}
