import programsModule from "../../src/content/programs.js";
import { json, error, readJson, nowIso, truncate } from "../_lib/http.js";
import { notifyNewRegistration } from "../_lib/notify.js";

const ALLOWED_PROGRAMS = programsModule.programs.map((p) => p.slug).concat(["konsultasi"]);
const ATTR_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid", "ttclid", "referrer", "landing_page"];

function normalizePhone(raw) {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("0")) d = "62" + d.slice(1);
  else if (d.startsWith("8")) d = "62" + d;
  return d;
}

export async function onRequestPost({ request, env, waitUntil }) {
  if (!env.DB) return error("Layanan pendaftaran belum dikonfigurasi.", 503);
  const body = await readJson(request);
  if (!body) return error("Format data tidak valid.", 400);

  // honeypot: bots fill every field; pretend success without storing
  if (body.website) return json({ ok: true }, 200);

  const name = truncate(String(body.name || "").trim(), 80);
  if (name.length < 2) return error("Nama minimal 2 karakter.", 400);

  const whatsapp = normalizePhone(body.whatsapp);
  if (!/^62\d{8,13}$/.test(whatsapp)) return error("Nomor WhatsApp tidak valid. Contoh: 0812 3456 7890.", 400);

  const email = truncate(String(body.email || "").trim(), 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return error("Format email belum benar.", 400);

  const program = String(body.program || "");
  if (!ALLOWED_PROGRAMS.includes(program)) return error("Program tidak dikenali.", 400);

  const message = truncate(String(body.message || "").trim(), 1000);
  if (body.consent !== true) return error("Persetujuan diperlukan agar kami bisa menghubungi kamu.", 400);

  const attr = body.attribution && typeof body.attribution === "object" ? body.attribution : {};
  const a = {};
  for (const k of ATTR_KEYS) a[k] = truncate(String(attr[k] || ""), 200);

  // idempotency: same WhatsApp number within 5 minutes -> return the existing row
  const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
  const recent = await env.DB.prepare("SELECT id FROM registrations WHERE whatsapp = ? AND created_at > ? ORDER BY id DESC LIMIT 1")
    .bind(whatsapp, fiveMinAgo)
    .first();
  if (recent) return json({ ok: true, id: recent.id, duplicate: true }, 200);

  const now = nowIso();
  const res = await env.DB.prepare(
    `INSERT INTO registrations
      (name, whatsapp, email, program, message, status, utm_source, utm_medium, utm_campaign, utm_content, utm_term, gclid, fbclid, ttclid, referrer, landing_page, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 'baru', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      name,
      whatsapp,
      email,
      program,
      message,
      a.utm_source,
      a.utm_medium,
      a.utm_campaign,
      a.utm_content,
      a.utm_term,
      a.gclid,
      a.fbclid,
      a.ttclid,
      a.referrer,
      a.landing_page,
      now,
      now
    )
    .run();

  const id = res.meta ? res.meta.last_row_id : null;

  // Notifikasi email ke admin lewat Resend. Tidak menahan respons ke calon siswa;
  // kalau pengiriman gagal, data tetap tersimpan di D1.
  const job = notifyNewRegistration(env, {
    id,
    name,
    whatsapp,
    email,
    program,
    message,
    utm_source: a.utm_source,
    utm_medium: a.utm_medium,
    utm_campaign: a.utm_campaign,
    utm_content: a.utm_content,
    utm_term: a.utm_term,
    gclid: a.gclid,
    fbclid: a.fbclid,
    ttclid: a.ttclid,
    referrer: a.referrer,
    landing_page: a.landing_page,
    created_at: now,
  }).catch(() => ({ ok: false }));

  if (typeof waitUntil === "function") waitUntil(job);
  else await job;

  return json({ ok: true, id }, 201);
}
