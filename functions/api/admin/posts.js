import { json, error, readJson, nowIso } from "../../_lib/http.js";
import { cleanPost } from "../../_lib/posts.js";

export async function onRequestGet({ env }) {
  const r = await env.DB.prepare(
    "SELECT id, slug, title, excerpt, image, category, icon, status, published_at, created_at, updated_at FROM posts ORDER BY COALESCE(updated_at, created_at) DESC"
  ).all();
  return json({ items: r.results || [] });
}

export async function onRequestPost({ request, env }) {
  const body = await readJson(request);
  if (!body) return error("Format data tidak valid.", 400);

  const { errors, data } = cleanPost(body, { partial: false });
  if (errors.length) return json({ error: errors.join(" "), errors }, 400);

  const autoSlug = !body.slug || !String(body.slug).trim();
  let slug = data.slug;
  let attempt = 1;
  for (;;) {
    const exists = await env.DB.prepare("SELECT id FROM posts WHERE slug = ?").bind(slug).first();
    if (!exists) break;
    if (!autoSlug) return error("Slug sudah dipakai artikel lain. Gunakan slug yang berbeda.", 409);
    attempt += 1;
    if (attempt > 50) return error("Tidak dapat membuat slug unik.", 409);
    slug = data.slug + "-" + attempt;
  }
  data.slug = slug;

  const now = nowIso();
  const publishedAt = data.status === "published" ? data.published_at || now : data.published_at || null;

  const res = await env.DB.prepare(
    `INSERT INTO posts (slug, title, excerpt, content, category, icon, image, status, meta_title, meta_description, published_at, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      data.slug,
      data.title,
      data.excerpt || "",
      data.content,
      data.category || "Artikel",
      data.icon || "",
      data.image || "",
      data.status || "draft",
      data.meta_title || "",
      data.meta_description || "",
      publishedAt,
      now,
      now
    )
    .run();

  return json({ ok: true, id: res.meta ? res.meta.last_row_id : null, slug: data.slug }, 201);
}
