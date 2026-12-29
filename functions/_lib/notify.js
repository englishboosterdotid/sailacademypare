// Notifikasi email lewat Resend (https://resend.com).
// Secret: RESEND_API_KEY (wajib untuk mengirim).
// Variabel opsional: NOTIFY_TO (default email resmi SAIL), NOTIFY_FROM (default notif@englishbooster.id).
import site from "../../site.config.js";

const DEFAULT_TO = "sailacademypare@gmail.com";
const DEFAULT_FROM = "SAIL Academy Pare <notif@englishbooster.id>";

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function notifyConfigured(env) {
  return Boolean(env && String(env.RESEND_API_KEY || "").trim());
}

export function notifyRecipients(env) {
  return String((env && env.NOTIFY_TO) || DEFAULT_TO)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function notifyFrom(env) {
  return String((env && env.NOTIFY_FROM) || DEFAULT_FROM).trim();
}

// Kirim satu email. Mengembalikan { ok, id } atau { ok:false, error }.
export async function sendMail(env, { subject, html, text, to, replyTo }) {
  const key = String((env && env.RESEND_API_KEY) || "").trim();
  if (!key) return { ok: false, skipped: true, error: "RESEND_API_KEY belum diatur." };
  const recipients = to || notifyRecipients(env);
  if (!recipients.length) return { ok: false, error: "Alamat tujuan notifikasi belum diatur." };

  const payload = {
    from: notifyFrom(env),
    to: recipients,
    subject: String(subject || "").slice(0, 180),
    html: String(html || ""),
    text: String(text || ""),
  };
  if (replyTo && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(replyTo)) payload.reply_to = replyTo;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data && (data.message || (data.error && data.error.message) || data.error);
      return { ok: false, status: res.status, error: typeof msg === "string" ? msg : "Resend menolak permintaan (" + res.status + ")." };
    }
    return { ok: true, id: data && data.id ? data.id : "" };
  } catch (e) {
    return { ok: false, error: "Tidak bisa menghubungi Resend: " + (e && e.message ? e.message : "kesalahan jaringan") };
  }
}

function wib(iso) {
  try {
    const d = new Date(iso || Date.now());
    const date = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" }).format(d);
    const time = new Intl.DateTimeFormat("id-ID", { timeStyle: "short", timeZone: "Asia/Jakarta" }).format(d);
    return date + ", " + time + " WIB";
  } catch (e) {
    return String(iso || "");
  }
}

function displayPhone(digits) {
  const d = String(digits || "");
  if (!d.startsWith("62")) return d;
  const rest = d.slice(2);
  const a = rest.slice(0, 3);
  const b = rest.slice(3, 7);
  const c = rest.slice(7);
  return "+62" + [a, b, c].filter(Boolean).join("-");
}

function attrLines(row) {
  const lines = [];
  if (row.utm_source) lines.push("Sumber iklan: " + [row.utm_source, row.utm_medium, row.utm_campaign].filter(Boolean).join(" / "));
  if (row.utm_content || row.utm_term) lines.push("Isi/istilah: " + [row.utm_content, row.utm_term].filter(Boolean).join(" / "));
  if (row.gclid) lines.push("Google Click ID: " + row.gclid);
  if (row.fbclid) lines.push("Meta Click ID: " + row.fbclid);
  if (row.ttclid) lines.push("TikTok Click ID: " + row.ttclid);
  if (row.referrer) lines.push("Datang dari: " + row.referrer);
  if (row.landing_page) lines.push("Halaman pertama: " + row.landing_page);
  return lines;
}

// Email pemberitahuan ke admin saat ada pendaftar baru.
export function registrationEmail(row) {
  const name = String(row.name || "Tanpa nama");
  const wa = String(row.whatsapp || "");
  const waLink = wa ? "https://wa.me/" + wa : "";
  const adminUrl = site.siteUrl.replace(/\/+$/, "") + "/admin/#/pendaftaran";
  const attr = attrLines(row);

  const subject = "Pendaftar baru: " + name + (row.program ? " — " + row.program : "");

  const text = [
    "Pendaftar baru dari situs " + site.name,
    "",
    "Nama      : " + name,
    "WhatsApp  : " + displayPhone(wa) + (waLink ? " (" + waLink + ")" : ""),
    "Email     : " + (row.email || "-"),
    "Program   : " + (row.program || "-"),
    "Waktu     : " + wib(row.created_at),
    "",
    row.message ? "Pesan:\n" + row.message : "Pesan: (kosong)",
    "",
    attr.length ? "Atribusi:\n" + attr.join("\n") : "Atribusi: (langsung / tanpa iklan)",
    "",
    "Buka panel admin: " + adminUrl,
  ].join("\n");

  const html =
    '<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0A1B2C;max-width:560px">' +
    '<p style="margin:0 0 4px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#6B7A90">Pendaftar baru · ' + esc(site.name) + "</p>" +
    '<h2 style="margin:0 0 18px;font-size:21px;line-height:1.3">' + esc(name) + "</h2>" +
    '<p style="margin:0 0 8px"><strong>WhatsApp:</strong> ' + (waLink ? '<a href="' + esc(waLink) + '" style="color:#0B6BCB">' + esc(displayPhone(wa)) + "</a>" : "-") + "</p>" +
    '<p style="margin:0 0 8px"><strong>Email:</strong> ' + (row.email ? esc(row.email) : "-") + "</p>" +
    '<p style="margin:0 0 8px"><strong>Program:</strong> ' + esc(row.program || "-") + "</p>" +
    '<p style="margin:0 0 8px"><strong>Waktu:</strong> ' + esc(wib(row.created_at)) + "</p>" +
    (row.message
      ? '<div style="margin:16px 0;padding:12px 14px;background:#F6F3EC;border-radius:10px;white-space:pre-wrap">' + esc(row.message) + "</div>"
      : "") +
    (attr.length
      ? '<p style="margin:16px 0 4px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#6B7A90">Atribusi</p><p style="margin:0;font-size:13px;color:#44566C">' + attr.map(esc).join("<br>") + "</p>"
      : "") +
    '<p style="margin:22px 0 0"><a href="' + esc(adminUrl) + '" style="display:inline-block;background:#0A1B2C;color:#fff;text-decoration:none;padding:11px 18px;border-radius:8px;font-weight:600">Buka di panel admin</a></p>' +
    '<p style="margin:18px 0 0;font-size:12px;color:#6B7A90">Balas langsung email ini untuk menghubungi pendaftar bila dia mencantumkan alamat email.</p>' +
    "</div>";

  return { subject, html, text, replyTo: row.email || "" };
}

export async function notifyNewRegistration(env, row) {
  const mail = registrationEmail(row);
  return sendMail(env, mail);
}
