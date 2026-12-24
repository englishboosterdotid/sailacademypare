#!/usr/bin/env node
// Post-build checks: metadata, headings, JSON-LD, internal links, sitemap coverage.
const fs = require("fs");
const path = require("path");

const DIST = path.join(__dirname, "..", "dist");
const errors = [];
const warnings = [];
const htmlFiles = [];

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "admin") continue;
      walk(p);
    } else if (e.name.endsWith(".html")) htmlFiles.push(p);
  }
}
walk(DIST);

function routeToFile(pathname) {
  let p = pathname.split("?")[0].split("#")[0];
  if (p === "/") return path.join(DIST, "index.html");
  if (p.endsWith("/")) return path.join(DIST, p.slice(1), "index.html");
  const direct = path.join(DIST, p.slice(1));
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  if (fs.existsSync(path.join(direct, "index.html"))) return path.join(direct, "index.html");
  if (fs.existsSync(direct + ".html")) return direct + ".html";
  return null;
}

const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sitemapPaths = new Set(sitemapLocs.map((u) => new URL(u).pathname));

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const is404 = rel === "404.html";

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || "";
  const h1s = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) errors.push(`${rel}: missing <title>`);
  else if (title.length > 65) warnings.push(`${rel}: title ${title.length} chars (>65)`);
  if (!desc) errors.push(`${rel}: missing meta description`);
  else if (desc.length < 110 || desc.length > 170) warnings.push(`${rel}: meta description ${desc.length} chars (ideal 110-170)`);
  if (!canonical && !is404) errors.push(`${rel}: missing canonical`);
  if (h1s !== 1) errors.push(`${rel}: expected exactly 1 <h1>, found ${h1s}`);

  // Informative public images and social previews need descriptive alt text.
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const alt = (tag.match(/\balt="([^"]*)"/i) || [])[1];
    if (alt == null || !alt.trim()) errors.push(`${rel}: public <img> missing descriptive alt: ${tag.slice(0, 140)}`);
  }
  for (const property of ["og:image:alt", "twitter:image:alt"]) {
    const pattern = new RegExp(`<meta (?:property|name)="${property}" content="([^"]+)"`, "i");
    if (!pattern.test(html)) errors.push(`${rel}: missing ${property}`);
  }

  // JSON-LD validity
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }

  // internal links
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const href = m[1];
    if (href.startsWith("/api/") || href.startsWith("/admin")) continue;
    if (/\.[a-z0-9]+$/i.test(href)) {
      if (!fs.existsSync(path.join(DIST, href.slice(1)))) errors.push(`${rel}: broken asset link ${href}`);
    } else if (!routeToFile(href)) {
      errors.push(`${rel}: broken internal link ${href}`);
    }
  }

  // sitemap coverage for indexable pages
  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (!noindex && !is404) {
    const route = "/" + rel.replace(/index\.html$/, "");
    if (!sitemapPaths.has(route)) warnings.push(`${rel}: not listed in sitemap (${route})`);
  }
}

// sitemap URLs resolve
for (const p of sitemapPaths) {
  if (!routeToFile(p)) errors.push(`sitemap: URL has no page -> ${p}`);
}

// required root files
for (const f of ["robots.txt", "sitemap.xml", "rss.xml", "llms.txt", "_headers", "site.webmanifest", "admin/index.html", "404.html", "data/posts.json"]) {
  if (!fs.existsSync(path.join(DIST, f))) errors.push(`missing dist/${f}`);
}

console.log(`Checked ${htmlFiles.length} HTML files, ${sitemapPaths.size} sitemap URLs.`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach((w) => console.log("  ! " + w));
}
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  errors.forEach((e) => console.log("  x " + e));
  process.exit(1);
}
console.log("\nOK: no errors.");
