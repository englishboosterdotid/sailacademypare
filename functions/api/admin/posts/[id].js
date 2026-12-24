import { json, error, readJson, nowIso } from "../../../_lib/http.js";
import { cleanPost } from "../../../_lib/posts.js";

const EDITABLE = ["slug", "title", "excerpt", "content", "category", "icon", "image", "status", "meta_title", "meta_description"];

export async function onRequestGet({ env, params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) return error("ID tidak valid.", 400);
  const row = await env.DB.prepare("SELECT * FROM posts WHERE id = ?").bind(id).first();
  if (!row) return error("Artikel tidak ditemukan.", 404);
  return json({ item: row });
}

export async function onRequestPut({ request, env, params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) return error("ID tidak valid.", 400);
  const body = await readJson(request);
  if (!body) return error("Format data tidak valid.", 400);

  const existing = await env.DB.prepare("SELECT * FROM posts WHERE id = ?").bind(id).first();
  if (!existing) return error("Artikel tidak ditemukan.", 404);

  // Keep the existing slug unless the caller explicitly sends a new one
  if (!Object.prototype.hasOwnProperty.call(body, "slug")) body.slug = existing.slug;

  const { errors, data } = cleanPost(body, { partial: true });
  if (errors.length) return json({ error: errors.join(" "), errors }, 400);

  if (data.slug && data.slug !== existing.slug) {
    const clash = await env.DB.prepare("SELECT id FROM posts WHERE slug = ? AND id != ?").bind(data.slug, id).first();
    if (clash) return error("Slug sudah dipakai artikel lain. Gunakan slug yang berbeda.", 409);
  }

  const sets = [];
  const vals = [];
  for (const k of EDITABLE) {
    if (Object.prototype.hasOwnProperty.call(data, k)) {
      sets.push(k + " = ?");
      vals.push(data[k] == null ? "" : data[k]);
    }
  }

  let publishedAt = existing.published_at;
  if (Object.prototype.hasOwnProperty.call(data, "published_at") && data.published_at) {
    publishedAt = data.published_at;
  }
  const nextStatus = Object.prototype.hasOwnProperty.call(data, "status") ? data.status : existing.status;
  if (nextStatus === "published" && !publishedAt) publishedAt = nowIso();

  sets.push("published_at = ?");
  vals.push(publishedAt);
  sets.push("updated_at = ?");
  vals.push(nowIso());
  vals.push(id);

  await env.DB.prepare(`UPDATE posts SET ${sets.join(", ")} WHERE id = ?`).bind(...vals).run();
  return json({ ok: true, slug: data.slug || existing.slug });
}

export async function onRequestDelete({ env, params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) return error("ID tidak valid.", 400);
  const res = await env.DB.prepare("DELETE FROM posts WHERE id = ?").bind(id).run();
  if (!res.meta || !res.meta.changes) return error("Artikel tidak ditemukan.", 404);
  return json({ ok: true });
}
