import { initSite } from "./_lib/render.js";
import { LIVE_SQL } from "./_lib/schedule.js";

function escXml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// GET /rss.xml — static feed + published D1 posts merged in.
export async function onRequestGet(context) {
  const { request, env } = context;
  const base = initSite(env, request);

  let xml = "";
  try {
    const res = await env.ASSETS.fetch(new Request(new URL("/rss.xml", request.url).toString()));
    if (res.ok) xml = await res.text();
  } catch (e) {
    xml = "";
  }
  if (!xml) return new Response("", { status: 404 });

  if (env.DB) {
    try {
      const r = await env.DB.prepare(
        "SELECT slug, title, excerpt, category, published_at, updated_at FROM posts WHERE " + LIVE_SQL + " ORDER BY published_at DESC LIMIT 50"
      ).all();
      const existingPaths = new Set();
      for (const m of xml.matchAll(/<link>([^<]+)<\/link>/g)) {
        try {
          existingPaths.add(new URL(m[1].trim()).pathname);
        } catch (e) {}
      }
      let extra = "";
      for (const row of r.results || []) {
        const path = `/blog/${row.slug}/`;
        if (existingPaths.has(path)) continue;
        existingPaths.add(path);
        const link = base + path;
        const dt = new Date(row.published_at || row.updated_at || Date.now());
        extra += `    <item>\n      <title>${escXml(row.title)}</title>\n      <link>${escXml(link)}</link>\n      <guid isPermaLink="true">${escXml(link)}</guid>\n      <pubDate>${dt.toUTCString()}</pubDate>\n      <category>${escXml(row.category || "Artikel")}</category>\n      <description>${escXml(row.excerpt || "")}</description>\n    </item>\n`;
      }
      if (extra) xml = xml.replace("</channel>", extra + "  </channel>");
    } catch (e) {}
  }

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" },
  });
}
