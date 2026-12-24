#!/usr/bin/env node
/**
 * Static site generator for Sail Academy Pare.
 * Usage: npm run build   (SITE_URL env optional)
 */
const fs = require("fs");
const path = require("path");

const site = require("./site.config.js");
const chrome = require("./lib/chrome.js");
const schema = require("./lib/schema.js");
const { icon } = require("./lib/icons.js");
const { renderMarkdown } = require("./lib/markdown.js");
const { articlePage, blogIndexPage, normalizePost } = require("./lib/blog.js");
const { programs, bySlug } = require("./src/content/programs.js");
const { articles, articleBySlug } = require("./src/content/articles/index.js");
const { pricing, rp, programPrice, priceSummary, priceMin } = require("./src/content/pricing.js");

const ROOT = __dirname;
const DIST = path.join(ROOT, "dist");
const SITE_URL = String(process.env.SITE_URL || site.siteUrl).replace(/\/+$/, "");
chrome.setBaseUrl(SITE_URL);
site.__programs = programs;
programs.forEach((p, i) => {
  p.__index = i;
  p.priceFrom = priceMin(p.slug);
});

const TODAY = "2026-12-24";

/* ------------------------------ fs helpers ------------------------------ */
function rmrf(dir) {
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
}
function write(rel, content) {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, "utf8");
}
function route(routePath, html) {
  const clean = routePath.replace(/^\/+/, "");
  const rel = routePath.endsWith("/") || routePath === "/" ? path.join(clean, "index.html") : clean;
  write(rel, html);
}
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}
function stripHeroBreadcrumb(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${chrome.crumbOl(items)}</nav>`;
}
function pageHero({ crumbs, eyebrow, h1, lead, extra = "" }) {
  return `<section class="page-hero">
  <div class="container">
    ${stripHeroBreadcrumb(crumbs)}
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
    <h1>${h1}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
    ${extra}
  </div>
</section>`;
}

/* ======================================================================
   HOME
   ====================================================================== */
const homeFaq = [
  {
    q: "Apa itu Sail Academy Pare?",
    a: "Sail Academy Pare adalah Lembaga Kursus dan Pelatihan (LKP) di Kampung Inggris Pare, Kediri, yang fokus pada pelatihan kesiapan kerja untuk industri kapal pesiar dan perhotelan.",
  },
  {
    q: "Program apa saja yang tersedia?",
    a: "Ada enam program: Kelas Kapal Pesiar, Kelas Perhotelan, Housekeeping & Cabin Service, Food & Beverage Service, Front Office, dan English for Hospitality. Semua bisa diikuti pemula.",
  },
  {
    q: "Apakah lulusan dijamin langsung bekerja?",
    a: "Tidak. Kami membekali keterampilan, bahasa Inggris, CV, dan latihan interview; keputusan seleksi ada di tangan perusahaan. Kami tidak menjanjikan 'dijamin kerja', dan sebaiknya kamu mewaspadai lembaga yang menjanjikannya.",
  },
  {
    q: "Berapa biaya kursusnya?",
    a: "Kelas Kapal Pesiar mulai Rp2.000.000 (1 bulan), Kelas Perhotelan mulai Rp1.750.000, spesialisasi mulai Rp1.500.000, dan English for Hospitality mulai Rp1.250.000. Ditambah biaya pendaftaran Rp150.000 yang gratis untuk dua angkatan pertama. Rincian semua paket ada di halaman Biaya.",
  },
  {
    q: "Apakah harus sudah bisa bahasa Inggris?",
    a: "Tidak harus mahir. Materi dimulai dari bahasa Inggris praktis yang dipakai sehari-hari di hotel dan kapal. Tersedia juga kelas English for Hospitality untuk memperkuat dasar.",
  },
  {
    q: "Di mana lokasi Sail Academy Pare?",
    a: "Di Kampung Inggris, Desa Tulungrejo, Kecamatan Pare, Kabupaten Kediri, Jawa Timur. Kawasan ini dikenal sebagai pusat kursus bahasa Inggris.",
  },
  {
    q: "Bagaimana cara mendaftar?",
    a: "Isi formulir di halaman Pendaftaran, lalu admin akan menghubungi kamu via WhatsApp dalam 1×24 jam kerja. Kamu juga bisa langsung chat admin untuk konsultasi sebelum mendaftar.",
  },
];

function heroArt() {
  return `<div class="hero-art reveal">
  <div class="hero-art-frame">
    <svg viewBox="0 0 560 480" role="img" aria-label="Ilustrasi kapal pesiar berlayar saat matahari terbenam">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0f3352"/>
          <stop offset="0.55" stop-color="#1a4c6e"/>
          <stop offset="1" stop-color="#2a6d84"/>
        </linearGradient>
        <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f6cf7e"/>
          <stop offset="1" stop-color="#e8a13c"/>
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#12405f"/>
          <stop offset="1" stop-color="#081b2e"/>
        </linearGradient>
        <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff"/>
          <stop offset="1" stop-color="#dfe9ef"/>
        </linearGradient>
      </defs>
      <rect width="560" height="480" fill="url(#sky)"/>
      <circle cx="405" cy="150" r="104" fill="#f6cf7e" opacity="0.10"/>
      <circle cx="405" cy="150" r="74" fill="#f6cf7e" opacity="0.16"/>
      <circle cx="405" cy="150" r="46" fill="url(#sun)"/>
      <g fill="#ffffff" opacity="0.12">
        <ellipse cx="120" cy="96" rx="58" ry="12"/>
        <ellipse cx="152" cy="84" rx="34" ry="10"/>
        <ellipse cx="478" cy="214" rx="46" ry="9"/>
      </g>
      <g stroke="#ffffff" stroke-opacity="0.5" stroke-width="1.6" fill="none" stroke-linecap="round">
        <path d="M64 168c8-6 16-6 24 0M92 154c6-5 13-5 19 0"/>
        <path d="M468 92c7-5 14-5 21 0M490 104c5-4 10-4 15 0"/>
      </g>
      <!-- sun reflection -->
      <g fill="#f1c36c" opacity="0.45">
        <rect x="384" y="330" width="42" height="4" rx="2"/>
        <rect x="390" y="342" width="30" height="4" rx="2"/>
        <rect x="396" y="354" width="18" height="3" rx="1.5"/>
      </g>
      <!-- sea -->
      <rect y="318" width="560" height="162" fill="url(#sea)"/>
      <g fill="none" stroke="#7fd1d6" stroke-linecap="round">
        <path d="M0 356c22 0 22-8 44-8s22 8 44 8 22-8 44-8 22 8 44 8 22-8 44-8 22 8 44 8 22-8 44-8 22 8 44 8 22-8 44-8 22 8 44 8 22-8 44-8 22 8 44 8" stroke-opacity="0.22" stroke-width="2"/>
        <path d="M0 392c22 0 22-9 44-9s22 9 44 9 22-9 44-9 22 9 44 9 22-9 44-9 22 9 44 9 22-9 44-9 22 9 44 9 22-9 44-9 22 9 44 9 22-9 44-9 22 9 44 9" stroke-opacity="0.16" stroke-width="2"/>
        <path d="M0 430c22 0 22-9 44-9s22 9 44 9 22-9 44-9 22 9 44 9 22-9 44-9 22 9 44 9 22-9 44-9 22 9 44 9 22-9 44-9 22 9 44 9 22-9 44-9 22 9 44 9" stroke-opacity="0.12" stroke-width="2"/>
      </g>
      <!-- ship -->
      <g>
        <path d="M228 196V162" stroke="#f7f4ee" stroke-width="3" stroke-linecap="round"/>
        <path d="M231 166l26 8-26 8z" fill="#e8b04b"/>
        <!-- funnel -->
        <rect x="318" y="196" width="40" height="56" rx="5" fill="#e8b04b"/>
        <rect x="318" y="208" width="40" height="10" fill="#0a1f33"/>
        <rect x="322" y="188" width="32" height="10" rx="3" fill="#f7f4ee"/>
        <!-- upper decks -->
        <rect x="196" y="222" width="132" height="26" rx="3" fill="#f2f6f8"/>
        <rect x="212" y="228" width="14" height="12" rx="2" fill="#123b5c"/>
        <rect x="232" y="228" width="14" height="12" rx="2" fill="#123b5c"/>
        <rect x="252" y="228" width="14" height="12" rx="2" fill="#123b5c"/>
        <rect x="272" y="228" width="14" height="12" rx="2" fill="#123b5c"/>
        <rect x="292" y="228" width="14" height="12" rx="2" fill="#123b5c"/>
        <rect x="172" y="246" width="250" height="30" rx="3" fill="#f7f4ee"/>
        <g fill="#16456b">
          <rect x="186" y="254" width="13" height="13" rx="2"/>
          <rect x="206" y="254" width="13" height="13" rx="2"/>
          <rect x="226" y="254" width="13" height="13" rx="2"/>
          <rect x="246" y="254" width="13" height="13" rx="2"/>
          <rect x="266" y="254" width="13" height="13" rx="2"/>
          <rect x="286" y="254" width="13" height="13" rx="2"/>
          <rect x="306" y="254" width="13" height="13" rx="2"/>
          <rect x="326" y="254" width="13" height="13" rx="2"/>
          <rect x="346" y="254" width="13" height="13" rx="2"/>
          <rect x="366" y="254" width="13" height="13" rx="2"/>
          <rect x="386" y="254" width="13" height="13" rx="2"/>
        </g>
        <rect x="148" y="274" width="304" height="34" rx="3" fill="url(#hull)"/>
        <g fill="#16456b" opacity="0.85">
          <rect x="162" y="284" width="15" height="14" rx="2"/>
          <rect x="184" y="284" width="15" height="14" rx="2"/>
          <rect x="206" y="284" width="15" height="14" rx="2"/>
          <rect x="228" y="284" width="15" height="14" rx="2"/>
          <rect x="250" y="284" width="15" height="14" rx="2"/>
          <rect x="272" y="284" width="15" height="14" rx="2"/>
          <rect x="294" y="284" width="15" height="14" rx="2"/>
          <rect x="316" y="284" width="15" height="14" rx="2"/>
          <rect x="338" y="284" width="15" height="14" rx="2"/>
          <rect x="360" y="284" width="15" height="14" rx="2"/>
          <rect x="382" y="284" width="15" height="14" rx="2"/>
          <rect x="404" y="284" width="15" height="14" rx="2"/>
        </g>
        <!-- hull -->
        <path d="M118 308h360l-26 38c-4 6-10 9-18 9H162c-8 0-14-3-18-9z" fill="#f7f4ee"/>
        <path d="M126 316h344l-4 6H130z" fill="#e8b04b"/>
        <g fill="#123b5c" opacity="0.55">
          <circle cx="164" cy="334" r="4"/>
          <circle cx="196" cy="334" r="4"/>
          <circle cx="228" cy="334" r="4"/>
          <circle cx="260" cy="334" r="4"/>
          <circle cx="292" cy="334" r="4"/>
          <circle cx="324" cy="334" r="4"/>
          <circle cx="356" cy="334" r="4"/>
          <circle cx="388" cy="334" r="4"/>
          <circle cx="420" cy="334" r="4"/>
        </g>
        <!-- bow wave -->
        <path d="M96 352c14-8 26-10 40-8M440 352c12 0 22-4 30-10" fill="none" stroke="#ffffff" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round"/>
      </g>
    </svg>
  </div>
  <div class="float-card fc-1">${icon("mapPin")}<span>Kampung Inggris, Pare<small>Kediri, Jawa Timur</small></span></div>
  <div class="float-card fc-2">${icon("message")}<span>Bimbingan sampai interview<small>CV, simulasi, persiapan dokumen</small></span></div>
</div>`;
}

function homePage() {
  const crumbs = [{ name: "Beranda" }];
  const latest = articles.slice(0, 3);
  const trust = [
    { label: "Metode", title: "Kelas kecil, banyak praktik", desc: "Materi mengikuti urutan kerja nyata di hotel dan kapal pesiar." },
    { label: "Persiapan seleksi", title: "CV dan simulasi interview", desc: "Latihan menjawab pertanyaan penguji dalam bahasa Inggris." },
    { label: "Legalitas", title: "LKP di Kampung Inggris", desc: "Beroperasi sebagai lembaga kursus dan pelatihan di Pare, Kediri." },
    { label: "Lokasi", title: "Pare, Kabupaten Kediri", desc: "Suasana belajar yang mendukung latihan bahasa Inggris setiap hari." },
  ];

  const body = `<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">LKP Kapal Pesiar &amp; Perhotelan · Kampung Inggris Pare</p>
      <h1>Kursus Kapal Pesiar &amp; Perhotelan di <em>Kampung Inggris Pare</em></h1>
      <p class="hero-lead">Pelatihan praktis untuk pemula: bahasa Inggris hospitality, housekeeping, food &amp; beverage, front office, sampai latihan interview. Siapkan karier di kapal pesiar atau hotel, dimulai dari Pare.</p>
      <div class="hero-actions">
        <a class="btn btn-wa btn-lg" href="${chrome.waLink("Halo Sail Academy Pare, saya ingin bertanya soal biaya dan jadwal kursus kapal pesiar/perhotelan.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="hero">${icon("whatsapp")} Tanya Biaya &amp; Jadwal</a>
        <a class="btn btn-outline-light btn-lg" href="/program/">Lihat Program ${icon("arrowRight")}</a>
      </div>
      <ul class="hero-points">
        <li>${icon("checkCircle")} Kelas kecil, banyak praktik</li>
        <li>${icon("checkCircle")} Untuk lulusan SMA/SMK &amp; pemula</li>
        <li>${icon("checkCircle")} Biaya transparan</li>
      </ul>
    </div>
    ${heroArt()}
  </div>
</section>

<section class="trust-strip" aria-label="Keunggulan singkat">
  <div class="container trust-grid">
    ${trust
      .map(
        (t) => `<div class="trust-item"><span class="trust-label">${chrome.esc(t.label)}</span><strong>${chrome.esc(t.title)}</strong><span class="trust-desc">${chrome.esc(t.desc)}</span></div>`
      )
      .join("\n    ")}
  </div>
</section>

<section class="section" id="program">
  <div class="container">
    <div class="section-head-row">
      <div class="section-head">
        <p class="eyebrow">Program pelatihan</p>
        <h2>Program kapal pesiar dan perhotelan</h2>
        <p class="lead">Enam program untuk pemula. Mulai dari kelas inti, lalu tambah spesialisasi atau bahasa Inggris sesuai kebutuhan.</p>
      </div>
      <a class="link-arrow" href="/program/">Semua program ${icon("arrowRight")}</a>
    </div>
    <div class="grid grid-3">
      ${programs.map((p) => chrome.programCard(p)).join("\n      ")}
    </div>
  </div>
</section>

<section class="section section-sand" id="keunggulan">
  <div class="container why-grid">
    <div>
      <p class="eyebrow">Kenapa Sail Academy Pare</p>
      <h2>Bekal yang dipakai saat melamar kerja</h2>
      <p class="lead" style="color:var(--muted)">Yang dinilai perusahaan: cara melayani tamu, bahasa Inggris praktis, penampilan, dan kesiapan interview. Keempatnya dilatih bergantian.</p>
      <ul class="why-list" style="margin-top:1.6rem">
        ${(site.highlights || [])
          .map(
            (h) => `<li class="why-item"><span class="icon-badge">${icon(h.icon)}</span><div><h3>${chrome.esc(h.title)}</h3><p>${chrome.esc(h.text)}</p></div></li>`
          )
          .join("\n        ")}
      </ul>
    </div>
    <aside class="why-panel">
      <p class="eyebrow">Cara kami mengajar</p>
      <h3>Belajar sedikit teori, banyak praktik, lalu latihan menghadapi seleksi.</h3>
      <p>Setiap program menggabungkan materi operasional, bahasa Inggris, dan simulasi kerja. Di akhir pelatihan, kamu berlatih menulis CV dan menghadapi interview.</p>
      <ul class="check-list">
        <li>${icon("checkCircle")} Praktik housekeeping, table setting, dan tray handling</li>
        <li>${icon("checkCircle")} Role play percakapan tamu dalam bahasa Inggris</li>
        <li>${icon("checkCircle")} Simulasi interview dan perbaikan CV</li>
        <li>${icon("checkCircle")} Panduan dokumen: paspor, MCU, seaman book, BST/STCW</li>
        <li>${icon("checkCircle")} Penjelasan jujur tentang peluang dan batasannya</li>
      </ul>
      ${(site.stats || []).length ? `<p class="why-note">${site.stats.map((s) => `<strong>${chrome.esc(s.value)}</strong> ${chrome.esc(s.label)}`).join(" · ")}</p>` : `<p class="why-note">Jadwal kelas mengikuti angkatan yang sedang dibuka. Tanyakan jadwal terbaru lewat WhatsApp sebelum datang.</p>`}
    </aside>
  </div>
</section>

<section class="section" id="alur">
  <div class="container">
    ${chrome.sectionHead({
      eyebrow: "Alur pelatihan",
      title: "Dari daftar sampai siap melamar",
      lead: "Lima langkah yang akan kamu lalui di Sail Academy Pare.",
      align: "center",
    })}
    <ol class="steps">
      <li class="step"><span class="step-num">1</span><h3>Konsultasi &amp; daftar</h3><p>Ceritakan latar belakang dan target kariermu. Admin membantu memilih program yang paling sesuai.</p></li>
      <li class="step"><span class="step-num">2</span><h3>Belajar keterampilan inti</h3><p>Housekeeping, F&amp;B, front office, atau bahasa Inggris hospitality, dengan porsi praktik langsung.</p></li>
      <li class="step"><span class="step-num">3</span><h3>Latihan bahasa Inggris</h3><p>Percakapan tamu, istilah operasional, dan simulasi situasi kerja sehari-hari.</p></li>
      <li class="step"><span class="step-num">4</span><h3>CV &amp; simulasi interview</h3><p>Menulis CV format cruise/hotel dan berlatih menjawab pertanyaan interview yang sering muncul.</p></li>
      <li class="step"><span class="step-num">5</span><h3>Siap melamar kerja</h3><p>Memahami alur rekrutmen resmi, dokumen, dan cara menghindari penipuan lowongan.</p></li>
    </ol>
  </div>
</section>

${(site.testimonials || []).length ? `<section class="section section-sand" id="testimoni"><div class="container">${chrome.sectionHead({ eyebrow: "Kata alumni", title: "Cerita dari mereka yang sudah melangkah", align: "center" })}<div class="grid grid-3">${site.testimonials.map((t) => `<figure class="value-card" style="margin:0"><blockquote style="margin:0 0 .8rem;font-size:.95rem">“${chrome.esc(t.quote)}”</blockquote><figcaption><strong>${chrome.esc(t.name)}</strong><br><span style="font-size:.82rem;color:var(--muted)">${chrome.esc(t.role || t.program || "")}</span></figcaption></figure>`).join("")}</div></div></section>` : ""}

<section class="section section-sand" id="artikel">
  <div class="container">
    <div class="section-head-row">
      <div class="section-head">
        <p class="eyebrow">Artikel &amp; panduan</p>
        <h2>Baca dulu sebelum mendaftar</h2>
        <p class="lead">Panduan karier, estimasi biaya hidup, dan hal yang perlu dicek sebelum memilih lembaga kursus.</p>
      </div>
      <a class="link-arrow" href="/blog/">Semua artikel ${icon("arrowRight")}</a>
    </div>
    <div class="grid grid-3">
      ${latest.map((a) => chrome.articleCard(a)).join("\n      ")}
    </div>
  </div>
</section>

${chrome.faqBlock(homeFaq, { title: "Pertanyaan yang sering diajukan", eyebrow: "FAQ", id: "faq" })}

${chrome.ctaBand({
  title: "Belum yakin harus mulai dari mana?",
  text: "Ceritakan pendidikan terakhir dan target kerjamu. Admin akan menunjukkan program yang paling masuk akal untuk diambil lebih dulu.",
  waMsg: "Halo Sail Academy Pare, saya ingin tanya program kursus kapal pesiar/perhotelan.",
})}`;

  return chrome.layout({
    title: "Kursus Kapal Pesiar & Perhotelan di Pare | Sail Academy",
    description:
      "LKP kapal pesiar & perhotelan di Kampung Inggris Pare. Pelatihan crew kapal pesiar, housekeeping, F&B, front office, dan English for hospitality.",
    path: "/",
    active: "home",
    jsonLd: [schema.organization(), schema.website(), schema.faqPage(homeFaq)],
    body,
    bodyClass: "page-home",
  });
}

/* ======================================================================
   PROGRAM INDEX + DETAIL
   ====================================================================== */
function programIndexPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Program" },
  ];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Program pelatihan",
    h1: "Program Kursus Kapal Pesiar &amp; Perhotelan",
    lead: "Enam program untuk pemula: dua kelas inti (Kapal Pesiar dan Perhotelan), tiga spesialisasi departemen, dan satu kelas bahasa Inggris.",
  })}
<section class="section">
  <div class="container">
    <div class="grid grid-3">
      ${programs.map((p) => chrome.programCard(p)).join("\n      ")}
    </div>
  </div>
</section>
<section class="section section-sand">
  <div class="container narrow">
    ${chrome.sectionHead({ eyebrow: "Bingung memilih?", title: "Cara memilih program", lead: "Tidak ada satu program yang cocok untuk semua orang. Mulailah dari tujuan kerjamu.", align: "center" })}
    <div class="grid grid-2">
      <div class="info-card"><h3>Ingin kerja di kapal pesiar</h3><p>Mulai dari <a href="/program/kapal-pesiar/">Kelas Kapal Pesiar</a>. Jika bahasa Inggris masih dasar, ambil <a href="/program/bahasa-inggris-hospitality/">English for Hospitality</a> lebih dulu atau gabungkan.</p></div>
      <div class="info-card"><h3>Ingin kerja di hotel</h3><p>Ambil <a href="/program/perhotelan/">Kelas Perhotelan</a> untuk gambaran semua departemen, lalu perdalam satu spesialisasi: <a href="/program/housekeeping/">housekeeping</a>, <a href="/program/food-beverage/">F&amp;B</a>, atau <a href="/program/front-office/">front office</a>.</p></div>
      <div class="info-card"><h3>Belum yakin?</h3><p>Chat admin via WhatsApp. Ceritakan pendidikan terakhir, pengalaman, dan target kerjamu, nanti kami sarankan program yang sesuai.</p></div>
      <div class="info-card"><h3>Ingin tahu biaya dulu?</h3><p>Lihat <a href="/biaya/">rincian komponen biaya</a> dan perkiraan biaya hidup di Pare di <a href="/blog/biaya-hidup-di-kampung-inggris-pare/">artikel ini</a>.</p></div>
    </div>
  </div>
</section>
${chrome.ctaBand({ waMsg: "Halo Sail Academy Pare, saya bingung memilih program. Bisa bantu rekomendasi?" })}`;

  return chrome.layout({
    title: "Program Kursus Kapal Pesiar & Perhotelan | Sail Academy Pare",
    description:
      "Pilih program di Sail Academy Pare: Kelas Kapal Pesiar, Perhotelan, Housekeeping, Food & Beverage, Front Office, dan English for Hospitality di Kampung Inggris Pare.",
    path: "/program/",
    active: "program",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

function programPage(p) {
  const path = `/program/${p.slug}/`;
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Program", href: "/program/" },
    { name: p.navTitle || p.title },
  ];

  const priceList = programPrice(p.slug);
  const factItems = priceList.length
    ? [{ icon: "wallet", label: "Biaya", value: "Mulai " + rp(priceMin(p.slug)) + " (" + priceList[0].duration + ")" }, ...p.facts]
    : p.facts;
  const facts = factItems
    .map((f) => `<li>${icon(f.icon)}<div><strong>${chrome.esc(f.label)}</strong>${chrome.esc(f.value)}</div></li>`)
    .join("\n        ");

  const body = `<section class="page-hero">
  <div class="container">
    ${stripHeroBreadcrumb(crumbs)}
    <div class="program-hero">
      <div class="program-hero-copy">
        <p class="eyebrow">${chrome.esc(p.eyebrow)}</p>
        <h1>${chrome.esc(p.h1)}</h1>
        <p class="lead">${chrome.esc(p.lead)}</p>
        <div class="program-hero-actions">
          <a class="btn btn-wa btn-lg" href="${chrome.waLink(p.waMsg)}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="program_hero">${icon("whatsapp")} Tanya Biaya &amp; Jadwal</a>
          <a class="btn btn-primary btn-lg" href="/pendaftaran/?program=${p.slug}">Daftar Program Ini ${icon("arrowRight")}</a>
        </div>
      </div>
      <aside class="facts-card" aria-label="Ringkasan program">
        <h2>Ringkasan program</h2>
        <ul class="fact-list">
        ${facts}
        </ul>
        <a class="btn btn-outline btn-block" href="/biaya/">Lihat rincian biaya</a>
        <p class="facts-note">Admin membalas maks. 1×24 jam kerja</p>
      </aside>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div>
      <p class="eyebrow">Tentang program</p>
      <h2>${chrome.esc(p.title)} di Sail Academy Pare</h2>
      ${p.intro.map((t) => `<p>${chrome.esc(t)}</p>`).join("\n      ")}
    </div>
    <div class="info-card">
      <h3>Cocok untuk siapa?</h3>
      <ul class="check-list dark">
        ${p.audience.map((a) => `<li>${icon("checkCircle")}<span>${chrome.esc(a)}</span></li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</section>

<section class="section section-sand">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Materi pelatihan", title: "Apa yang akan kamu pelajari", lead: "Materi disampaikan bertahap: pengenalan, praktik, lalu simulasi kerja dan persiapan seleksi." })}
    <div class="module-grid">
      ${p.modules
        .map((m) => `<article class="module-card"><span class="icon-badge">${icon(m.icon)}</span><h3>${chrome.esc(m.title)}</h3><p>${chrome.esc(m.desc)}</p></article>`)
        .join("\n      ")}
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Prospek karier", title: "Posisi yang bisa kamu lamar", lead: "Setelah menyelesaikan program, kamu bisa melamar posisi entry-level berikut. Jenjang promosi biasanya dimulai setelah satu kontrak atau satu tahun pengalaman." })}
    <div class="career-grid">
      ${p.careers.map((c) => `<div class="career-item">${icon("briefcase")}<div><strong>${chrome.esc(c.title)}</strong><span>${chrome.esc(c.desc)}</span></div></div>`).join("\n      ")}
    </div>
    <p style="margin-top:1.4rem;font-size:.92rem;color:var(--muted)">Ingin tahu kisaran penghasilannya? Baca <a href="/blog/gaji-crew-kapal-pesiar/">gaji crew kapal pesiar per posisi</a> dan <a href="/blog/prospek-kerja-perhotelan/">prospek kerja perhotelan</a>.</p>
  </div>
</section>

<section class="section-tight section-sand">
  <div class="container">
    <div class="inline-cta" style="margin:0">
      <div>
        <p class="inline-cta-title">Biaya ${chrome.esc(p.title)}</p>
        <p>${priceList.length ? priceList.map((x) => `${chrome.esc(x.duration)}: <strong>${rp(x.price)}</strong>`).join(" · ") + `. Ditambah biaya pendaftaran ${rp(pricing.registration)}, gratis untuk dua angkatan pertama.` : "Lihat rincian paket di halaman Biaya."}</p>
      </div>
      <div class="inline-cta-actions">
        <a class="btn btn-primary" href="/biaya/">Lihat Semua Paket</a>
        <a class="btn btn-wa" href="${chrome.waLink(p.waMsg)}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="program_biaya">${icon("whatsapp")} Tanya via WhatsApp</a>
      </div>
    </div>
  </div>
</section>

${chrome.faqBlock(p.faq, { eyebrow: "FAQ", title: "Pertanyaan seputar " + p.title, id: "faq" })}

<section class="section section-sand">
  <div class="container">
    <div class="section-head-row">
      <div class="section-head">
        <p class="eyebrow">Baca juga</p>
        <h2>Artikel yang relevan</h2>
      </div>
      <a class="link-arrow" href="/blog/">Semua artikel ${icon("arrowRight")}</a>
    </div>
    <div class="grid grid-3">
      ${p.related
        .map((slug) => articleBySlug(slug) || bySlug(slug))
        .filter(Boolean)
        .map((item) => (item.excerpt ? chrome.articleCard(item) : chrome.programCard(item)))
        .join("\n      ")}
    </div>
  </div>
</section>

${chrome.ctaBand({
  title: "Tertarik dengan " + p.title + "?",
  text: "Tanyakan jadwal, biaya, dan apakah program ini cocok dengan latar belakangmu. Admin akan menjawab apa adanya.",
  waMsg: p.waMsg,
  primary: { href: "/pendaftaran/?program=" + p.slug, label: "Daftar Sekarang" },
})}`;

  return chrome.layout({
    title: p.metaTitle,
    description: p.metaDescription,
    path,
    active: "program",
    jsonLd: [schema.organization(), schema.course(p, path), schema.breadcrumb(crumbs), schema.faqPage(p.faq)],
    body,
  });
}

/* ======================================================================
   BIAYA
   ====================================================================== */
const biayaFaq = [
  {
    q: "Berapa biaya kursus kapal pesiar di Sail Academy Pare?",
    a: "Kelas Kapal Pesiar: 1 bulan Rp2.000.000, 2 bulan Rp3.600.000, 3 bulan Rp5.000.000. Ditambah biaya pendaftaran Rp150.000 yang gratis untuk dua angkatan pertama. Kelas Perhotelan mulai Rp1.750.000, spesialisasi mulai Rp1.500.000, dan English for Hospitality mulai Rp1.250.000.",
  },
  {
    q: "Apakah biaya sudah termasuk akomodasi?",
    a: "Belum. Kos tidak termasuk dalam biaya kursus; kami membantu mengarahkan ke kos mitra di sekitar Pare dengan kisaran Rp500.000–700.000 per bulan. Modul, sertifikat, praktik, dan latihan interview sudah termasuk.",
  },
  {
    q: "Apakah bisa mencicil pembayaran?",
    a: "Bisa. Cukup DP 30% saat mendaftar untuk mengunci kursi, lalu pelunasan paling lambat hari pertama kelas. Kalau melunasi di awal, ada potongan Rp200.000.",
  },
  {
    q: "Apakah ada potongan harga?",
    a: "Ada. Lunas di awal potong Rp200.000; harga perkenalan batch 1–2 potong 25% dengan syarat bersedia memberi masukan atau testimoni jujur; referral Rp250.000; alumni potong 15% untuk kelas berikutnya.",
  },
  {
    q: "Bagaimana jika saya batal mendaftar?",
    a: "Kalau batal sebelum kelas dimulai, biaya pelatihan dikembalikan penuh. Biaya pendaftaran Rp150.000 tidak dapat dikembalikan. Setelah kelas berjalan, biaya pelatihan tidak dapat dikembalikan.",
  },
  {
    q: "Apakah ada biaya untuk dokumen seperti paspor, MCU, atau seaman book?",
    a: "Dokumen pelaut dan paspor diurus melalui instansi resmi dan biayanya terpisah dari biaya kursus. Kami membantu menjelaskan alur dan perkiraan urutannya agar kamu siap.",
  },
];

function biayaPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Biaya" },
  ];
  const coreRows = programs
    .slice(0, 2)
    .map((p) => {
      const list = programPrice(p.slug);
      return `<tr><th scope="row"><a href="/program/${p.slug}/">${chrome.esc(p.title)}</a></th>${list
        .map((x) => `<td>${rp(x.price)}</td>`)
        .join("")}</tr>`;
    })
    .join("\n          ");
  const specRows = programs
    .slice(2)
    .map((p) => {
      const list = programPrice(p.slug);
      return `<tr><th scope="row"><a href="/program/${p.slug}/">${chrome.esc(p.title)}</a></th>${list
        .map((x) => `<td>${rp(x.price)}</td>`)
        .join("")}</tr>`;
    })
    .join("\n          ");

  const body = `${pageHero({
    crumbs,
    eyebrow: "Biaya & paket",
    h1: "Biaya Kursus Kapal Pesiar &amp; Perhotelan di Pare",
    lead: `Harga paket per ${pricing.updated}. Biaya pendaftaran ${rp(pricing.registration)}, gratis untuk dua angkatan pertama. Kos tidak termasuk; kost lewat mitra Rp500.000–700.000 per bulan.`,
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <h2>Paket program inti</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Program</th><th scope="col">1 bulan</th><th scope="col">2 bulan</th><th scope="col">3 bulan</th></tr></thead>
        <tbody>
          ${coreRows}
        </tbody>
      </table></div>

      <h2>Spesialisasi &amp; bahasa Inggris</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Program</th><th scope="col">1 bulan</th><th scope="col">2 bulan</th></tr></thead>
        <tbody>
          ${specRows}
        </tbody>
      </table></div>

      <h2>Paket kombinasi</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Paket</th><th scope="col">Isi</th><th scope="col">Harga</th><th scope="col">Hemat</th></tr></thead>
        <tbody>
          ${pricing.bundles
            .map(
              (b) =>
                `<tr><th scope="row">${chrome.esc(b.name)}</th><td>${chrome.esc(b.content)}</td><td>${rp(b.price)}</td><td>${rp(b.save)}</td></tr>`
            )
            .join("\n          ")}
        </tbody>
      </table></div>

      <h2>Yang sudah termasuk</h2>
      <ul>
        ${pricing.included.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>

      <h2>Biaya opsional</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Item</th><th scope="col">Biaya</th><th scope="col">Catatan</th></tr></thead>
        <tbody>
          ${pricing.optional
            .map((o) => `<tr><th scope="row">${chrome.esc(o.item)}</th><td>${chrome.esc(o.price)}</td><td>${chrome.esc(o.note)}</td></tr>`)
            .join("\n          ")}
        </tbody>
      </table></div>

      <h2>Yang tidak termasuk</h2>
      <ul>
        ${pricing.notIncluded.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>

      <h2>Pembayaran</h2>
      <ul>
        ${pricing.terms.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>

      <h2>Promo &amp; potongan</h2>
      <ul>
        ${pricing.promos.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>

      <h2>Perkiraan biaya hidup di Pare</h2>
      <p>Selain biaya kursus, siapkan anggaran untuk hidup selama di Pare. Secara umum, biaya hidup bulanan (kost, makan, transport, laundry, pulsa) berkisar <strong>Rp1,2–2,5 juta</strong> tergantung pilihan tempat dan gaya hidup. Rinciannya bisa dibaca di <a href="/blog/biaya-hidup-di-kampung-inggris-pare/">artikel biaya hidup di Kampung Inggris Pare</a>.</p>

      <blockquote class="callout"><p><strong>Tips:</strong> Jangan memilih lembaga hanya karena harga paling murah. Bandingkan kurikulum, jam praktik, kualitas pengajar, dan kejujuran informasi. Baca panduan <a href="/blog/memilih-lembaga-kursus-kapal-pesiar/">cara memilih lembaga kursus kapal pesiar yang terpercaya</a>.</p></blockquote>
    </div>
    <div class="inline-cta" style="margin-top:2rem">
      <div>
        <p class="inline-cta-title">Tanya paket yang cocok</p>
        <p>Sebutkan program dan durasi yang kamu incar. Admin akan mengonfirmasi ketersediaan kursi, jadwal batch, dan total biaya.</p>
      </div>
      <div class="inline-cta-actions">
        <a class="btn btn-wa" href="${chrome.waLink("Halo Sail Academy Pare, saya ingin tanya paket kursus. Program yang diminati: ")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="biaya_cta">${icon("whatsapp")} Tanya via WhatsApp</a>
        <a class="btn btn-outline" href="/pendaftaran/">Isi Formulir</a>
      </div>
    </div>
  </div>
</section>
${chrome.faqBlock(biayaFaq, { eyebrow: "FAQ biaya", title: "Pertanyaan seputar biaya", id: "faq" })}
${chrome.ctaBand({ waMsg: "Halo Sail Academy Pare, saya ingin tanya biaya kursus." })}`;

  return chrome.layout({
    title: "Biaya Kursus Kapal Pesiar & Perhotelan di Pare | Sail Academy",
    description:
      "Biaya kursus kapal pesiar di Sail Academy Pare mulai Rp2.000.000 dan perhotelan mulai Rp1.750.000. Lihat paket 1–3 bulan, biaya pendaftaran, dan fasilitasnya.",
    path: "/biaya/",
    active: "biaya",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(biayaFaq)],
    body,
  });
}

/* ======================================================================
   TENTANG
   ====================================================================== */
function tentangPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Tentang" },
  ];
  const values = [
    { icon: "target", title: "Jujur tentang peluang", text: "Kami tidak menjanjikan jaminan kerja. Kami menjelaskan apa yang bisa dibantu dan apa yang harus kamu usahakan sendiri." },
    { icon: "book", title: "Praktik lebih banyak", text: "Materi dirancang agar kamu benar-benar bisa melakukan pekerjaan: merapikan kamar, menyiapkan meja, melayani tamu, dan berbahasa Inggris." },
    { icon: "wallet", title: "Biaya transparan", text: "Komponen biaya dijelaskan di awal, tanpa biaya tersembunyi. Kamu tahu persis apa yang dibayar." },
  ];

  const body = `${pageHero({
    crumbs,
    eyebrow: "Tentang kami",
    h1: "Lembaga Kursus Kapal Pesiar &amp; Perhotelan di Kampung Inggris Pare",
    lead: "Sail Academy Pare adalah Lembaga Kursus dan Pelatihan (LKP) yang membantu pemula menyiapkan diri bekerja di industri kapal pesiar dan perhotelan.",
  })}
<section class="section section-white">
  <div class="container about-grid">
    <div class="prose">
      <h2>Berawal dari satu pertanyaan sederhana</h2>
      <p>Banyak orang di sekitar Pare dan daerah lain ingin bekerja di kapal pesiar atau hotel, tetapi belum tahu harus mulai dari mana. Informasi berserakan, biaya tidak jelas, dan masih ada saja yang tertipu janji “dijamin berangkat”.</p>
      <p>Sail Academy Pare berdiri untuk mengisi kekosongan itu: pelatihan keterampilan hospitality, bahasa Inggris praktis, dan bimbingan karier yang jujur, di lingkungan belajar Kampung Inggris.</p>
      <h2>Sebagai lembaga baru, kami memilih transparan</h2>
      <p>Kami tidak mengklaim alumni yang belum ada atau mitra yang belum terjalin. Yang kami tawarkan adalah kurikulum yang dirancang mengikuti kebutuhan industri, pengajar yang memahami praktik lapangan, dan informasi yang apa adanya.</p>
      <p>Ke depan kami akan menambah program, menjalin kerja sama dengan industri, dan mendokumentasikan hasil peserta. Sampai itu terjadi, kami tidak akan mengklaim apa pun yang belum bisa ditunjukkan.</p>
      <h2>Cara kami mengajar</h2>
      <p>Setiap kelas menggabungkan tiga hal: keterampilan operasional, bahasa Inggris yang dipakai sehari-hari, dan kesiapan menghadapi seleksi kerja. Peserta berlatih melalui simulasi, role play, dan praktik langsung, lalu mendapat umpan balik atas CV dan penampilan saat interview.</p>
    </div>
    <aside class="form-aside">
      <div class="legal-box">
        <h3>Legalitas &amp; identitas</h3>
        <p>${chrome.esc(site.permit.label)}${site.permit.number ? ` dengan Nomor Izin ${chrome.esc(site.permit.number)}` : ""}.</p>
        <p>Dokumen legalitas dapat ditunjukkan saat kunjungan ke kantor. Jika kamu membutuhkan salinan untuk keperluan verifikasi, silakan <a href="/kontak/">hubungi kami</a>.</p>
      </div>
      <div class="info-card">
        <h3>Informasi singkat</h3>
        <ul class="check-list dark">
          <li>${icon("mapPin")}<span>${chrome.esc(site.contact.address.street)}, ${chrome.esc(site.contact.address.city)}, ${chrome.esc(site.contact.address.region)}</span></li>
          <li>${icon("clock")}<span>${chrome.esc(site.contact.hours)}</span></li>
          <li>${icon("users")}<span>Kelas kecil untuk pemula</span></li>
          <li>${icon("file")}<span>Sertifikat pelatihan lembaga</span></li>
        </ul>
      </div>
      <div class="info-card">
        <h3>Program</h3>
        <ul class="check-list dark">
          ${programs.map((p) => `<li>${icon("checkCircle")}<span><a href="/program/${p.slug}/">${chrome.esc(p.title)}</a></span></li>`).join("\n          ")}
        </ul>
      </div>
    </aside>
  </div>
</section>
<section class="section section-sand">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Prinsip kami", title: "Tiga hal yang selalu kami pegang", align: "center" })}
    <div class="value-grid">
      ${values.map((v) => `<div class="value-card"><span class="icon-badge">${icon(v.icon)}</span><h3>${chrome.esc(v.title)}</h3><p>${chrome.esc(v.text)}</p></div>`).join("\n      ")}
    </div>
  </div>
</section>
${chrome.ctaBand({ title: "Ingin melihat langsung suasana belajar?", text: "Silakan datang ke lokasi kami di Kampung Inggris Pare, atau hubungi admin untuk membuat janji terlebih dahulu.", waMsg: "Halo Sail Academy Pare, saya ingin berkunjung ke lokasi." })}`;

  return chrome.layout({
    title: "Tentang Sail Academy Pare | LKP Kapal Pesiar & Perhotelan",
    description:
      "Sail Academy Pare adalah LKP kapal pesiar dan perhotelan di Kampung Inggris Pare, Kediri. Kenali cara kami mengajar, prinsip, dan legalitas lembaga.",
    path: "/tentang/",
    active: "tentang",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

/* ======================================================================
   KONTAK
   ====================================================================== */
function kontakPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Kontak" },
  ];
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.contact.mapsQuery)}&output=embed`;
  const socialRow = chrome.socialLinks("social-link");
  const body = `${pageHero({
    crumbs,
    eyebrow: "Kontak & lokasi",
    h1: "Hubungi Sail Academy Pare",
    lead: "Ada pertanyaan tentang program, biaya, atau jadwal? Chat WhatsApp untuk respons tercepat, atau kirim email. Kamu juga bisa datang langsung ke lokasi kami.",
  })}
<section class="section section-white">
  <div class="container contact-grid">
    <div>
      <p class="eyebrow">Kontak langsung</p>
      <h2>Chat, email, atau datang langsung</h2>
      <ul class="contact-list" style="margin-top:1.2rem">
        <li>${icon("whatsapp")}<div><strong>WhatsApp</strong><a href="${chrome.waLink()}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kontak">${chrome.esc(site.contact.whatsappDisplay)}</a><br><span style="font-size:.84rem;color:var(--muted)">Respons tercepat pada jam kerja</span></div></li>
        <li>${icon("mail")}<div><strong>Email</strong><a href="mailto:${chrome.esc(site.contact.email)}">${chrome.esc(site.contact.email)}</a></div></li>
        <li>${icon("mapPin")}<div><strong>Alamat</strong>${chrome.esc(site.contact.address.street)}, ${chrome.esc(site.contact.address.city)}, ${chrome.esc(site.contact.address.region)} ${chrome.esc(site.contact.address.postalCode)}</div></li>
        <li>${icon("clock")}<div><strong>Jam operasional</strong>${chrome.esc(site.contact.hours)}</div></li>
      </ul>
      <div class="contact-social" data-contact-social${socialRow ? "" : " hidden"}>
        <p class="eyebrow">Media sosial</p>
        <div class="social-row" data-social-links${socialRow ? "" : " hidden"}>${socialRow}</div>
      </div>
      <div class="hero-actions" style="margin-top:1.5rem">
        <a class="btn btn-wa" href="${chrome.waLink("Halo Sail Academy Pare, saya ingin bertanya.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kontak_btn">${icon("whatsapp")} Chat WhatsApp</a>
        <a class="btn btn-outline" href="/pendaftaran/">Isi Formulir Pendaftaran</a>
      </div>
      <div class="info-card" style="margin-top:1.5rem">
        <h3>Cara menuju lokasi</h3>
        <p>Kami berada di kawasan Kampung Inggris, Kecamatan Pare, Kabupaten Kediri. Dari pusat Kota Kediri atau stasiun, perjalanan ke Pare biasanya memakan waktu sekitar 30–45 menit dengan kendaraan. Gunakan tombol peta di samping untuk navigasi langsung.</p>
      </div>
    </div>
    <div class="map-wrap">
      <iframe src="${mapSrc}" title="Peta lokasi Kampung Inggris Pare, Kediri" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  </div>
</section>
${chrome.ctaBand({ title: "Mau tanya dulu sebelum mendaftar?", text: "Silakan. Ceritakan latar belakang dan target kerjamu, admin akan menjelaskan program yang cocok, biayanya, dan jadwalnya.", waMsg: "Halo Sail Academy Pare, saya ingin bertanya sebelum mendaftar." })}`;

  return chrome.layout({
    title: "Kontak & Lokasi | Sail Academy Pare, Kampung Inggris Kediri",
    description:
      "Hubungi Sail Academy Pare di Kampung Inggris, Pare, Kediri. Chat WhatsApp untuk tanya program kapal pesiar dan perhotelan, atau lihat peta lokasi.",
    path: "/kontak/",
    active: "kontak",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

/* ======================================================================
   PENDAFTARAN
   ====================================================================== */
function pendaftaranPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Pendaftaran" },
  ];
  const options = programs
    .map((p) => `<option value="${p.slug}">${chrome.esc(p.title)}</option>`)
    .join("\n            ");
  const body = `${pageHero({
    crumbs,
    eyebrow: "Pendaftaran",
    h1: "Formulir Pendaftaran Kursus",
    lead: "Isi data di bawah ini. Admin akan menghubungi kamu via WhatsApp maksimal 1×24 jam kerja untuk konfirmasi jadwal, biaya, dan langkah berikutnya. Belum ada pembayaran di tahap ini.",
  })}
<section class="section section-white">
  <div class="container contact-grid">
    <form class="form-card" id="registration-form" novalidate>
      <div class="form-grid">
        <div class="field field-full">
          <label for="reg-name">Nama lengkap <span class="req">*</span></label>
          <input id="reg-name" name="name" type="text" autocomplete="name" placeholder="Contoh: Aulia Rahma" maxlength="80" required>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="reg-wa">Nomor WhatsApp <span class="req">*</span></label>
          <input id="reg-wa" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" placeholder="0812 3456 7890" maxlength="20" required>
          <span class="error-msg"></span>
        </div>
        <div class="field">
          <label for="reg-email">Email <span style="font-weight:500;color:var(--muted)">(opsional)</span></label>
          <input id="reg-email" name="email" type="email" autocomplete="email" placeholder="nama@email.com" maxlength="120">
          <span class="error-msg"></span>
        </div>
        <div class="field field-full">
          <label for="reg-program">Program yang diminati <span class="req">*</span></label>
          <select id="reg-program" name="program" required>
            <option value="">Pilih program</option>
            ${options}
            <option value="konsultasi">Belum yakin, ingin konsultasi dulu</option>
          </select>
          <span class="error-msg"></span>
        </div>
        <div class="field field-full">
          <label for="reg-message">Ceritakan singkat latar belakangmu <span style="font-weight:500;color:var(--muted)">(opsional)</span></label>
          <textarea id="reg-message" name="message" maxlength="1000" placeholder="Contoh: lulusan SMK 2025, belum punya pengalaman kerja, ingin kerja di kapal pesiar, bahasa Inggris masih dasar."></textarea>
          <small>Maksimal 1000 karakter. Info ini membantu admin memberi rekomendasi yang tepat.</small>
          <span class="error-msg"></span>
        </div>
        <div class="field field-full">
          <label class="consent-check" for="reg-consent">
            <input id="reg-consent" name="consent" type="checkbox" required>
            <span>Saya setuju data ini disimpan dan digunakan untuk menghubungi saya terkait pendaftaran kursus, sesuai <a href="/kebijakan-privasi/">Kebijakan Privasi</a>.</span>
          </label>
          <span class="error-msg"></span>
        </div>
        <div class="honeypot" aria-hidden="true">
          <label for="reg-website">Website</label>
          <input id="reg-website" name="website" type="text" tabindex="-1" autocomplete="off">
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary btn-lg" type="submit">Kirim Pendaftaran ${icon("arrowRight")}</button>
        <a class="btn btn-wa btn-lg" href="${chrome.waLink("Halo Sail Academy Pare, saya ingin mendaftar kursus.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="pendaftaran">${icon("whatsapp")} Daftar via WhatsApp</a>
      </div>
      <div class="form-status" id="form-status" role="status" aria-live="polite"></div>
      <p style="margin:1rem 0 0;font-size:.8rem;color:var(--muted)">Dengan mengirim formulir, kamu akan dihubungi admin via WhatsApp. Kami tidak membagikan datamu ke pihak lain.</p>
    </form>
    <aside class="form-aside">
      <div class="info-card">
        <h3>Setelah kamu mengirim</h3>
        <ol style="margin:0;padding-left:1.1em;font-size:.9rem;color:var(--muted)">
          <li>Data masuk ke sistem kami dan hanya bisa dilihat admin.</li>
          <li>Admin menghubungi via WhatsApp maksimal 1×24 jam kerja.</li>
          <li>Kamu mendapat info jadwal, biaya, dan langkah berikutnya.</li>
          <li>Belum ada pembayaran apa pun di tahap ini.</li>
        </ol>
      </div>
      <div class="info-card">
        <h3>Butuh jawaban cepat?</h3>
        <p>Chat admin langsung via WhatsApp. Sertakan program yang diminati agar admin bisa menjawab lebih spesifik.</p>
        <a class="btn btn-wa btn-block" href="${chrome.waLink("Halo Sail Academy Pare, saya ingin bertanya tentang pendaftaran.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="pendaftaran_aside">${icon("whatsapp")} Chat Admin</a>
      </div>
      <div class="info-card">
        <h3>Biaya &amp; program</h3>
        <p>Ingin melihat rincian biaya atau membandingkan program terlebih dahulu?</p>
        <p style="margin-bottom:0"><a href="/biaya/">Lihat rincian biaya →</a><br><a href="/program/">Lihat semua program →</a></p>
      </div>
    </aside>
  </div>
</section>`;

  return chrome.layout({
    title: "Pendaftaran Kursus Kapal Pesiar & Perhotelan | Sail Academy",
    description:
      "Daftar kursus kapal pesiar dan perhotelan di Sail Academy Pare. Isi formulir, admin menghubungi via WhatsApp maksimal 1×24 jam kerja.",
    path: "/pendaftaran/",
    active: "pendaftaran",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

/* ======================================================================
   KEBIJAKAN PRIVASI
   ====================================================================== */
function privacyPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Kebijakan Privasi" },
  ];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Legal",
    h1: "Kebijakan Privasi",
    lead: "Kebijakan ini menjelaskan data apa yang kami kumpulkan, bagaimana data digunakan, dan hak kamu atas data tersebut.",
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <p><em>Terakhir diperbarui: 24 Desember 2026</em></p>
      <h2>1. Data yang kami kumpulkan</h2>
      <p>Saat kamu mengisi formulir pendaftaran, kami mengumpulkan: nama lengkap, nomor WhatsApp, alamat email (opsional), program yang diminati, dan pesan yang kamu tulis. Kami juga mencatat informasi atribusi seperti sumber kunjungan (UTM), halaman asal, dan perujuk (referrer) untuk memahami efektivitas informasi yang kami sampaikan.</p>
      <h2>2. Cara kami menggunakan data</h2>
      <ul>
        <li>Menghubungi kamu terkait pendaftaran, jadwal, biaya, dan informasi program.</li>
        <li>Mengelola dan menindaklanjuti permintaan konsultasi.</li>
        <li>Menyusun laporan statistik agregat tentang efektivitas kanal informasi, tanpa mengidentifikasi individu.</li>
      </ul>
      <p>Kami tidak menjual atau menyewakan data pribadimu kepada pihak ketiga.</p>
      <h2>3. Dasar hukum</h2>
      <p>Pengolahan data dilakukan berdasarkan persetujuan yang kamu berikan saat mengirim formulir dan ketentuan yang berlaku, termasuk Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.</p>
      <h2>4. Cookie, analitik, dan piksel iklan</h2>
      <p>Kami dapat menggunakan cookie dan teknologi pelacakan dari layanan berikut untuk mengukur performa situs dan menampilkan informasi yang lebih relevan:</p>
      <ul>
        <li><strong>Google</strong> (Analytics dan Google Ads): mengukur kunjungan dan konversi.</li>
        <li><strong>Meta</strong> (Facebook dan Instagram): mengukur efektivitas iklan dan menampilkan iklan yang relevan.</li>
        <li><strong>TikTok</strong>: mengukur efektivitas iklan dan konten.</li>
        <li><strong>Pinterest</strong>: mengukur efektivitas iklan dan rekomendasi konten.</li>
        <li><strong>LinkedIn</strong>: mengukur efektivitas iklan dan konversi.</li>
      </ul>
      <p>Pelacakan iklan dan analitik hanya aktif setelah kamu menekan tombol <strong>Terima</strong> pada banner persetujuan cookie. Jika kamu menolak, piksel tidak dimuat. Kamu dapat mengubah pilihan kapan saja melalui tautan <strong>Pengaturan Cookie</strong> di bagian bawah halaman.</p>
      <h2>5. Berapa lama data disimpan</h2>
      <p>Data pendaftaran disimpan selama diperlukan untuk menindaklanjuti permintaan dan memenuhi kewajiban administrasi lembaga. Kamu dapat meminta penghapusan data kapan saja.</p>
      <h2>6. Hak kamu</h2>
      <ul>
        <li>Meminta informasi tentang data pribadi yang kami simpan.</li>
        <li>Meminta perbaikan data yang tidak akurat.</li>
        <li>Meminta penghapusan data pribadimu.</li>
        <li>Menarik persetujuan pemrosesan data.</li>
      </ul>
      <h2>7. Keamanan data</h2>
      <p>Akses ke data pendaftaran dibatasi hanya untuk admin yang berwenang dan dilindungi dengan autentikasi. Data disimpan pada layanan cloud yang kami gunakan untuk operasional situs.</p>
      <h2>8. Hubungi kami</h2>
      <p>Untuk pertanyaan atau permintaan terkait data pribadi, hubungi kami melalui <a href="/kontak/">halaman Kontak</a> atau email <a href="mailto:${chrome.esc(site.contact.email)}">${chrome.esc(site.contact.email)}</a>.</p>
    </div>
  </div>
</section>`;

  return chrome.layout({
    title: "Kebijakan Privasi | Sail Academy Pare",
    description: "Kebijakan privasi Sail Academy Pare: data yang dikumpulkan, penggunaan data, cookie dan piksel iklan, serta hak pengguna.",
    path: "/kebijakan-privasi/",
    active: "",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

/* ======================================================================
   404
   ====================================================================== */
function notFoundPage() {
  const body = `<section class="not-found">
  <div class="container">
    <p class="big">404</p>
    <h1>Halaman tidak ditemukan</h1>
    <p>Maaf, halaman yang kamu cari sudah dipindahkan atau alamatnya salah ketik. Kembali ke beranda, atau lihat daftar program di bawah.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="/">Kembali ke Beranda</a>
      <a class="btn btn-outline" href="/program/">Lihat Program</a>
    </div>
  </div>
</section>`;
  return chrome.layout({
    title: "Halaman Tidak Ditemukan | Sail Academy Pare",
    description: "Halaman yang kamu cari tidak ditemukan di situs Sail Academy Pare. Kembali ke beranda atau lihat program kursus kapal pesiar dan perhotelan kami.",
    path: "/404.html",
    noindex: true,
    body,
  });
}

/* ======================================================================
   BLOG (static seed pages; dynamic posts are served by Pages Functions)
   ====================================================================== */
function relatedHtmlFor(article) {
  const items = (article.related || [])
    .map((slug) => articleBySlug(slug) || bySlug(slug))
    .filter(Boolean)
    .slice(0, 3);
  if (!items.length) return "";
  return `<div class="related"><h2>Baca juga</h2><div class="grid grid-3">${items
    .map((item) => (item.excerpt ? chrome.articleCard(item) : chrome.programCard(item)))
    .join("")}</div></div>`;
}

/* ======================================================================
   SITEMAP / RSS / ROBOTS / LLMS / MANIFEST / HEADERS
   ====================================================================== */
function buildSitemap() {
  const urls = [
    { loc: "/", lastmod: TODAY, priority: "1.0", changefreq: "weekly" },
    { loc: "/program/", lastmod: TODAY, priority: "0.9", changefreq: "weekly" },
    ...programs.map((p) => ({ loc: `/program/${p.slug}/`, lastmod: TODAY, priority: "0.9", changefreq: "monthly" })),
    { loc: "/biaya/", lastmod: TODAY, priority: "0.9", changefreq: "monthly" },
    { loc: "/pendaftaran/", lastmod: TODAY, priority: "0.8", changefreq: "monthly" },
    { loc: "/tentang/", lastmod: TODAY, priority: "0.6", changefreq: "monthly" },
    { loc: "/kontak/", lastmod: TODAY, priority: "0.6", changefreq: "monthly" },
    { loc: "/blog/", lastmod: articles[0].updated || articles[0].date, priority: "0.8", changefreq: "weekly" },
    ...articles.map((a) => ({ loc: `/blog/${a.slug}/`, lastmod: a.updated || a.date, priority: "0.7", changefreq: "monthly" })),
    { loc: "/kebijakan-privasi/", lastmod: TODAY, priority: "0.2", changefreq: "yearly" },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${chrome.absoluteUrl(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
}

function buildRss() {
  const items = articles
    .slice(0, 20)
    .map((a) => {
      const d = new Date(a.date + "T08:00:00Z").toUTCString();
      return `    <item>
      <title>${chrome.esc(a.title)}</title>
      <link>${chrome.absoluteUrl("/blog/" + a.slug + "/")}</link>
      <guid isPermaLink="true">${chrome.absoluteUrl("/blog/" + a.slug + "/")}</guid>
      <pubDate>${d}</pubDate>
      <category>${chrome.esc(a.category)}</category>
      <description>${chrome.esc(a.excerpt)}</description>
    </item>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${chrome.esc(site.name)} | Artikel</title>
    <link>${chrome.absoluteUrl("/blog/")}</link>
    <atom:link href="${chrome.absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
    <description>${chrome.esc(site.description)}</description>
    <language>id</language>
    <lastBuildDate>${new Date(articles[0].updated + "T08:00:00Z").toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

function buildRobots() {
  return `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: ${chrome.absoluteUrl("/sitemap.xml")}
`;
}

function buildLlms() {
  return `# ${site.name}

> ${site.description}

Lokasi: ${site.contact.address.street}, ${site.contact.address.city}, ${site.contact.address.region}, Indonesia.
Kontak: WhatsApp ${site.contact.whatsappDisplay} · ${site.contact.email}

## Halaman utama
- [Beranda](${chrome.absoluteUrl("/")}): ringkasan program kursus kapal pesiar dan perhotelan di Kampung Inggris Pare.
- [Program](${chrome.absoluteUrl("/program/")}): daftar semua program pelatihan.
- [Biaya](${chrome.absoluteUrl("/biaya/")}): komponen biaya kursus dan cara mendapatkan rincian harga terbaru.
- [Pendaftaran](${chrome.absoluteUrl("/pendaftaran/")}): formulir pendaftaran online.
- [Tentang](${chrome.absoluteUrl("/tentang/")}): profil dan prinsip lembaga.
- [Kontak](${chrome.absoluteUrl("/kontak/")}): alamat, WhatsApp, email, dan peta lokasi.

## Program
${programs.map((p) => `- [${p.title}](${chrome.absoluteUrl("/program/" + p.slug + "/")}): ${p.cardDesc}`).join("\n")}

## Artikel pilihan
${articles.slice(0, 8).map((a) => `- [${a.title}](${chrome.absoluteUrl("/blog/" + a.slug + "/")}): ${a.excerpt}`).join("\n")}
`;
}

function buildManifest() {
  return JSON.stringify(
    {
      name: site.name,
      short_name: site.shortName,
      description: site.description,
      start_url: "/",
      display: "standalone",
      background_color: "#f6f1e7",
      theme_color: "#0a1b2c",
      lang: "id",
      icons: [
        { src: "/assets/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
        { src: "/assets/favicon.svg", sizes: "any", type: "image/svg+xml" },
      ],
    },
    null,
    2
  );
}

function buildHeaders() {
  return `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/styles/*
  Cache-Control: public, max-age=604800

/scripts/*
  Cache-Control: public, max-age=604800

/admin/*
  X-Robots-Tag: noindex, nofollow
  Cache-Control: no-store
  X-Frame-Options: DENY

/data/*
  Cache-Control: public, max-age=3600
`;
}

function buildPostsManifest() {
  return JSON.stringify(
    articles.map((a) => ({
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      image: a.image || "",
      category: a.category,
      icon: a.icon,
      date: a.date,
      updated: a.updated || a.date,
      readingTime: a.readingTime,
    })),
    null,
    2
  );
}

function sqlEscape(s) {
  return String(s).replace(/'/g, "''");
}

function buildSeedSql() {
  const rows = articles.map((a) => {
    const norm = normalizePost(a);
    return `INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('${sqlEscape(a.slug)}', '${sqlEscape(a.title)}', '${sqlEscape(a.excerpt)}', '${sqlEscape(a.body)}', '${sqlEscape(a.category)}', 'published', '${sqlEscape(norm.metaTitle)}', '${sqlEscape(norm.metaDescription)}', '${sqlEscape(a.date)}T08:00:00.000Z', '${sqlEscape(a.date)}T08:00:00.000Z', '${sqlEscape((a.updated || a.date) + "T08:00:00.000Z")}');`;
  });
  return `-- Seed 8 artikel bawaan ke tabel posts (opsional, aman dijalankan berulang).
-- Jalankan: wrangler d1 execute sail-academy-db --remote --file=./seed.sql
${rows.join("\n")}
`;
}

/* ======================================================================
   BUILD
   ====================================================================== */
function build() {
  rmrf(DIST);
  fs.mkdirSync(DIST, { recursive: true });

  // static assets
  copyDir(path.join(ROOT, "src", "styles"), path.join(DIST, "styles"));
  copyDir(path.join(ROOT, "src", "scripts"), path.join(DIST, "scripts"));
  copyDir(path.join(ROOT, "src", "assets"), path.join(DIST, "assets"));
  copyDir(path.join(ROOT, "src", "admin"), path.join(DIST, "admin"));

  // pages
  route("/", homePage());
  route("/program/", programIndexPage());
  programs.forEach((p) => route(`/program/${p.slug}/`, programPage(p)));
  route("/biaya/", biayaPage());
  route("/tentang/", tentangPage());
  route("/kontak/", kontakPage());
  route("/pendaftaran/", pendaftaranPage());
  route("/kebijakan-privasi/", privacyPage());
  write("404.html", notFoundPage());

  // blog
  route("/blog/", blogIndexPage(articles));
  articles.forEach((a) => {
    route(`/blog/${a.slug}/`, articlePage(a, { relatedHtml: relatedHtmlFor(a) }));
  });

  // seo files
  write("sitemap.xml", buildSitemap());
  write("rss.xml", buildRss());
  write("robots.txt", buildRobots());
  write("llms.txt", buildLlms());
  write("site.webmanifest", buildManifest());
  write("_headers", buildHeaders());
  write("_redirects", "/daftar /pendaftaran/ 301\n/daftar/ /pendaftaran/ 301\n");
  write("data/posts.json", buildPostsManifest());

  // D1 seed file (project root)
  fs.writeFileSync(path.join(ROOT, "seed.sql"), buildSeedSql(), "utf8");

  const files = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else files.push(path.relative(DIST, p).replace(/\\/g, "/"));
    }
  })(DIST);

  console.log(`✓ Build selesai: ${files.length} file di dist/`);
  console.log(`  Base URL : ${SITE_URL}`);
  console.log(`  Halaman  : ${files.filter((f) => f.endsWith(".html")).length} HTML`);
  console.log(`  Artikel  : ${articles.length} (seed)`);
  console.log(`  Program  : ${programs.length}`);
}

build();
