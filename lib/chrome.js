// Shared chrome: head, header, footer, components. Pure JS (no Node APIs) so it can
// be reused by Cloudflare Pages Functions as well as the build script.
const site = require("../site.config.js");
const { icon } = require("./icons.js");
const { imageAltFor } = require("./image-alt.js");

let BASE = String(site.siteUrl || "").replace(/\/+$/, "");
// Preview / staging: paksa noindex di semua halaman tanpa mengubah kode halaman.
let FORCE_NOINDEX = false;
function setNoindex(v) {
  FORCE_NOINDEX = Boolean(v);
}
// Naikkan versi ini setiap mengubah src/styles/main.css atau src/scripts/main.js,
// agar HP tidak memakai CSS lama dari cache (max-age panjang).
const ASSET_VERSION = "20261230-roadmap";

function setBaseUrl(u) {
  BASE = String(u || "").replace(/\/+$/, "");
}
function base() {
  return BASE;
}
function absoluteUrl(p) {
  if (!p) return BASE;
  if (/^https?:\/\//.test(p)) return p;
  return BASE + (p.startsWith("/") ? p : "/" + p);
}
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function safeJson(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

function waLink(text) {
  const msg = text || "Halo SAIL Academy Pare, saya ingin bertanya tentang program kursus.";
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
}

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(String(iso).length <= 10 ? iso + "T00:00:00Z" : iso);
  if (isNaN(d.getTime())) return String(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function adsConfigured() {
  const a = site.ads || {};
  return Boolean(
    a.ga4Id || a.googleAdsId || a.metaPixelId || a.tiktokPixelId || a.pinterestTagId || a.linkedinPartnerId
  );
}

/* ------------------------------- Logo ------------------------------- */
function logoMark(size = 40, variant = "color") {
  const src = variant === "white" ? "/assets/sail-logo-white.png" : "/assets/sail-logo.png";
  return `<img class="logo-mark" src="${src}" width="${size}" height="${size}" alt="Logo SAIL Academy Pare" decoding="async">`;
}

/* ------------------------------- Head ------------------------------- */
function head({ title, description, path = "/", ogType = "website", image, imageAlt, jsonLd = [], noindex = false }) {
  const url = absoluteUrl(path);
  const img = absoluteUrl(image || "/assets/og.jpg");
  const imgAlt = String(imageAlt || "").trim() || imageAltFor(image || "/assets/og.jpg", title);
  const ld = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
    .filter(Boolean)
    .map((o) => `<script type="application/ld+json">${safeJson(o)}</script>`)
    .join("\n  ");

  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(url)}">
  <meta name="robots" content="${noindex || FORCE_NOINDEX ? "noindex, nofollow" : "index, follow, max-image-preview:large"}">
  <meta name="theme-color" content="#0A1B2C">
  <meta name="author" content="${esc(site.name)}">
  <meta name="p:domain_verify" content="3922b746c1b7a5c674f7732ad20a5c45"/>
  <meta name="application-name" content="${esc(site.name)} — ${esc(site.descriptor)}">
  <meta property="og:locale" content="${esc(site.locale)}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:site_name" content="${esc(site.name)} — ${esc(site.descriptor)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(img)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(imgAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(img)}">
  <meta name="twitter:image:alt" content="${esc(imgAlt)}">
  <link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="icon" href="/assets/favicon-192.png" sizes="192x192" type="image/png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
  <link rel="stylesheet" href="/styles/main.css?v=${ASSET_VERSION}">
  <link rel="alternate" type="application/rss+xml" title="${esc(site.name)} | Artikel" href="/rss.xml">
  ${adsConfigured() ? `<script>window.SAIL_ADS=${safeJson(site.ads)};</script>` : ""}
  ${ld}
</head>`;
}

/* ------------------------------ Header ------------------------------ */
const NAV = [
  { href: "/", label: "Beranda", key: "home" },
  {
    href: "/program/",
    label: "Kelas",
    key: "program",
    children: [
      { href: "/program/kapal-pesiar/", label: "Kru Kapal Pesiar 12 Minggu", desc: "Peta jalan 3 tahap kelas" },
      { href: "/program/bahasa-inggris-kapal-pesiar/", label: "Tahap 1: Bahasa Inggris", desc: "4 minggu · camp termasuk" },
      { href: "/program/food-beverage/", label: "Jalur F&B Service", desc: "Praktik departemen · 6 minggu" },
      { href: "/program/housekeeping/", label: "Jalur Housekeeping", desc: "Praktik departemen · 6 minggu" },
      { href: "/program/bahasa-inggris-hospitality/", label: "Marlins & Interview Sprint", desc: "2–4 minggu" },
      { href: "/program/", label: "Lihat Semua Kelas", desc: "Bandingkan durasi dan biaya" },
    ],
  },
  {
    href: "/paket-sekolah/",
    label: "Untuk Sekolah",
    key: "sekolah",
    children: [
      { href: "/paket-sekolah/", label: "Paket untuk Sekolah", desc: "Pilihan kegiatan untuk rombongan" },
      { href: "/paket-sekolah/#hotel-experience-day", label: "Hotel Experience Day", desc: "1 hari, mulai 30 siswa" },
      { href: "/paket-sekolah/#one-day-edu-trip", label: "Edu-Trip & Camp", desc: "Kampung Inggris, hotel, dan rekreasi" },
      { href: "/paket-sekolah/#kalkulator", label: "Kalkulator Estimasi", desc: "Hitung biaya per rombongan" },
      { href: "/paket-sekolah/#minta-proposal", label: "Minta Proposal", desc: "Kirim kebutuhan sekolah via WhatsApp" },
    ],
  },
  {
    href: "/biaya/",
    label: "Biaya",
    key: "biaya",
    children: [
      { href: "/biaya/", label: "Rincian Biaya", desc: "Biaya Tahap 1 dan total 12 minggu" },
      { href: "/kalkulator-biaya/", label: "Kalkulator Biaya Total", desc: "Hitung kelas plus dokumen pelaut" },
      { href: "/pendaftaran/", label: "Cek Kelayakan 1 Menit", desc: "8 pertanyaan singkat sebelum konsultasi" },
    ],
  },
  {
    href: "/blog/",
    label: "Panduan",
    key: "blog",
    children: [
      { href: "/blog/", label: "Artikel & Panduan", desc: "Jawaban untuk pertanyaan umum" },
      { href: "/checklist-dokumen-pelaut/", label: "Checklist Dokumen Pelaut", desc: "Gratis · PDF 2 halaman" },
      { href: "/template-cv-kru-kapal-pesiar/", label: "Template CV Kru Kapal Pesiar", desc: "Gratis · Word satu halaman" },
      { href: "/latihan-interview-kapal-pesiar/", label: "Lembar Latihan Interview", desc: "Gratis · PDF 30 pertanyaan" },
    ],
  },
  {
    href: "/tentang/",
    label: "Tentang",
    key: "tentang",
    children: [
      { href: "/tentang/", label: "Tentang SAIL", desc: "Profil dan cara kelas berjalan" },
      { href: "/tentang/#legalitas", label: "Legalitas & Penyelenggara", desc: "Unit LKP English Booster" },
      { href: "/#faq", label: "FAQ", desc: "Biaya, OJT, dan proses seleksi" },
      { href: "/kontak/", label: "Kontak & Lokasi", desc: "Alamat dan WhatsApp admin" },
    ],
  },
];

function header(active = "") {
  const activeKey = active === "kontak" ? "tentang" : active;
  const links = NAV.map((n) => {
    const isActive = n.key === activeKey;
    const activeAttrs = isActive ? ' class="is-active" aria-current="page"' : "";
    if (!n.children) return `<a href="${n.href}"${activeAttrs}>${n.label}</a>`;
    const menuId = `nav-menu-${n.key}`;
    const childLinks = n.children
      .map((c) => `<a href="${c.href}"><span class="nav-drop-label">${c.label}</span>${c.desc ? `<span class="nav-drop-desc">${c.desc}</span>` : ""}</a>`)
      .join("");
    return `<div class="nav-item${isActive ? " is-active" : ""}"><a href="${n.href}"${activeAttrs}>${n.label}</a><button class="nav-subtoggle" type="button" aria-expanded="false" aria-controls="${menuId}" aria-label="Buka submenu ${n.label}"><span class="nav-caret" aria-hidden="true">${icon("chevronDown")}</span></button><div class="nav-dropdown" id="${menuId}">${childLinks}</div></div>`;
  }).join("\n        ");

  return `<a class="skip-link" href="#main">Lewati ke konten utama</a>
<header class="site-header" id="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(site.name)} — ${esc(site.descriptor)}, beranda">
      ${logoMark(38)}
      <span class="brand-text"><strong>SAIL Academy Pare</strong><span class="brand-descriptor">${esc(site.descriptor)}</span></span>
    </a>
    <nav class="nav" id="primary-nav" aria-label="Navigasi utama">
        ${links}
      <a class="nav-cta${active === "pendaftaran" ? " is-active" : ""}" href="/pendaftaran/"${active === "pendaftaran" ? ' aria-current="page"' : ""}>Cek Kelayakan</a><a class="nav-wa" href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="header">${icon("whatsapp")}<span>WhatsApp</span></a>
    </nav>
    <div class="header-actions">
      <a class="btn btn-sm btn-wa header-wa" href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="header_mobile">${icon("whatsapp")}<span>WhatsApp</span></a>
      <button class="nav-toggle" type="button" aria-controls="primary-nav" aria-expanded="false" aria-label="Buka menu navigasi">
        <span class="nav-toggle-open">${icon("menu")}</span>
        <span class="nav-toggle-close">${icon("close")}</span>
      </button>
    </div>
  </div>
</header>`;
}

const SOCIAL_LABELS = {
  instagram: "Instagram",
  tiktok: "TikTok",
  facebook: "Facebook",
  youtube: "YouTube",
  threads: "Threads",
  linkedin: "LinkedIn",
  pinterest: "Pinterest",
};

const SOCIAL_HOSTS = { instagram: "instagram.com", tiktok: "tiktok.com", facebook: "facebook.com", youtube: "youtube.com", threads: "threads.", linkedin: "linkedin.com", pinterest: "pinterest." };
const SOCIAL_ORDER = ["instagram", "tiktok", "facebook", "youtube", "threads", "pinterest", "linkedin"];
function socialLinks(className = "social-link", socialMap = site.social) {
  return SOCIAL_ORDER.map((k) => [k, (socialMap || {})[k]])
    .filter(([k, v]) => {
      if (!v || !SOCIAL_HOSTS[k]) return false;
      try {
        const url = new URL(v);
        const placeholder = /(^|\/)(asas+|test|example|username)(\/|$)/i.test(url.pathname);
        return !placeholder && url.hostname.replace(/^www\./, "").includes(SOCIAL_HOSTS[k]);
      } catch { return false; }
    })
    .map(
      ([k, v]) =>
        `<a href="${esc(v)}" target="_blank" rel="noopener" aria-label="${esc(SOCIAL_LABELS[k] || k)}" class="${esc(className)}">${icon(k)}</a>`
    )
    .join("");
}

/* ------------------------------ Footer ------------------------------ */
function footer() {
  const programs = site.__programs || [];
  const programLinks = programs.length
    ? programs.map((p) => `<li><a href="/program/${p.slug}/">${esc(p.navTitle || p.title)}</a></li>`).join("")
    : `<li><a href="/program/">Semua program</a></li>`;

  const socials = socialLinks();


  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <a class="brand brand-light" href="/" aria-label="${esc(site.name)} — ${esc(site.descriptor)}, beranda">
        ${logoMark(46, "white")}
        <span class="brand-text"><strong>SAIL Academy Pare</strong><span class="brand-descriptor">${esc(site.descriptor)}</span></span>
      </a>
      <p class="footer-expansion">${esc(site.expansion)}</p>
      <p class="footer-tagline">${esc(site.tagline)}</p>
      <p class="footer-desc">Program Kru Kapal Pesiar 12 minggu: 4 minggu bahasa Inggris, 6 minggu departemen, 2 minggu interview dan dokumen. Tahap 1 berjalan 4 minggu di Pare dengan camp.</p>
      <p class="footer-legal">Unit program LKP English Booster. Izin operasional Dinas Pendidikan No. 421.9/7987/418.20/2024 untuk Kursus dan Pelatihan Bahasa Inggris; program hospitality dan kapal pesiar belum tercakup dalam izin tersebut.</p>
    </div>
    <div>
      <h2 class="footer-title">Program</h2>
      <ul class="footer-links">
        ${programLinks}
        <li><a href="/biaya/">Biaya Program</a></li>
        <li><a href="/pendaftaran/">Cek Kelayakan</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-title">Untuk Sekolah</h2>
      <ul class="footer-links">
        <li><a href="/paket-sekolah/">Paket untuk Sekolah</a></li>
        <li><a href="/paket-sekolah/#hotel-experience-day">Hotel Experience Day</a></li>
        <li><a href="/paket-sekolah/#one-day-edu-trip">Edu-Trip &amp; Camp</a></li>
        <li><a href="/paket-sekolah/#minta-proposal">Minta Proposal</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-title">Informasi</h2>
      <ul class="footer-links">
        <li><a href="/tentang/">Tentang SAIL</a></li>
        <li><a href="/tentang/#legalitas">Legalitas &amp; Penyelenggara</a></li>
        <li><a href="/biaya/">Biaya &amp; Pendaftaran</a></li>
        <li><a href="/pendaftaran/">Cek Kelayakan 1 Menit</a></li>
        <li><a href="/#faq">FAQ</a></li>
        <li><a href="/syarat-ketentuan/">Syarat &amp; Ketentuan dan Kebijakan Refund</a></li>
        <li><a href="/kebijakan-privasi/">Kebijakan Privasi</a></li>
        <li><a href="/downloads/brosur-sail-academy-pare.pdf" download>Unduh Brosur SAIL (PDF)</a></li>
        <li><a href="/downloads/flyer-sail-academy-pare.pdf" download>Unduh Flyer SAIL (PDF)</a></li>
        <li><a href="/checklist-dokumen-pelaut/">Checklist Dokumen Pelaut</a></li>
        <li><a href="/template-cv-kru-kapal-pesiar/">Template CV Kru Kapal Pesiar</a></li>
        <li><a href="/latihan-interview-kapal-pesiar/">Lembar Latihan Interview (PDF)</a></li>
        <li><a href="${esc(site.parentUrl)}" target="_blank" rel="noopener">English Booster Pare</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-title">Kontak</h2>
      <ul class="footer-contact">
        <li>${icon("mapPin")}<span>${esc(site.contact.address.street)}, ${esc(site.contact.address.city)}, ${esc(site.contact.address.region)}</span></li>
        <li>${icon("whatsapp")}<a href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="footer">${esc(site.contact.whatsappDisplay)}</a></li>
        ${site.contact.email ? `<li>${icon("mail")}<a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a></li>` : ""}
        ${site.contact.hours ? `<li>${icon("clock")}<span>${esc(site.contact.hours)}</span></li>` : ""}
        ${site.contact.mapsUrl ? `<li>${icon("mapPin")}<a href="${esc(site.contact.mapsUrl)}" target="_blank" rel="noopener">Lihat di Google Maps</a></li>` : ""}
        <li>${icon("checkCircle")}<a href="/syarat-ketentuan/">Syarat &amp; Ketentuan dan Kebijakan Refund</a></li>
      </ul>
      <div class="footer-socials" data-social-links${socials ? "" : " hidden"}>${socials}</div>
    </div>
  </div>
  <div class="container footer-bottom">
    <p>© <span data-year>2026</span> SAIL Academy Pare · Unit program LKP English Booster</p>
    <p><a href="/syarat-ketentuan/">Syarat &amp; Ketentuan</a> · <a href="/kebijakan-privasi/">Kebijakan Privasi</a>${adsConfigured() ? ` · <button type="button" class="consent-reset" data-consent-reset>Pengaturan Cookie</button>` : ""}</p>
  </div>
</footer>
${floatingWa()}
${consentBanner()}`;
}

function floatingWa() {
  return `<button class="back-to-top" type="button" aria-label="Kembali ke atas" hidden>${icon("chevronDown")}</button>
<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat WhatsApp SAIL Academy Pare" data-track="whatsapp" data-track-location="floating">
  ${icon("whatsapp")}<span>Chat Admin</span>
</a>`;
}

function consentBanner() {
  if (!adsConfigured()) return "";
  return `<div class="consent-banner" id="consent-banner" role="dialog" aria-label="Persetujuan cookie" hidden>
  <div class="container consent-inner">
    <p>Kami memakai cookie untuk analitik dan iklan (Google, Meta, TikTok, Pinterest, LinkedIn) untuk mengukur kunjungan dan hasil iklan. Baca <a href="/kebijakan-privasi/">Kebijakan Privasi</a>.</p>
    <div class="consent-actions">
      <button class="btn btn-sm btn-outline-light" type="button" data-consent="denied">Tolak</button>
      <button class="btn btn-sm btn-primary" type="button" data-consent="granted">Terima</button>
    </div>
  </div>
</div>`;
}

/* ------------------------------ Layout ------------------------------ */
function layout({
  title,
  description,
  path = "/",
  active = "",
  body = "",
  jsonLd = [],
  ogType = "website",
  image,
  imageAlt,
  noindex = false,
  bodyClass = "",
}) {
  return `${head({ title, description, path, ogType, image, imageAlt, jsonLd, noindex })}
<body${bodyClass ? ` class="${bodyClass}"` : ""}>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
<script src="/scripts/main.js?v=${ASSET_VERSION}" defer></script>
${adsConfigured() ? `<script src="/scripts/tracking.js" defer></script>` : ""}
</body>
</html>
`;
}

/* --------------------------- Components --------------------------- */
function crumbOl(items) {
  const lis = items
    .map((it, i) => {
      const last = i === items.length - 1;
      if (last || !it.href) {
        return `<li aria-current="page">${esc(it.name)}</li>`;
      }
      return `<li><a href="${it.href}">${esc(it.name)}</a></li>`;
    })
    .join("");
  return `<ol>${lis}</ol>`;
}
function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><div class="container">${crumbOl(items)}</div></nav>`;
}

function sectionHead({ eyebrow, title, lead, align = "left" }) {
  return `<div class="section-head${align === "center" ? " is-center" : ""}">
  ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
  <h2>${title}</h2>
  ${lead ? `<p class="lead">${lead}</p>` : ""}
</div>`;
}

function faqBlock(faqs, { title = "Pertanyaan yang Sering Diajukan", eyebrow = "FAQ", id = "faq" } = {}) {
  if (!faqs || !faqs.length) return "";
  const items = faqs
    .map(
      (f, i) => `<details class="faq-item"${i === 0 ? " open" : ""}>
  <summary><span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true"></span></summary>
  <div class="faq-answer"><p>${esc(f.a)}</p></div>
</details>`
    )
    .join("\n");
  return `<section class="section faq-section" id="${id}" aria-labelledby="${id}-title">
  <div class="container narrow">
    ${sectionHead({ eyebrow, title: `<span id="${id}-title">${esc(title)}</span>`, align: "center" })}
    <div class="faq-list">
${items}
    </div>
  </div>
</section>`;
}

function inlineCta() {
  return `<aside class="inline-cta">
  <div>
    <p class="inline-cta-title">Belum tahu program mana yang cocok untukmu?</p>
    <p>Chat admin dan sebutkan pendidikan terakhir, pengalaman, dan target kerjamu. Admin bantu pilihkan programnya. Konsultasi awal belum berbayar.</p>
  </div>
  <div class="inline-cta-actions">
    <a class="btn btn-wa" href="${waLink("Halo SAIL Academy Pare, saya mau konsultasi program kursus. Latar belakang saya: ")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="inline_cta">${icon("whatsapp")} Tanya via WhatsApp</a>
    <a class="btn btn-outline" href="/pendaftaran/">Cek Kelayakan</a>
  </div>
</aside>`;
}

function ctaBand({
  title = "Belum yakin harus mulai dari mana?",
  text = "Ceritakan latar belakang dan target kerjamu lewat WhatsApp. Admin akan menjelaskan program yang cocok, biayanya, dan jadwal terdekat. Konsultasi awal belum berbayar.",
  waMsg,
  primary = { href: "/pendaftaran/", label: "Cek Kelayakan 1 Menit" },
} = {}) {
  return `<section class="cta-band">
  <div class="container cta-inner">
    <div>
      <p class="eyebrow eyebrow-light">Langkah berikutnya</p>
      <h2>${esc(title)}</h2>
      <p>${esc(text)}</p>
    </div>
    <div class="cta-actions">
      <a class="btn btn-primary btn-lg" href="${primary.href}">${esc(primary.label)} ${icon("arrowRight")}</a>
      <a class="btn btn-wa btn-lg" href="${waLink(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="cta_band">${icon("whatsapp")} Tanya via WhatsApp</a>
    </div>
  </div>
</section>`;
}

function programCard(p) {
  const price = p.priceFrom ? `Rp${String(p.priceFrom).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}` : "";
  const thumb = p.thumb || p.image || "/assets/hero-kapal-pesiar-thumb.webp";
  const full = p.image || thumb;
  return `<article class="program-card">
  <a class="card-media" href="/program/${p.slug}/" aria-hidden="true" tabindex="-1"><img src="${esc(thumb)}" srcset="${esc(thumb)} 800w, ${esc(full)} 1280w" sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 400px" alt="${esc(p.imageAlt || imageAltFor(thumb, p.title))}" width="800" height="450" loading="lazy" decoding="async">${p.badge ? `<span class="program-tag card-media-tag">${esc(p.badge)}</span>` : ""}</a>
  <div class="program-card-body">
  <h3><a href="/program/${p.slug}/">${esc(p.title)}</a></h3>
  <p>${esc(p.cardDesc)}</p>
  <ul class="program-meta">
    <li>${icon("clock")} ${esc(p.metaDuration || "12 minggu")}</li>
    <li>${icon("mapPin")} ${esc(p.metaMode || "Kampung Inggris, Pare")}</li>
    ${price ? `<li>${icon("wallet")} Mulai ${esc(price)}</li>` : ""}
    ${p.cardIncludes ? `<li>${icon("checkCircle")} ${esc(p.cardIncludes)}</li>` : ""}
  </ul>
  <a class="link-arrow" href="/program/${p.slug}/">Lihat program ${icon("arrowRight")}</a>
  </div>
</article>`;
}

function articleCard(a) {
  const href = `/blog/${a.slug}/`;
  const cover = a.image
    ? `<img class="article-card-img" src="${esc(a.thumb || a.image)}" srcset="${esc(a.thumb || a.image)} 800w, ${esc(a.image)} 1280w" sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 400px" alt="${esc(a.imageAlt || imageAltFor(a.thumb || a.image, a.title))}" width="800" height="450" loading="lazy" decoding="async">`
    : `<span class="article-card-icon">${icon(a.icon || "book")}</span>`;
  return `<article class="article-card">
  <a class="article-card-media${a.image ? " has-image" : ""}" href="${href}" aria-hidden="true" tabindex="-1">
    ${cover}
  </a>
  <div class="article-card-body">
    <p class="article-card-cat">${esc(a.category || "Artikel")}</p>
    <h3><a href="${href}">${esc(a.title)}</a></h3>
    <p>${esc(a.excerpt || "")}</p>
    <p class="article-card-meta"><time datetime="${esc(a.date || a.published_at || "")}">${esc(formatDate(a.date || a.published_at))}</time> · ${esc(String(a.readingTime || 5))} menit baca</p>
  </div>
</article>`;
}

module.exports = {
  site,
  setBaseUrl,
  setNoindex,
  base,
  absoluteUrl,
  esc,
  safeJson,
  waLink,
  formatDate,
  adsConfigured,
  logoMark,
  head,
  header,
  footer,
  socialLinks,
  layout,
  breadcrumbs,
  crumbOl,
  sectionHead,
  faqBlock,
  inlineCta,
  ctaBand,
  programCard,
  articleCard,
  NAV,
};
