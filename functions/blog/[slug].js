import { initSite, htmlResponse } from "../_lib/render.js";
import { articlePage, normalizePost } from "../../lib/blog.js";
import chrome from "../../lib/chrome.js";
import { LIVE_SQL } from "../_lib/schedule.js";

// GET /blog/:slug — renders D1 posts server-side; falls back to static seed article (or 404).
export async function onRequestGet(context) {
  const { request, env, params, next } = context;
  initSite(env, request);

  const slug = decodeURIComponent(params.slug || "").replace(/\/+$/, "");
  if (!slug) return next();

  let post = null;
  if (env.DB) {
    try {
      post = await env.DB.prepare("SELECT * FROM posts WHERE slug = ? AND " + LIVE_SQL).bind(slug).first();
    } catch (e) {
      post = null;
    }
  }
  if (!post) return next();

  let related = [];
  if (env.DB) {
    try {
      const r = await env.DB.prepare(
        "SELECT slug, title, excerpt, image, category, icon, published_at, updated_at, content FROM posts WHERE " + LIVE_SQL + " AND slug != ? ORDER BY published_at DESC LIMIT 3"
      )
        .bind(slug)
        .all();
      related = r.results || [];
    } catch (e) {
      related = [];
    }
  }

  const relatedHtml = related.length
    ? `<div class="related"><h2>Baca juga</h2><div class="grid grid-3">${related
        .map((p) =>
          chrome.articleCard(
            normalizePost({
              ...p,
              date: String(p.published_at || "").slice(0, 10),
              updated: String(p.updated_at || "").slice(0, 10),
            })
          )
        )
        .join("")}</div></div>`
    : "";

  return htmlResponse(articlePage(post, { relatedHtml }));
}
