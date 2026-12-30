#!/usr/bin/env node
// Content link check, including SCHEDULED articles that never reach dist/.
// scripts/check.js can only inspect built HTML, so a scheduled article's links
// are invisible to it until the day it goes live — exactly when a broken link
// would start hurting. This runs on the source instead.
//
// Rules:
//  1. every /blog/<slug>/ link must point to a real article
//  2. it must not point to an article dated AFTER the linking article
//     (the target would still be 404 when readers and crawlers arrive)
//  3. every other internal path must be a known page
const path = require("path");
const { articles, scheduled, todayWIB } = require(path.join(__dirname, "..", "src", "content", "articles", "index.js"));
const { programs } = require(path.join(__dirname, "..", "src", "content", "programs.js"));

// Artikel yang hanya ada di D1 (ditulis lewat admin, tidak ada di repo).
// Tanggalnya dipakai untuk aturan "jangan menautkan yang belum terbit".
const DB_ONLY = new Map([["fb-service-kapal-pesiar", "2026-12-26"]]);

const all = articles.concat(scheduled);
const bySlug = new Map(all.map((a) => [a.slug, a]));
for (const [slug, date] of DB_ONLY) bySlug.set(slug, { slug, date, dbOnly: true });

const STATIC_ROUTES = new Set([
  "/",
  "/program/",
  "/biaya/",
  "/kalkulator-biaya/",
  "/checklist-dokumen-pelaut/",
  "/template-cv-kru-kapal-pesiar/",
  "/latihan-interview-kapal-pesiar/",
  "/checklist-dokumen-pelaut/",
  "/paket-sekolah/",
  "/tentang/",
  "/kontak/",
  "/pendaftaran/",
  "/syarat-ketentuan/",
  "/kebijakan-privasi/",
  "/blog/",
]);
for (const p of programs) STATIC_ROUTES.add(`/program/${p.slug}/`);

const errors = [];
const linkRe = /\]\((\/[^)\s]*)\)/g;

for (const a of all) {
  const seen = new Set();
  let m;
  while ((m = linkRe.exec(a.body))) {
    const url = m[1].split("#")[0].split("?")[0];
    if (seen.has(url)) continue;
    seen.add(url);

    const blog = url.match(/^\/blog\/([a-z0-9-]+)\/$/);
    if (blog) {
      const target = bySlug.get(blog[1]);
      if (!target) {
        errors.push(`${a.slug} (${a.date}) -> /blog/${blog[1]}/ : artikel tidak ada`);
      } else if (target.date > a.date && target.date > todayWIB) {
        // Tautan ke artikel yang belum terbit. Kalau tanggal target sudah lewat,
        // jendela 404-nya sudah tertutup dan tautan itu sah sekarang.
        errors.push(
          `${a.slug} (${a.date}) -> ${target.slug} (${target.date}) : menautkan artikel yang belum terbit`
        );
      }
      continue;
    }
    if (url.startsWith("/blog/")) {
      errors.push(`${a.slug} (${a.date}) -> ${url} : format URL blog tidak dikenal`);
      continue;
    }
    if (!STATIC_ROUTES.has(url)) {
      errors.push(`${a.slug} (${a.date}) -> ${url} : halaman tidak dikenal`);
    }
  }
}

console.log(`Memeriksa ${all.length} artikel (${articles.length} terbit, ${scheduled.length} terjadwal).`);
if (errors.length) {
  console.log(`\n${errors.length} masalah tautan:`);
  errors.forEach((e) => console.log("  x " + e));
  process.exit(1);
}
console.log("OK: semua tautan internal valid dan sudah terbit saat artikelnya tayang.");
