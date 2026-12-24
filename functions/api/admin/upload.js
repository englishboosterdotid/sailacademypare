import { json, error } from "../../_lib/http.js";
import { readSettings, imagekitConfig } from "../../_lib/settings.js";

// POST /api/admin/upload — unggah gambar artikel ke ImageKit (private key tetap di server)
const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];

export async function onRequestPost({ request, env }) {
  const settings = await readSettings(env);
  const ik = imagekitConfig(env, settings);
  const key = ik.privateKey;
  if (!key) {
    return error(
      "ImageKit belum dikonfigurasi. Isi private key di menu Pengaturan admin panel (atau set secret IMAGEKIT_PRIVATE_KEY).",
      503
    );
  }

  let form;
  try {
    form = await request.formData();
  } catch (e) {
    return error("Data upload tidak valid.", 400);
  }

  const file = form.get("file");
  if (!file || typeof file === "string") return error("Pilih file gambar terlebih dahulu.", 400);
  if (!TYPES.includes(file.type)) return error("Format gambar harus JPG, PNG, WebP, AVIF, atau GIF.", 400);
  if (file.size > MAX_BYTES) return error("Ukuran gambar maksimal 5 MB.", 413);

  const cleanName =
    String(form.get("fileName") || file.name || "gambar")
      .replace(/[^\w.-]+/g, "-")
      .replace(/-+/g, "-")
      .slice(-80) || "gambar.jpg";
  const folder = ik.folder;

  const out = new FormData();
  out.append("file", new Blob([await file.arrayBuffer()], { type: file.type }), cleanName);
  out.append("fileName", cleanName);
  out.append("folder", folder);
  out.append("useUniqueFileName", "true");

  let res;
  try {
    res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: { Authorization: "Basic " + btoa(key + ":") },
      body: out,
    });
  } catch (e) {
    return error("Tidak dapat terhubung ke ImageKit. Coba lagi.", 502);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) {
    const msg = data && data.message ? String(data.message).slice(0, 200) : "Upload ke ImageKit gagal (" + res.status + ").";
    return error(msg, 502);
  }

  return json({
    ok: true,
    url: data.url,
    filePath: data.filePath || "",
    width: data.width || null,
    height: data.height || null,
    name: data.name || cleanName,
  });
}

export async function onRequest() {
  return error("Gunakan metode POST.", 405);
}
