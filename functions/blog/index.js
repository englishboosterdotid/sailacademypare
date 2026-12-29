import { initSite, htmlResponse } from "../_lib/render.js";
import { blogIndexPage } from "../../lib/blog.js";
import { readingTime } from "../../lib/markdown.js";
import { LIVE_SQL } from "../_lib/schedule.js";

// GET /blog/ — server-rendered index combining seed articles (static manifest) and D1 posts.
export async function onRequestGet(context) {
  const { request, env } = context;
  initSite(env, request);

  let seed = [];
  try {
    const res = await env.ASSETS.fetch(new Request(new URL("/data/posts.json", request.url).toString()));
    if (res.ok) seed = await res.json();
  } catch (e) {
    seed = [];
  }

  let rows = [];
  if (env.DB) {
    try {
      const r = await env.DB.prepare(
        "SELECT slug, title, excerpt, image, category, icon, published_at, updated_at, content FROM posts WHERE " + LIVE_SQL + " ORDER BY published_at DESC"
      ).all();
      rows = (r.results || []).map((p) => ({
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        image: p.image || "",
        category: p.category,
        icon: p.icon || "",
        date: String(p.published_at || "").slice(0, 10),
        updated: String(p.updated_at || "").slice(0, 10),
        readingTime: readingTime(p.content || ""),
      }));
    } catch (e) {
      rows = [];
    }
  }

  const map = new Map();
  for (const p of seed) map.set(p.slug, p);
  for (const p of rows) map.set(p.slug, p); // D1 rows win over seed
  const posts = Array.from(map.values()).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

  return htmlResponse(blogIndexPage(posts));
}
