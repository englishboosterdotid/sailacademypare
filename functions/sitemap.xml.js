import { initSite } from "./_lib/render.js";
import { LIVE_SQL } from "./_lib/schedule.js";

// GET /sitemap.xml — static sitemap + published D1 posts merged in.
export async function onRequestGet(context) {
  const { request, env } = context;
  const base = initSite(env, request);

  let xml = "";
  try {
    const res = await env.ASSETS.fetch(new Request(new URL("/sitemap.xml", request.url).toString()));
    if (res.ok) xml = await res.text();
  } catch (e) {
    xml = "";
  }
  if (!xml) {
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n</urlset>\n';
  }

  if (env.DB) {
    try {
      const r = await env.DB.prepare("SELECT slug, updated_at, published_at FROM posts WHERE " + LIVE_SQL).all();
      const existingPaths = new Set();
      for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        try {
          existingPaths.add(new URL(m[1].trim()).pathname);
        } catch (e) {}
      }
      let extra = "";
      for (const row of r.results || []) {
        const path = `/blog/${row.slug}/`;
        if (existingPaths.has(path)) continue;
        existingPaths.add(path);
        const lastmod = String(row.updated_at || row.published_at || "").slice(0, 10) || new Date().toISOString().slice(0, 10);
        extra += `  <url>\n    <loc>${base}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
      }
      if (extra) xml = xml.replace("</urlset>", extra + "</urlset>");
    } catch (e) {}
  }

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" },
  });
}
