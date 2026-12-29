// POST /api/admin/notify-test — kirim email uji lewat Resend untuk memastikan
// secret RESEND_API_KEY, alamat pengirim, dan domain sudah benar.
import { json, error } from "../../_lib/http.js";
import { sendMail, notifyConfigured, notifyRecipients, notifyFrom } from "../../_lib/notify.js";

export async function onRequestPost({ env }) {
  if (!notifyConfigured(env)) {
    return error("Secret RESEND_API_KEY belum diatur di Cloudflare Pages. Tambahkan dulu, lalu coba lagi.", 400);
  }
  const to = notifyRecipients(env);
  const mail = {
    subject: "Tes notifikasi " + new Date().toISOString().slice(0, 10),
    html:
      '<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0A1B2C">' +
      "<h2 style=\"margin:0 0 10px;font-size:19px\">Email uji berhasil dikirim</h2>" +
      "<p style=\"margin:0 0 8px\">Kalau kamu menerima email ini, notifikasi pendaftar baru sudah siap dipakai.</p>" +
      '<p style="margin:0;font-size:13px;color:#44566C">Pengirim: ' + notifyFrom(env) + " · Penerima: " + to.join(", ") + "</p>" +
      "</div>",
    text: "Email uji berhasil dikirim.\n\nPengirim: " + notifyFrom(env) + "\nPenerima: " + to.join(", "),
  };
  const r = await sendMail(env, mail);
  if (!r.ok) return error(r.error || "Email gagal dikirim.", 502);
  return json({ ok: true, id: r.id || "", to, from: notifyFrom(env) });
}
