#!/usr/bin/env node
/**
 * Static site generator for SAIL Academy Pare.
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
const { articles, scheduled, articleBySlug } = require("./src/content/articles/index.js");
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

const TODAY = new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);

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
    q: "Apa itu SAIL Academy Pare?",
    a: "SAIL Academy Pare adalah program persiapan hospitality dan kapal pesiar di Kampung Inggris, Pare, Kediri, dengan fokus F&B Service, Housekeeping, bahasa Inggris layanan tamu, dan latihan interview.",
  },
  {
    q: "Program apa saja yang tersedia?",
    a: "Program utamanya 12 minggu dengan jalur F&B Service atau Housekeeping, maksimal 12 peserta. Pelengkapnya Speaking for Hospitality Work 4 minggu, Marlins & Interview Sprint 2–4 minggu, dan paket kegiatan untuk sekolah. Program offline di Pare sudah termasuk camp, modul, dan sertifikat fisik setelah peserta menyelesaikan program dan penilaian sesuai ketentuan. Bila kelas pelengkap dibuka online, yang termasuk modul dan e-sertifikat; sertifikat fisik (hard certificate) bisa diminta dengan ongkos kirim ditanggung peserta, tanpa camp.",
  },
  {
    q: "Apakah lulusan dijamin langsung bekerja?",
    a: "Tidak. Penerimaan, jadwal berangkat, dan penempatan adalah keputusan perusahaan kapal pesiar dan agen resmi. Kami menyiapkan keterampilan, bahasa Inggris, CV, dan latihan interview. Tidak ada biaya penempatan.",
  },
  {
    q: "Berapa biaya kursusnya?",
    a: "Program utama 12 minggu biaya program Rp9.990.000, dibayar bertahap: deposit Rp1.000.000 setelah lolos konsultasi dan tes speaking, Rp4.500.000 sebelum kelas, Rp4.490.000 sebelum OJT. Program offline di Pare ini sudah termasuk camp, modul, dan sertifikat fisik setelah menyelesaikan program dan penilaian sesuai ketentuan. Makan peserta individu bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis; dokumen pelaut, medikal, dan visa belum termasuk.",
  },
  {
    q: "Apakah harus sudah bisa bahasa Inggris?",
    a: "Tidak harus mahir, tetapi perlu dasar untuk mengikuti latihan layanan tamu. Ada tes speaking singkat sebelum pendaftaran agar jalur dan kesiapanmu jelas.",
  },
  {
    q: "Di mana lokasi SAIL Academy Pare?",
    a: "Di Kampung Inggris, Pare, Kabupaten Kediri, Jawa Timur.",
  },
  {
    q: "Bagaimana cara mendaftar?",
    a: "Mulai dari Cek Kelayakan 1 Menit, lanjut konsultasi WhatsApp, tes speaking singkat, lalu pendaftaran bila programnya cocok.",
  },
  {
    q: "Bagaimana ketentuan refund dan pindah jadwal?",
    a: "Deposit Rp1.000.000 kembali penuh bila program dibatalkan lembaga atau OJT yang dijanjikan tidak tersedia. Pembatalan oleh peserta mengikuti tahapnya: lebih dari 14 hari sebelum kelas deposit kembali dikurangi biaya admin Rp100.000, 7–14 hari deposit kembali 50%, kurang dari 7 hari deposit tidak kembali tetapi bisa dialihkan satu kali ke angkatan berikutnya dalam 6 bulan. Rinciannya ada di halaman Syarat & Ketentuan dan Kebijakan Refund.",
  },
  {
    q: "Harus langsung bayar saat konsultasi?",
    a: "Tidak. Cek kelayakan, konsultasi WhatsApp, dan tes speaking singkat belum berbayar. Deposit Rp1.000.000 baru dibayar setelah kamu lolos konsultasi dan tes speaking, lalu memutuskan mendaftar.",
  },
];

function heroArt() {
  return `<div class="hero-art reveal">
  <div class="hero-art-frame">
    <img class="hero-photo" src="/assets/hero-kapal-pesiar.webp" srcset="/assets/hero-kapal-pesiar-thumb.webp 800w, /assets/hero-kapal-pesiar.webp 1600w" sizes="(max-width:760px) 100vw, 540px" alt="Peserta pelatihan hospitality Indonesia mengenakan seragam navy dan merah di dek kapal pesiar" width="1600" height="900" fetchpriority="high" decoding="async">
  </div>
  <div class="float-card fc-1">${icon("mapPin")}<span>Kampung Inggris, Pare<small>Kediri, Jawa Timur</small></span></div>
  <div class="float-card fc-2">${icon("message")}<span>Latihan interview<small>CV, simulasi, persiapan dokumen</small></span></div>
</div>`;
}

function homePage() {
  const crumbs = [{ name: "Beranda" }];
  const latest = articles.slice(0, 3);
  const trust = [
    { label: "Program utama", title: "12 minggu, maks. 12 peserta", desc: "Jalur F&B Service atau Housekeeping di Kampung Inggris Pare." },
    { label: "Penilaian akhir", title: "Praktik, Marlins, mock interview", desc: "Lulus penilaian akhir dulu, baru lanjut OJT hotel sesuai kesepakatan tertulis." },
    { label: "Untuk sekolah", title: "Hotel Experience Day", desc: "Table manner, hotel tour, dan English for guest service untuk rombongan siswa." },
    { label: "Lokasi", title: "Pare, Kabupaten Kediri", desc: "Di kawasan kursus bahasa Inggris Pare, Kediri. Program offline termasuk camp, modul, dan sertifikat fisik." },
  ];

  const body = `<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">SAIL Academy Pare — Program Pelatihan Hospitality &amp; Kapal Pesiar</p>
      <h1>Siap Interview Kapal Pesiar</h1>
      <p class="hero-lead">Sudah punya dasar bahasa Inggris, tetapi belum pernah praktik melayani tamu atau interview untuk posisi kapal pesiar? Di program 12 minggu ini kamu berlatih praktik F&amp;B Service atau Housekeeping, bahasa Inggris layanan tamu, simulasi Marlins, dan mock interview. Maksimal 12 peserta per angkatan di Kampung Inggris Pare.</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="/pendaftaran/">Cek Kelayakan 1 Menit ${icon("arrowRight")}</a>
        <a class="btn btn-outline-light btn-lg" href="/program/">Lihat Program ${icon("arrowRight")}</a>
      </div>
      <ul class="hero-points">
        <li>${icon("checkCircle")} 12 minggu, maks. 12 peserta</li>
        <li>${icon("checkCircle")} Praktik departemen + mock interview</li>
        <li>${icon("checkCircle")} Biaya program Rp9.990.000 bertahap — camp, modul &amp; sertifikat fisik termasuk</li>
        <li>${icon("checkCircle")} Cek kelayakan dan konsultasi awal tanpa pembayaran</li>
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
        <h2>Program utama dan pelengkap</h2>
        <p class="lead">Baru mulai dan belum punya pengalaman departemen? Ambil program utama 12 minggu. Sudah bekerja di hospitality? Ada kelas speaking dan sprint Marlins/interview yang lebih singkat.</p>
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
      <p class="eyebrow">Kenapa SAIL Academy Pare</p>
      <h2>Yang dinilai saat interview</h2>
      <p class="lead" style="color:var(--muted)">Bahasa Inggris saja belum cukup. Agen juga menilai cara kamu bekerja di departemen, penampilan, dan jawaban interview. Keempatnya dilatih di kelas dan dinilai sebelum kamu lanjut ke tahap berikutnya.</p>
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
      <h3>12 minggu: fondasi, praktik departemen, lalu interview.</h3>
      <p>Minggu 1–4 fondasi layanan dan guest-service English. Minggu 5–8 keterampilan F&amp;B Service atau Housekeeping. Minggu 9–12 CV, dokumen, mock interview, dan penilaian akhir.</p>
      <ul class="check-list">
        <li>${icon("checkCircle")} Penilaian akhir: kehadiran min. 85% dan praktik departemen</li>
        <li>${icon("checkCircle")} Percakapan layanan tanpa membaca teks</li>
        <li>${icon("checkCircle")} Simulasi Marlins dan mock interview</li>
        <li>${icon("checkCircle")} OJT hotel 3–6 bulan setelah lulus penilaian akhir, sesuai kesepakatan tertulis</li>
        <li>${icon("checkCircle")} Tidak ada biaya penempatan</li>
      </ul>
      ${(site.stats || []).length ? `<p class="why-note">${site.stats.map((s) => `<strong>${chrome.esc(s.value)}</strong> ${chrome.esc(s.label)}`).join(" · ")}</p>` : `<p class="why-note">Jadwal kelas mengikuti angkatan yang sedang dibuka. Chat WhatsApp untuk jadwal terdekat dan sisa kuota angkatan ini.</p>`}
    </aside>
  </div>
</section>

<section class="section" id="alur">
  <div class="container">
    ${chrome.sectionHead({
      eyebrow: "Alur pelatihan",
      title: "Dari daftar sampai siap melamar",
      lead: "Mulai dari cek kelayakan tanpa pembayaran, lalu kelas 12 minggu, penilaian akhir, OJT, dan pendampingan interview.",
      align: "center",
    })}
    <ol class="steps">
      <li class="step"><span class="step-num">1</span><h3>Cek kelayakan 1 menit</h3><p>Isi usia, pendidikan, domisili, pengalaman, dan rencana mulai. Lanjut konsultasi WhatsApp.</p></li>
      <li class="step"><span class="step-num">2</span><h3>Minggu 1–4: fondasi</h3><p>Grooming, etiket layanan, guest-service English, dan simulasi Marlins awal.</p></li>
      <li class="step"><span class="step-num">3</span><h3>Minggu 5–8: departemen</h3><p>Praktik F&amp;B Service atau Housekeeping sesuai jalur yang dipilih.</p></li>
      <li class="step"><span class="step-num">4</span><h3>Minggu 9–12: interview</h3><p>CV, dokumen, mock interview, dan penilaian akhir kelas.</p></li>
      <li class="step"><span class="step-num">5</span><h3>OJT &amp; pendampingan</h3><p>OJT hotel 3–6 bulan bagi yang lulus penilaian akhir, sesuai kesepakatan tertulis, lalu pendampingan interview melalui jalur resmi.</p></li>
    </ol>
  </div>
</section>

${(site.testimonials || []).length ? `<section class="section section-sand" id="testimoni"><div class="container">${chrome.sectionHead({ eyebrow: "Jejak alumni", title: "Dari kelas bahasa Inggris ke kapal pesiar", lead: "Alumni kelas Bahasa Inggris English Booster — lembaga yang menaungi SAIL Academy Pare.", align: "center" })}<div class="testi-grid">${site.testimonials.map((t) => `<figure class="testi-card">${(t.images || []).length ? `<div class="testi-media">${t.images.map((src, i) => `<img src="${chrome.esc(src)}" alt="${chrome.esc(t.name)} — ${i === 0 ? "saat belajar di English Booster" : "sekarang bekerja di kapal pesiar"}" loading="lazy" width="720" height="1280">`).join("")}</div>` : ""}<div class="testi-body"><p class="testi-caption">${chrome.esc(t.caption || t.quote || "")}</p><figcaption><strong>${chrome.esc(t.name)}</strong><span>${chrome.esc([t.role, t.program].filter(Boolean).join(" · "))}</span></figcaption></div></figure>`).join("")}</div></div></section>` : ""}

<section class="section" id="paket-sekolah">
  <div class="container school-hero-grid">
    <div>
      <p class="eyebrow">Untuk sekolah</p>
      <h2>Hotel Experience Day untuk rombongan siswa</h2>
      <p class="lead" style="color:var(--muted)">Siswa belajar langsung di hotel: table manner, hotel tour, service etiquette, dan English for guest service. Minimal 30 siswa, mulai Rp279.000 per siswa, belum termasuk transport dari sekolah. Sekolah menerima dokumentasi dan laporan singkat setelah kegiatan.</p>
      <ul class="check-list dark">
        <li>${icon("checkCircle")} Cocok untuk SMK Perhotelan, Kuliner, Usaha Layanan Wisata, dan SMA</li>
        <li>${icon("checkCircle")} Sertifikat fisik sesuai proposal setelah menyelesaikan kegiatan dan penilaian sesuai ketentuan, plus dokumentasi dan laporan singkat untuk sekolah</li>
        <li>${icon("checkCircle")} Guru pendamping gratis 1 per 20 siswa</li>
      </ul>
      <div class="hero-actions" style="margin-top:1.2rem">
        <a class="btn btn-primary" href="/paket-sekolah/">Lihat Paket Sekolah ${icon("arrowRight")}</a>
        <a class="btn btn-wa" href="${chrome.waLink("Halo SAIL Academy Pare, kami ingin meminta proposal Paket untuk Sekolah.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="home_school">${icon("whatsapp")} Minta Proposal</a>
      </div>
    </div>
    <img class="feature-photo" src="/assets/paket-sekolah.webp" srcset="/assets/paket-sekolah-thumb.webp 800w, /assets/paket-sekolah.webp 1280w" sizes="(max-width:760px) 100vw, 640px" alt="Rombongan siswa Indonesia belajar table manner bersama instruktur hospitality" width="1280" height="720" loading="lazy" decoding="async">
  </div>
</section>

<section class="section section-sand" id="artikel">
  <div class="container">
    <div class="section-head-row">
      <div class="section-head">
        <p class="eyebrow">Artikel &amp; panduan</p>
        <h2>Baca dulu sebelum mendaftar</h2>
        <p class="lead">Cek dulu syarat, kisaran gaji, dan biaya hidup di Pare sebelum kamu memutuskan mendaftar kursus.</p>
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
  text: "Isi cek kelayakan 1 menit atau chat WhatsApp. Ceritakan pendidikan terakhir dan target kerjamu, admin bantu pilihkan programnya. Konsultasi awal belum berbayar.",
  waMsg: "Halo SAIL Academy Pare, saya ingin tanya program utama 12 minggu.",
})}`;

  return chrome.layout({
    title: "SAIL Academy Pare — Pelatihan Hospitality & Kapal Pesiar",
    description:
      "SAIL Academy Pare, program pelatihan Hospitality & Kapal Pesiar di Pare. 12 minggu, jalur F&B Service atau Housekeeping, maks. 12 peserta, siap interview.",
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
    h1: "Program SAIL Academy Pare",
    lead: "Belum punya pengalaman departemen? Mulai dari program utama 12 minggu jalur F&B Service atau Housekeeping. Sudah bekerja di hotel atau restoran? Pilih Speaking for Hospitality Work 4 minggu atau Marlins & Interview Sprint 2–4 minggu. Harga program offline di Pare sudah termasuk camp, modul, dan sertifikat fisik; bila kelas pelengkap dibuka online, termasuk modul dan e-sertifikat.",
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
    ${chrome.sectionHead({ eyebrow: "Bingung memilih?", title: "Cara memilih program", lead: "Pilih berdasarkan pengalamanmu sekarang dan target kerja berikutnya. Kalau ragu, tanya admin dulu sebelum membayar apa pun.", align: "center" })}
    <div class="grid grid-2">
      <div class="info-card"><h3>Belum punya pengalaman departemen</h3><p>Ambil <a href="/program/kapal-pesiar/">program utama 12 minggu</a>, pilih jalur <a href="/program/food-beverage/">F&amp;B Service</a> atau <a href="/program/housekeeping/">Housekeeping</a>.</p></div>
      <div class="info-card"><h3>Sudah bekerja di hospitality</h3><p>Ambil <a href="/program/perhotelan/">Speaking for Hospitality Work</a> untuk speaking layanan tamu, atau <a href="/program/bahasa-inggris-hospitality/">Marlins &amp; Interview Sprint</a> bila targetmu seleksi agen.</p></div>
      <div class="info-card"><h3>Belum yakin?</h3><p>Chat admin via WhatsApp. Ceritakan pendidikan terakhir, pengalaman, dan target kerjamu. Admin akan menyarankan program yang sesuai, tanpa kewajiban mendaftar.</p></div>
      <div class="info-card"><h3>Ingin tahu biaya dulu?</h3><p>Lihat <a href="/biaya/">rincian komponen biaya</a> dan perkiraan biaya hidup di Pare di <a href="/blog/biaya-hidup-di-kampung-inggris-pare/">artikel ini</a>.</p></div>
    </div>
  </div>
</section>
${chrome.ctaBand({ waMsg: "Halo SAIL Academy Pare, saya bingung memilih program. Bisa bantu rekomendasi?" })}`;

  return chrome.layout({
    title: "Program Hospitality & Kapal Pesiar | SAIL Academy Pare",
    description:
      "Program utama 12 minggu jalur F&B Service dan Housekeeping, Speaking for Hospitality Work 4 minggu, dan Marlins & Interview Sprint 2–4 minggu di Pare.",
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
  const factItems = p.cardIncludes ? [...p.facts, { icon: "file", label: "Sudah termasuk", value: p.cardIncludes }] : p.facts;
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
        <img class="program-hero-photo" src="${p.image}" srcset="${p.thumb} 800w, ${p.image} 1280w" sizes="(max-width: 900px) 100vw, 640px" alt="${chrome.esc(p.imageAlt || p.title)}" width="1280" height="720" fetchpriority="high" decoding="async">
        <div class="program-hero-actions">
          <a class="btn btn-wa btn-lg" href="${chrome.waLink(p.waMsg)}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="program_hero">${icon("whatsapp")} Tanya via WhatsApp</a>
          <a class="btn btn-primary btn-lg" href="/pendaftaran/?program=${p.slug}">Cek Kelayakan 1 Menit ${icon("arrowRight")}</a>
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
      <h2>${chrome.esc(p.title)} di SAIL Academy Pare</h2>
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
    ${chrome.sectionHead({ eyebrow: "Materi pelatihan", title: "Apa yang akan kamu pelajari", lead: "Materi dimulai dari pengenalan, dilanjutkan praktik berulang, lalu simulasi kerja dan persiapan seleksi." })}
    <div class="module-grid">
      ${p.modules
        .map((m) => `<article class="module-card"><span class="icon-badge">${icon(m.icon)}</span><h3>${chrome.esc(m.title)}</h3><p>${chrome.esc(m.desc)}</p></article>`)
        .join("\n      ")}
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Prospek karier", title: "Posisi yang bisa kamu lamar", lead: "Posisi entry-level yang relevan dengan jalur ini. Penerimaan tetap keputusan perusahaan dan agen resmi." })}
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
        <p>${p.slug === "kapal-pesiar" || p.slug === "food-beverage" || p.slug === "housekeeping" ? "Biaya program <strong>Rp9.990.000</strong> untuk 12 minggu, dibayar bertahap. Program offline di Pare ini sudah termasuk camp, modul, dan sertifikat fisik setelah menyelesaikan program dan penilaian sesuai ketentuan. Makan peserta individu bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis; dokumen pelaut, medikal, dan visa belum termasuk. Tidak ada biaya penempatan." : "Harga mengikuti format kelas yang dibuka. Peserta offline di Pare sudah termasuk camp, modul, dan sertifikat fisik setelah menyelesaikan program dan penilaian sesuai ketentuan. Bila diikuti online, yang termasuk modul dan e-sertifikat; sertifikat fisik (hard certificate) bisa diminta dengan ongkos kirim ditanggung peserta, tanpa camp. Rincian biaya ada di halaman Biaya."}</p>
      </div>
      <div class="inline-cta-actions">
        <p>Ketentuan pembatalan, pindah angkatan, kehadiran minimum 85%, dan proses refund ada di <a href="/syarat-ketentuan/">Syarat &amp; Ketentuan dan Kebijakan Refund</a>.</p>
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
  text: "Tanyakan jadwal, biaya, dan apakah program ini cocok dengan latar belakangmu. Konsultasi lewat WhatsApp belum berbayar dan belum mewajibkanmu mendaftar.",
  waMsg: p.waMsg,
  primary: { href: "/pendaftaran/?program=" + p.slug, label: "Cek Kelayakan 1 Menit" },
})}`;

  return chrome.layout({
    title: p.metaTitle,
    description: p.metaDescription,
    path,
    active: "program",
    image: p.image,
    imageAlt: p.imageAlt,
    jsonLd: [schema.organization(), schema.course(p, path), schema.breadcrumb(crumbs), schema.faqPage(p.faq)],
    body,
  });
}

/* ======================================================================
   BIAYA
   ====================================================================== */
const biayaFaq = [
  {
    q: "Berapa biaya program utama di SAIL Academy Pare?",
    a: "Biaya program Rp9.990.000 untuk 12 minggu kelas intensif, maksimal 12 peserta. Dibayar bertahap: deposit Rp1.000.000 setelah lolos konsultasi dan tes speaking, Rp4.500.000 sebelum kelas, Rp4.490.000 sebelum OJT.",
  },
  {
    q: "Apa saja yang belum termasuk?",
    a: "Untuk program offline di Pare, camp, modul, dan sertifikat fisik sudah termasuk. Makan peserta individu bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis. Dokumen pelaut, medikal, visa, dan kebutuhan pribadi selama OJT belum termasuk. Bila kelas diikuti online, ongkos kirim sertifikat fisik (hard certificate) yang diminta peserta juga belum termasuk. Semuanya dijelaskan sebelum pendaftaran supaya kamu bisa menghitung total biayanya dari awal.",
  },
  {
    q: "Apakah camp dan makan termasuk?",
    a: "Camp, modul, dan sertifikat fisik sudah termasuk untuk program utama dan pelengkap offline di Pare. Makan peserta individu bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis. Peserta online tidak mendapat camp. Untuk paket sekolah, camp rombongan yang kegiatannya di Pare sudah termasuk; makan mengikuti paket rombongan atau ditambah bila diminta, sesuai proposal.",
  },
  {
    q: "Sertifikatnya fisik atau e-sertifikat?",
    a: "Tergantung format kelasnya. Peserta program offline di Pare mendapat sertifikat fisik yang sudah termasuk biaya program, setelah menyelesaikan program dan penilaian sesuai ketentuan. Bila kelas dibuka online, peserta mendapat e-sertifikat dan modul; sertifikat fisik (hard certificate) bisa diminta dengan ongkos kirim ditanggung peserta. Untuk paket sekolah/rombongan offline, sertifikat fisik sudah termasuk sesuai proposal.",
  },
  {
    q: "Apakah ada biaya penempatan?",
    a: "Tidak ada biaya penempatan. Penerimaan, jadwal berangkat, dan penempatan adalah keputusan perusahaan kapal pesiar dan agen resmi.",
  },
  {
    q: "Bagaimana jika program dibatalkan lembaga?",
    a: "Seluruh pembayaran untuk layanan yang belum diterima dikembalikan 100%, termasuk deposit Rp1.000.000, tanpa biaya admin. Ketentuan yang sama berlaku bila OJT yang dijanjikan tidak tersedia.",
  },
  {
    q: "Kalau saya batal atau ingin pindah angkatan, bagaimana?",
    a: "Batal lebih dari 14 hari kalender sebelum kelas: deposit kembali dikurangi biaya admin Rp100.000 dan pembayaran tahap lain kembali dikurangi biaya pihak ketiga yang terbukti tidak bisa dikembalikan. Batal 7–14 hari: deposit kembali 50%. Batal kurang dari 7 hari: deposit tidak kembali, tetapi bisa dialihkan satu kali ke angkatan berikutnya dalam 6 bulan. Setelah kelas berjalan tidak ada refund tunai untuk tahap yang sedang berjalan; keadaan darurat yang terbukti bisa diajukan untuk pembekuan atau pindah angkatan satu kali. Rincian lengkap ada di halaman Syarat & Ketentuan dan Kebijakan Refund.",
  },
  {
    q: "Bagaimana cara mengajukan refund dan berapa lama prosesnya?",
    a: "Ajukan tertulis lewat WhatsApp resmi SAIL 082231050400 dengan nama, program, nomor invoice, alasan, dan pilihan refund atau pindah jadwal. Keputusan dan rincian perhitungan dikirim tertulis maksimal 3 hari kerja setelah data lengkap. Refund yang disetujui diproses maksimal 7 hari kerja untuk transfer langsung dan 14 hari kerja untuk Midtrans, terhitung sejak data rekening tujuan lengkap dan keputusan final.",
  },
  {
    q: "Apakah deposit SAIL sama dengan DP English Booster?",
    a: "Tidak. Deposit SAIL Academy Pare tetap Rp1.000.000 untuk program utama 12 minggu, dibayar setelah lolos konsultasi dan tes speaking, dan kursi angkatan terkunci setelah deposit terverifikasi. DP 30% minimal Rp250.000 dengan sisa maksimal 3 hari sebelum kelas adalah ketentuan program offline English Booster, bukan SAIL. Refund deposit SAIL mengikuti halaman Syarat & Ketentuan dan Kebijakan Refund.",
  },
  {
    q: "Kenapa 12 minggu, bukan 6 bulan atau 1 tahun?",
    a: "Karena yang dibandingkan bukan hanya tarif per bulan. Program 12 minggu selesai lebih cepat sehingga kamu bisa segera masuk tahap OJT dan melamar, sementara program yang lebih panjang menunda penghasilan pertama. Biaya program juga dipecah tiga tahap supaya risikonya kecil. Kalau kamu merasa perlu waktu lebih untuk bahasa Inggris, ambil kelas pelengkap Speaking for Hospitality Work sebelum atau sesudah program utama.",
  },
  {
    q: "Kapan OJT dimulai setelah kelas selesai?",
    a: "OJT ditargetkan mulai paling lambat 60 hari setelah penilaian akhir kelas, mengikuti ketersediaan hotel mitra dan kesepakatan tertulis. Kalau OJT yang dijanjikan tidak tersedia, deposit Rp1.000.000 dikembalikan penuh sesuai kebijakan refund. Selama masa tunggu, kamu tetap mendapat pendampingan interview dan arahan menyiapkan dokumen.",
  },
  {
    q: "Berapa biaya program pelengkap?",
    a: "Speaking for Hospitality Work 4 minggu Rp1.490.000–1.990.000. Marlins & Interview Sprint 2–4 minggu Rp999.000–1.490.000. Harga final mengikuti format kelas yang dibuka. Peserta offline di Pare sudah termasuk camp, modul, dan sertifikat fisik; peserta online termasuk modul dan e-sertifikat, sedangkan hard certificate bisa diminta dengan ongkos kirim ditanggung peserta.",
  },
];

function biayaPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Biaya" },
  ];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Biaya program",
    h1: "Biaya Program SAIL Academy Pare",
    lead: "Program utama 12 minggu biayanya Rp9.990.000, bisa dibayar tiga tahap, dan untuk kelas offline di Pare camp, modul, serta sertifikat fisik sudah termasuk. Biaya yang belum termasuk juga dirinci di halaman ini, jadi kamu bisa menghitung totalnya sebelum mendaftar.",
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <h2>Program utama 12 minggu</h2>
      <p>Jalur F&amp;B Service atau Housekeeping, maksimal 12 peserta per angkatan di Kampung Inggris Pare. Setelah lulus penilaian akhir kelas, peserta melanjutkan OJT hotel 3–6 bulan mengikuti ketersediaan dan kesepakatan tertulis, lalu pendampingan interview.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Tahap pembayaran</th><th scope="col">Jumlah</th></tr></thead>
        <tbody>
          ${pricing.main.stages.map((x) => `<tr><th scope="row">${chrome.esc(x.label)}</th><td>${rp(x.amount)}</td></tr>`).join("\n          ")}
          <tr><th scope="row">Total biaya program</th><td><strong>${rp(pricing.main.programPrice)}</strong></td></tr>
        </tbody>
      </table></div>
      <p>Deposit SAIL tetap Rp1.000.000 (berbeda dari DP program offline English Booster) dan kursi angkatan terkunci setelah deposit terverifikasi. Deposit kembali penuh bila program dibatalkan lembaga atau OJT yang dijanjikan tidak tersedia. Ketentuan pembatalan oleh peserta, pindah angkatan, dan proses refund ada di <a href="/syarat-ketentuan/">Syarat &amp; Ketentuan dan Kebijakan Refund</a>.</p>

      <h2>Biaya dalam tiga angka</h2>
      <div class="grid grid-3">
        <div class="info-card">
          <p class="eyebrow">Total program</p>
          <h3>Rp9.990.000</h3>
          <p>Untuk 12 minggu kelas intensif di Pare, maksimal 12 peserta, dibayar tiga tahap. Camp, modul, dan sertifikat fisik sudah termasuk.</p>
        </div>
        <div class="info-card">
          <p class="eyebrow">Setara per bulan</p>
          <h3>± Rp3.330.000</h3>
          <p>12 minggu sekitar 3 bulan. Program yang lebih panjang memang bisa terlihat lebih murah per bulan, tetapi total yang keluar lebih besar dan penghasilan pertama datang lebih lambat.</p>
        </div>
        <div class="info-card">
          <p class="eyebrow">Waktu yang dipakai</p>
          <h3>3 bulan, bukan 12</h3>
          <p>Program 1 tahun menunda penghasilan sekitar 8 bulan lebih lama. Selisih itulah yang paling sering tidak ikut dihitung saat membandingkan biaya.</p>
        </div>
      </div>
      <p>Ada juga <strong>opsi tanpa camp</strong> bagi peserta yang punya kerabat di Pare; besaran pengurangannya dikonfirmasi tertulis sebelum pembayaran. Untuk menghitung biaya program plus dokumen pelaut dalam satu angka, buka <a href="/kalkulator-biaya/">kalkulator biaya total</a>.</p>

      <h2>Yang sudah termasuk</h2>
      <ul>
        ${pricing.included.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>

      <h2>Yang belum termasuk</h2>
      <ul>
        ${pricing.notIncluded.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>
      <p class="disclaimer-small">Tidak ada biaya penempatan. Penerimaan, jadwal berangkat, dan penempatan adalah keputusan perusahaan kapal pesiar dan agen resmi. Program ini tidak menjanjikan diterima, kapal tertentu, gaji tertentu, atau tanggal berangkat.</p>

      <h2>Program pelengkap</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Program</th><th scope="col">Durasi</th><th scope="col">Biaya</th></tr></thead>
        <tbody>
          ${pricing.supporting.map((x) => `<tr><th scope="row"><a href="/program/${x.slug}/">${chrome.esc(x.name)}</a></th><td>${chrome.esc(x.duration)}</td><td>${chrome.esc(x.priceLabel)}</td></tr>`).join("\n          ")}
        </tbody>
      </table></div>
      <p>Harga final mengikuti format kelas yang dibuka. Peserta offline di Pare sudah termasuk camp, modul, dan sertifikat fisik setelah menyelesaikan program dan penilaian sesuai ketentuan. Bila kelas dibuka online, biayanya termasuk modul dan e-sertifikat; sertifikat fisik (hard certificate) bisa diminta dengan ongkos kirim ditanggung peserta, dan camp tidak termasuk.</p>

      <h2>Paket untuk sekolah</h2>
      <p>Harga paket sekolah berikut adalah harga mulai: Hotel Experience Day mulai Rp279.000 per siswa (minimal 30 siswa), One Day Edu-Trip mulai Rp349.000 per siswa, Hospitality Edu-Trip 2D1N mulai Rp749.000 per siswa, Hospitality English Camp mulai Rp1.250.000 per siswa, dan Career Day di Sekolah mulai Rp3.000.000 per rombongan. Camp untuk paket rombongan yang kegiatannya di Pare sudah termasuk; makan mengikuti paket rombongan atau ditambah bila diminta. Harga final dipengaruhi durasi, hotel, kebutuhan makan, transport, dan jumlah peserta, lalu ditulis dalam proposal. Paket sekolah/rombongan offline sudah termasuk sertifikat fisik sesuai proposal setelah peserta menyelesaikan kegiatan dan penilaian sesuai ketentuan; makan mengikuti paket atau ditambah bila diminta. Lihat <a href="/paket-sekolah/">paket rombongan sekolah</a> untuk rincian edu-trip, camp, dan Career Day.</p>

      <h2>Perkiraan biaya hidup di Pare</h2>
      <p>Camp selama program offline di Pare sudah termasuk, begitu juga modul dan sertifikat fisiknya. Selain biaya program, siapkan anggaran makan (kecuali makan tambahan yang kamu minta dan dikonfirmasi tertulis), transport, laundry, dan pulsa selama 12 minggu. Rinciannya ada di <a href="/blog/biaya-hidup-di-kampung-inggris-pare/">artikel biaya hidup di Kampung Inggris Pare</a>.</p>
    </div>
    <div class="inline-cta" style="margin-top:2rem">
      <div>
        <p class="inline-cta-title">Mau cek dulu apakah programnya cocok?</p>
        <p>Isi Cek Kelayakan 1 Menit, lalu konsultasi WhatsApp dan tes speaking singkat. Belum ada pembayaran di tahap itu.</p>
      </div>
      <div class="inline-cta-actions">
        <a class="btn btn-primary" href="/pendaftaran/">Cek Kelayakan 1 Menit</a>
        <a class="btn btn-wa" href="${chrome.waLink("Halo SAIL Academy Pare, saya ingin tanya biaya program utama 12 minggu.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="biaya_cta">${icon("whatsapp")} Tanya via WhatsApp</a>
      </div>
    </div>
  </div>
</section>
${chrome.faqBlock(biayaFaq, { eyebrow: "FAQ biaya", title: "Pertanyaan seputar biaya", id: "faq" })}
${chrome.ctaBand({ waMsg: "Halo SAIL Academy Pare, saya ingin tanya biaya program." })}`;

  return chrome.layout({
    title: "Biaya Program 12 Minggu | SAIL Academy Pare",
    description:
      "Biaya SAIL Academy Pare: program offline 12 minggu, maks. 12 peserta, Rp9.990.000 bertahap, termasuk camp, modul, dan sertifikat fisik.",
    path: "/biaya/",
    active: "biaya",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(biayaFaq)],
    body,
  });
}

/* ======================================================================
   KALKULATOR BIAYA
   ====================================================================== */
function kalkulatorPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Biaya", href: "/biaya/" },
    { name: "Kalkulator Biaya" },
  ];
  const items = [
    { id: "paspor", label: "Paspor", note: "Wajib. Masa berlaku minimal 6–12 bulan.", min: 650000, max: 950000, price: "Rp650–950 rb", checked: true },
    { id: "bst", label: "STCW Basic Safety Training (BST)", note: "Wajib semua kru. Berlaku 5 tahun.", min: 1800000, max: 3500000, price: "Rp1,8–3,5 jt", checked: true },
    { id: "buku-pelaut", label: "Buku pelaut", note: "Butuh BST dan ijazah.", min: 100000, max: 300000, price: "Rp100–300 rb", checked: false },
    { id: "sat", label: "Security Awareness Training (SAT/SDSD)", note: "Sesuai ISPS Code.", min: 600000, max: 1200000, price: "Rp600 rb–1,2 jt", checked: false },
    { id: "ccm", label: "Crowd & Crisis Management (CCM)", note: "Untuk posisi yang berhubungan dengan penumpang.", min: 750000, max: 1500000, price: "Rp750 rb–1,5 jt", checked: false },
    { id: "peme", label: "Medical check-up (PEME)", note: "Di klinik yang disetujui perusahaan.", min: 2500000, max: 4800000, price: "Rp2,5–4,8 jt", checked: true },
    { id: "c1d", label: "Visa C1/D (Amerika Serikat)", note: "Sekitar USD 185. Sering diganti perusahaan setelah on board.", min: 2900000, max: 3250000, price: "± Rp3 jt", checked: false },
    { id: "mcv", label: "Visa MCV (Australia)", note: "Biaya pemerintah AUD 0.", min: 0, max: 0, price: "Gratis", checked: false },
    { id: "cadangan", label: "Dana cadangan transport & penginapan", note: "Untuk ke klinik, pusat pelatihan, dan masa tunggu.", min: 1000000, max: 3000000, price: "Rp1–3 jt", checked: false },
    { id: "program", label: "Program 12 minggu (opsional)", note: "Rp9.990.000, dibayar tiga tahap. Camp, modul, dan sertifikat fisik termasuk.", min: 9990000, max: 9990000, price: "Rp9,99 jt", checked: false },
    { id: "speaking", label: "Speaking for Hospitality Work 4 minggu", note: "Program pelengkap untuk bahasa Inggris kerja.", min: 1490000, max: 1990000, price: "Rp1,49–1,99 jt", checked: false },
    { id: "marlins", label: "Marlins & Interview Sprint", note: "Program pelengkap 2–4 minggu untuk tes dan interview.", min: 999000, max: 1490000, price: "Rp999 rb–1,49 jt", checked: false },
  ];
  const faq = [
    {
      q: "Apakah estimasi ini harga resmi?",
      a: "Bukan. Ini kisaran pasar 2026 untuk membantu kamu menghitung total sebelum memutuskan. Harga tiap kota, klinik, dan pusat pelatihan bisa berbeda. Biaya program SAIL sendiri mengikuti halaman biaya.",
    },
    {
      q: "Kenapa biaya dokumen tidak termasuk biaya program?",
      a: "Karena paspor, BST, SAT, CCM, medical, dan visa dibayar ke pihak lain, bukan ke lembaga pelatihan. Program pelatihan menyiapkan kamu untuk wawancara, bukan menggantikan biaya dokumen.",
    },
    {
      q: "Apakah visa C1/D pasti diganti perusahaan?",
      a: "Tidak pasti. Banyak perusahaan kapal pesiar mengganti biaya visa setelah on board, tetapi kebijakan tiap perusahaan berbeda. Simpan kuitansi asli dan konfirmasi tertulis.",
    },
    {
      q: "Apakah ada biaya penempatan?",
      a: "Tidak. Agen rekrutmen yang sah tidak memungut biaya penempatan dari pelaut. Kalau ada yang meminta, itu tanda bahaya.",
    },
  ];

  const listHtml = items
    .map(
      (it) => `<label class="cost-item" for="cost-${it.id}">
          <input type="checkbox" id="cost-${it.id}" value="${it.id}" data-min="${it.min}" data-max="${it.max}" data-label="${chrome.esc(it.label)}"${it.checked ? " checked" : ""}>
          <span class="cost-body"><span class="cost-name">${chrome.esc(it.label)}</span><small>${chrome.esc(it.note)}</small></span>
          <span class="cost-price">${chrome.esc(it.price)}</span>
        </label>`
    )
    .join("\n        ");

  const body = `${pageHero({
    crumbs,
    eyebrow: "Kalkulator biaya",
    h1: "Kalkulator Biaya Jadi Kru Kapal Pesiar",
    lead: "Hitung perkiraan total biaya dari nol sampai siap melamar: paspor, BST, SAT, CCM, medical, visa, dan program pelatihan. Centang komponen yang kamu perlukan, lalu kirim estimasinya ke admin lewat WhatsApp.",
  })}
<section class="section section-white">
  <div class="container">
    <div class="cost-grid" id="cost-calculator" data-wa="${chrome.esc(site.contact.whatsapp)}">
      <div>
        <h2>Pilih komponen biaya</h2>
        <p>Centang komponen yang kamu perlukan. Kisaran harga mengikuti pasar 2026; angka tiap kota dan penyedia bisa berbeda.</p>
        <div class="cost-list">
        ${listHtml}
        </div>
      </div>
      <div class="cost-panel">
        <div class="calc-result" aria-live="polite">
          <span>Estimasi total</span><br><strong id="cost-total">Rp5.550.000 – Rp9.250.000</strong>
          <p id="cost-detail">Centang komponen untuk melihat estimasi.</p>
          <p class="cost-note">Belum termasuk biaya hidup selama menunggu jadwal dan pengeluaran pribadi.</p>
        </div>
        <div class="cost-actions">
          <a class="btn btn-wa btn-block" id="cost-wa" href="${chrome.waLink("Halo SAIL Academy Pare, saya sudah hitung estimasi biaya. Saya ingin konsultasi langkah berikutnya.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kalkulator_biaya">${icon("whatsapp")} Kirim Estimasi via WhatsApp</a>
          <a class="btn btn-primary btn-block" href="/pendaftaran/">Cek Kelayakan 1 Menit</a>
        </div>
        <p class="disclaimer-small">Estimasi ini bukan penawaran resmi. Biaya program SAIL Academy Pare dijelaskan di halaman <a href="/biaya/">Biaya</a>.</p>
      </div>
    </div>
  </div>
</section>
<section class="section section-sand">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Checklist</p>
      <h2>Checklist dokumen sebelum melamar</h2>
      <p>Siapkan dokumen berikut lebih awal supaya tidak kehilangan jadwal wawancara.</p>
    </div>
    <div class="check-grid">
      <ul class="check-list dark">
        <li>${icon("checkCircle")} Paspor (masa berlaku minimal 6–12 bulan)</li>
        <li>${icon("checkCircle")} STCW Basic Safety Training (BST)</li>
        <li>${icon("checkCircle")} Buku pelaut</li>
        <li>${icon("checkCircle")} Security Awareness Training (SAT/SDSD)</li>
        <li>${icon("checkCircle")} Crowd &amp; Crisis Management (CCM)</li>
        <li>${icon("checkCircle")} Medical check-up (PEME) di klinik yang disetujui</li>
      </ul>
      <ul class="check-list dark">
        <li>${icon("checkCircle")} Visa C1/D (jika akan ke Amerika) atau MCV (Australia)</li>
        <li>${icon("checkCircle")} KTP, KK, ijazah, dan transkrip</li>
        <li>${icon("checkCircle")} Pas foto terbaru</li>
        <li>${icon("checkCircle")} CV bahasa Inggris</li>
        <li>${icon("checkCircle")} Sertifikat pelatihan (jika sudah ada)</li>
        <li>${icon("checkCircle")} Salinan digital semua dokumen</li>
      </ul>
    </div>
    <p class="disclaimer-small">Urutan yang disarankan: paspor, BST, buku pelaut, SAT dan CCM, medical, lalu visa. Baca penjelasannya di <a href="/blog/sertifikat-stcw-bst-sat-ccm/">artikel sertifikat STCW, BST, SAT, dan CCM</a>.</p>
  </div>
</section>
${chrome.faqBlock(faq, { eyebrow: "FAQ kalkulator", title: "Pertanyaan seputar estimasi biaya", id: "faq" })}
${chrome.ctaBand({ title: "Sudah tahu total biayamu?", text: "Kirim estimasinya ke admin lewat WhatsApp. Admin akan menjelaskan urutan dokumen, jadwal terdekat, dan apakah program pelatihan cocok untukmu. Konsultasi awal belum berbayar.", waMsg: "Halo SAIL Academy Pare, saya sudah hitung estimasi biaya dan ingin konsultasi langkah berikutnya." })}
<script src="/scripts/kalkulator.js?v=20261229" defer></script>`;

  return chrome.layout({
    title: "Kalkulator Biaya Jadi Kru Kapal Pesiar | SAIL Academy",
    description:
      "Hitung estimasi total biaya jadi kru kapal pesiar: paspor, BST, SAT, CCM, medical, visa, dan program pelatihan. Lengkap dengan checklist dokumen.",
    path: "/kalkulator-biaya/",
    active: "biaya",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(faq)],
    body,
  });
}

/* ======================================================================
   TENTANG
   ====================================================================== */
function tentangPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Tentang SAIL" },
  ];
  const values = [
    { icon: "target", title: "Jujur tentang peluang", text: "Kami tidak menjanjikan jaminan kerja. Kami menjelaskan apa yang bisa dibantu dan apa yang harus kamu usahakan sendiri." },
    { icon: "book", title: "Praktik langsung", text: "Peserta berlatih mengerjakan tugasnya: merapikan kamar, menyiapkan meja, melayani tamu, dan berbicara dalam bahasa Inggris." },
    { icon: "wallet", title: "Biaya dirinci di awal", text: "Rincian biaya dijelaskan sebelum pendaftaran, termasuk bagian yang belum termasuk." },
  ];

  const body = `${pageHero({
    crumbs,
    eyebrow: "Tentang kami",
    h1: "SAIL Academy Pare — Program Pelatihan Hospitality &amp; Kapal Pesiar",
    lead: "SAIL Academy Pare adalah program pelatihan Hospitality & Kapal Pesiar di Kampung Inggris Pare. Programnya untuk pemula yang ingin menyiapkan diri bekerja di hotel atau kapal pesiar: latihan departemen, bahasa Inggris layanan tamu, dan latihan interview.",
  })}
<section class="section section-white">
  <div class="container about-grid">
    <div class="prose">
      <h2>Kenapa SAIL dibuka di Pare</h2>
      <p>Banyak orang di sekitar Pare dan daerah lain ingin bekerja di kapal pesiar atau hotel, tetapi belum tahu harus mulai dari mana. Informasi berserakan, biaya tidak jelas, dan masih ada saja yang tertipu janji “dijamin berangkat”.</p>
      <p>SAIL adalah singkatan dari <strong>School of Accommodation, Interview, and Language</strong>. Program utamanya berlangsung 12 minggu, maksimal 12 peserta, dengan jalur F&amp;B Service atau Housekeeping.</p>
      <h2>Lembaga baru, batas programnya jelas</h2>
      <p>Kami tidak mengklaim alumni, mitra hotel, atau jalur agen yang belum tertulis. OJT dan interview mengikuti ketersediaan, penilaian peserta, dan kesepakatan resmi.</p>
      <p>Yang sudah bisa kamu cek sekarang adalah kurikulum, cara penilaian akhir, rincian biaya, dan batas programnya. Semuanya ditulis di situs ini sebelum kamu mendaftar.</p>
      <h2>Cara kami mengajar</h2>
      <p>Minggu 1–4 fondasi layanan dan guest-service English. Minggu 5–8 praktik departemen. Minggu 9–12 CV, dokumen, mock interview, dan penilaian akhir sebelum OJT.</p>
    </div>
    <aside class="form-aside">
      ${site.permit.number ? `<div class="legal-box" id="legalitas"><h3>Legalitas &amp; Penyelenggara</h3><p>${chrome.esc(site.organizerNote)} ${chrome.esc(site.permit.label)} No. ${chrome.esc(site.permit.number)}${site.permit.validUntil ? `, berlaku ${chrome.esc(site.permit.issued)}–${chrome.esc(site.permit.validUntil)}` : ""}.</p>${site.permit.scopeNote ? `<p>${chrome.esc(site.permit.scopeNote)}</p>` : ""}</div>` : `<div class="info-card"><h3>Untuk rombongan sekolah</h3><p>Hotel Experience Day, edu-trip, camp, dan Career Day untuk SMK/SMA.</p><p><a href="/paket-sekolah/">Lihat Paket untuk Sekolah →</a></p></div>`}
      <div class="info-card">
        <h3>Informasi singkat</h3>
        <ul class="check-list dark">
          <li>${icon("mapPin")}<span>${chrome.esc(site.contact.address.street)}, ${chrome.esc(site.contact.address.city)}, ${chrome.esc(site.contact.address.region)}</span></li>
          ${site.contact.hours ? `<li>${icon("clock")}<span>${chrome.esc(site.contact.hours)}</span></li>` : ""}
          <li>${icon("users")}<span>Program utama maks. 12 peserta</span></li>
          <li>${icon("file")}<span>Offline: camp, modul &amp; sertifikat fisik termasuk · Online bila dibuka: modul &amp; e-sertifikat</span></li>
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
    ${chrome.sectionHead({ eyebrow: "Prinsip kami", title: "Cara kami menjalankan program", align: "center" })}
    <div class="value-grid">
      ${values.map((v) => `<div class="value-card"><span class="icon-badge">${icon(v.icon)}</span><h3>${chrome.esc(v.title)}</h3><p>${chrome.esc(v.text)}</p></div>`).join("\n      ")}
    </div>
  </div>
</section>
<section class="section section-white">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Tim penyelenggara", title: "Dikelola tim LKP English Booster", align: "center" })}
    <p class="team-intro">SAIL Academy Pare adalah unit program di bawah LKP English Booster. Tiga profil berikut adalah tim penyelenggara lembaga.</p>
    <div class="team-grid">
      <article class="team-card">
        <img src="/assets/tim-arif-kuswanto.jpg" alt="Arif Kuswanto, S.Pd, founder dan kepala penyelenggara LKP English Booster" width="480" height="600" loading="lazy" decoding="async">
        <h3>Arif Kuswanto, S.Pd</h3>
        <p class="team-role">Founder &amp; Chief Executive Officer</p>
        <p>Lulusan FKIP Bahasa Inggris UNISKA Universitas Islam Kadiri (2001–2005). Berpengalaman di pendidikan bahasa Inggris di Pare sejak 2001, dari pengajar hingga mendirikan English Booster pada 2024.</p>
      </article>
      <article class="team-card">
        <img src="/assets/tim-titis-rizky-ade.jpg" alt="Titis Rizky Ade, Chief Financial Officer English Booster" width="480" height="600" loading="lazy" decoding="async">
        <h3>Titis Rizky Ade</h3>
        <p class="team-role">Chief Financial Officer</p>
        <p>Mengelola keuangan lembaga, termasuk pencatatan pembayaran peserta dan biaya operasional.</p>
      </article>
      <article class="team-card">
        <img src="/assets/tim-salsabila-maulida.jpg" alt="Salsabila Maulida, S.Pd, English Teacher English Booster" width="480" height="600" loading="lazy" decoding="async">
        <h3>Salsabila Maulida, S.Pd</h3>
        <p class="team-role">English Teacher (Ms. Salsa)</p>
        <p>Tutor bahasa Inggris sejak 2019 di The Golden Institute, Mr. Noob English Course, SMK Islam Kunjang Kediri, dan Annajah Pare. Presenter pada International Conference on English Language Education for Undergraduate Students (ICS) di kampus UNISKA.</p>
      </article>
    </div>
  </div>
</section>
${chrome.ctaBand({ title: "Ingin datang dan melihat kelasnya?", text: "Datang langsung ke lokasi kami di Kampung Inggris Pare, atau chat admin dulu untuk membuat janji agar ada yang menyambut dan menjelaskan programnya.", waMsg: "Halo SAIL Academy Pare, saya ingin berkunjung ke lokasi." })}`;

  return chrome.layout({
    title: "Tentang SAIL — Program Pelatihan Hospitality & Kapal Pesiar",
    description:
      "Kenali SAIL Academy Pare, program pelatihan Hospitality & Kapal Pesiar di Kampung Inggris Pare: kepanjangan SAIL, cara mengajar, prinsip, program, dan paket sekolah.",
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
  const body = `${pageHero({
    crumbs,
    eyebrow: "Kontak & lokasi",
    h1: "Hubungi SAIL Academy Pare",
    lead: "Tanya program, biaya, jadwal, atau paket sekolah lewat WhatsApp. Untuk kunjungan, buat janji dulu agar admin bisa menyiapkan waktu.",
  })}
<section class="section section-white">
  <div class="container contact-grid">
    <div>
      <p class="eyebrow">Kontak langsung</p>
      <h2>Chat WhatsApp atau buat janji kunjungan</h2>
      <ul class="contact-list" style="margin-top:1.2rem">
        <li>${icon("whatsapp")}<div><strong>WhatsApp</strong><a href="${chrome.waLink()}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kontak">${chrome.esc(site.contact.whatsappDisplay)}</a><br><span style="font-size:.84rem;color:var(--muted)">Dibalas pada jam kerja</span></div></li>
        ${site.contact.email ? `<li>${icon("mail")}<div><strong>Email</strong><a href="mailto:${chrome.esc(site.contact.email)}">${chrome.esc(site.contact.email)}</a></div></li>` : ""}
        <li>${icon("mapPin")}<div><strong>Alamat</strong>${chrome.esc(site.contact.address.street)}, ${chrome.esc(site.contact.address.city)}, ${chrome.esc(site.contact.address.region)}${site.contact.address.postalCode ? " " + chrome.esc(site.contact.address.postalCode) : ""}<br><a href="${chrome.esc(site.contact.mapsUrl)}" target="_blank" rel="noopener">Lihat di Google Maps</a></div></li>
        ${site.contact.hours ? `<li>${icon("clock")}<div><strong>Jam operasional</strong>${chrome.esc(site.contact.hours)}</div></li>` : ""}
      </ul>
      <div class="hero-actions" style="margin-top:1.5rem">
        <a class="btn btn-wa" href="${chrome.waLink("Halo SAIL Academy Pare, saya ingin bertanya.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kontak_btn">${icon("whatsapp")} Chat WhatsApp</a>
        <a class="btn btn-outline" href="/pendaftaran/">Cek Kelayakan 1 Menit</a>
      </div>
      <div class="info-card" style="margin-top:1.5rem">
        <h3>Cara menuju lokasi</h3>
        <p>Lokasi kami di kawasan Kampung Inggris, Kecamatan Pare, Kabupaten Kediri. Dari pusat Kota Kediri atau stasiun, perjalanan ke Pare sekitar 30–45 menit dengan kendaraan. <a href="${chrome.esc(site.contact.mapsUrl)}" target="_blank" rel="noopener">Buka lokasi di Google Maps</a> untuk rutenya.</p>
      </div>
    </div>
    <div class="map-wrap">
      <iframe src="${mapSrc}" title="Peta lokasi Kampung Inggris Pare, Kediri" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  </div>
</section>
${chrome.ctaBand({ title: "Mau tanya dulu sebelum mendaftar?", text: "Silakan. Ceritakan latar belakang dan target kerjamu, admin akan menjelaskan program yang cocok, biayanya, dan jadwalnya.", waMsg: "Halo SAIL Academy Pare, saya ingin bertanya sebelum mendaftar." })}`;

  return chrome.layout({
    title: "Kontak & Lokasi | SAIL Academy Pare, Kampung Inggris Kediri",
    description:
      "Hubungi SAIL Academy Pare di Kampung Inggris, Pare, Kediri. Chat WhatsApp untuk tanya program hospitality, kapal pesiar, dan paket sekolah.",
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
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Cek Kelayakan 1 Menit" }];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Langkah pertama",
    h1: "Cek Kelayakan 1 Menit",
    lead: "Jawab delapan pertanyaan singkat tentang pendidikan, pengalaman, dan rencana mulai. Setelah itu admin menghubungimu lewat WhatsApp untuk konsultasi dan tes speaking singkat. Tahap ini belum berbayar dan belum mewajibkanmu mendaftar.",
  })}
<section class="section section-white">
  <div class="container contact-grid">
    <form class="form-card" id="eligibility-form" novalidate>
      <div class="form-grid">
        <div class="field"><label for="cek-name">Nama <span class="req">*</span></label><input id="cek-name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="Nama kamu" required><span class="error-msg"></span></div>
        <div class="field"><label for="cek-age">Usia <span class="req">*</span></label><input id="cek-age" name="age" type="number" min="15" max="60" inputmode="numeric" placeholder="Contoh: 21" required><span class="error-msg"></span></div>
        <div class="field"><label for="cek-education">Pendidikan terakhir <span class="req">*</span></label><select id="cek-education" name="education" required><option value="">Pilih pendidikan</option><option>SMA</option><option>SMK</option><option>D3</option><option>S1</option><option>Lainnya</option></select><span class="error-msg"></span></div>
        <div class="field"><label for="cek-domicile">Domisili <span class="req">*</span></label><input id="cek-domicile" name="domicile" type="text" maxlength="80" placeholder="Kota/kabupaten" required><span class="error-msg"></span></div>
        <div class="field field-full"><label for="cek-track">Pilihan jalur <span class="req">*</span></label><select id="cek-track" name="track" required><option value="">Pilih jalur</option><option>F&B Service</option><option>Housekeeping</option><option>Belum tahu</option></select><span class="error-msg"></span></div>
        <div class="field field-full"><label for="cek-experience">Pengalaman hotel/restoran <span class="req">*</span></label><select id="cek-experience" name="experience" required><option value="">Pilih pengalaman</option><option>Belum ada</option><option>Kurang dari 6 bulan</option><option>6–12 bulan</option><option>Lebih dari 1 tahun</option></select><span class="error-msg"></span></div>
        <div class="field field-full"><label for="cek-readiness">Kesiapan mengikuti program 12 minggu di Pare <span class="req">*</span></label><select id="cek-readiness" name="readiness" required><option value="">Pilih kesiapan</option><option>Siap</option><option>Masih mempertimbangkan</option><option>Belum siap</option></select><span class="error-msg"></span></div>
        <div class="field field-full"><label for="cek-start">Rencana mulai <span class="req">*</span></label><input id="cek-start" name="start" type="text" maxlength="60" placeholder="Contoh: Januari 2027 / secepatnya" required><span class="error-msg"></span></div>
      </div>
      <div class="form-actions">
        <button class="btn btn-wa btn-lg" type="submit">${icon("whatsapp")} Kirim &amp; Konsultasi via WhatsApp</button>
      </div>
      <div class="form-status" id="eligibility-status" role="status" aria-live="polite"></div>
      <p class="disclaimer-small">Jawabanmu disusun menjadi pesan WhatsApp. Kamu tetap bisa mengubahnya sebelum mengirim.</p>
    </form>
    <aside class="form-aside">
      <div class="info-card">
        <h3>Urutan prosesnya</h3>
        <ol style="margin:0;padding-left:1.1em;font-size:.92rem;color:var(--muted)">
          <li>Cek kelayakan 1 menit.</li>
          <li>Konsultasi WhatsApp soal jalur, jadwal, dan biaya.</li>
          <li>Tes speaking singkat.</li>
          <li>Pendaftaran bila programnya cocok.</li>
        </ol>
      </div>
      <div class="info-card">
        <h3>Untuk rombongan sekolah</h3>
        <p>Guru atau staf sekolah tidak perlu mengisi form ini. Lihat paket kegiatan dan minta proposal khusus sekolah.</p>
        <a class="btn btn-primary btn-block" href="/paket-sekolah/">Paket untuk Sekolah</a>
      </div>
      <div class="info-card">
        <h3>Biaya program</h3>
        <p>Lihat rincian biayanya dulu sebelum konsultasi, termasuk yang sudah dan belum termasuk. Program offline di Pare termasuk camp, modul, dan sertifikat fisik. Bila kelas dibuka online, termasuk modul dan e-sertifikat; hard certificate bisa diminta dengan ongkos kirim ditanggung peserta.</p>
        <p style="margin-bottom:0"><a href="/biaya/">Lihat rincian biaya →</a><br><a href="/program/">Lihat semua program →</a></p>
      </div>
    </aside>
  </div>
</section>`;

  return chrome.layout({
    title: "Cek Kelayakan 1 Menit | SAIL Academy Pare",
    description: "Cek kelayakan 1 menit untuk program F&B Service dan Housekeeping di SAIL Academy Pare, lalu konsultasi WhatsApp dan tes speaking singkat.",
    path: "/pendaftaran/",
    active: "pendaftaran",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}


/* ======================================================================
   PAKET SEKOLAH
   ====================================================================== */
const schoolPackages = [
  {
    id: "hotel-experience-day",
    image: "paket-sekolah",
    imageAlt: "Rombongan siswa Indonesia belajar table manner bersama instruktur",
    name: "Hotel Experience Day",
    duration: "1 hari",
    minimum: 30,
    priceFrom: 279000,
    priceLabel: "Mulai Rp279.000",
    unit: "per siswa",
    featured: true,
    description: "Table manner menu bertahap, hotel tour, service etiquette, grooming, dan English for guest service dalam satu hari.",
    includes: ["Table manner dengan menu bertahap", "Hotel tour sesuai izin dan area yang tersedia", "Service etiquette dan grooming", "English for guest service", "Sertifikat fisik sesuai proposal setelah menyelesaikan kegiatan dan penilaian sesuai ketentuan, dokumentasi, dan laporan singkat", "Guru pendamping gratis 1 per 20 siswa"],
    note: "Belum termasuk transport dari sekolah.",
  },
  {
    id: "one-day-edu-trip",
    image: "kelas-english",
    imageAlt: "Siswa Indonesia mengikuti kelas speaking hospitality",
    name: "One Day Edu-Trip",
    duration: "1 hari",
    minimum: 35,
    priceFrom: 349000,
    priceLabel: "Mulai Rp349.000",
    unit: "per siswa",
    description: "Hotel Experience Day ditambah Kampung Inggris, trial speaking, dan rekreasi ringan di Kediri bila waktu cukup.",
    includes: ["Seluruh isi Hotel Experience Day", "Tur Kampung Inggris Pare", "Trial speaking class", "Simpang Lima Gumul untuk foto/rekreasi ringan bila waktu", "Sertifikat fisik sesuai proposal setelah menyelesaikan kegiatan dan penilaian sesuai ketentuan, dokumentasi, dan laporan singkat"],
    note: "Belum termasuk bus dari kota asal.",
  },
  {
    id: "hospitality-edu-trip-2d1n",
    image: "layanan-tamu",
    imageAlt: "Staf hospitality Indonesia melayani tamu hotel",
    name: "Hospitality Edu-Trip 2D1N",
    duration: "2 hari 1 malam",
    minimum: 35,
    priceFrom: 749000,
    priceLabel: "Mulai Rp749.000",
    unit: "per siswa",
    description: "Dua hari untuk sekolah luar Kediri: Kampung Inggris, pengalaman hotel, praktik dasar, dan rekreasi Kediri.",
    includes: ["Kampung Inggris dan speaking challenge", "Hotel experience dan table manner", "Praktik dasar F&B/Housekeeping atau career session", "Rekreasi Kediri sesuai rundown", "Sertifikat fisik sesuai proposal setelah menyelesaikan kegiatan dan penilaian sesuai ketentuan, dokumentasi, dan laporan singkat"],
    note: "Camp rombongan sudah termasuk. Makan mengikuti paket rombongan atau ditambah bila diminta, dan dirinci dalam proposal. Belum termasuk bus kota asal; harga final tergantung kebutuhan makan, tiket, dan transport lokal.",
  },
  {
    id: "hospitality-english-camp",
    image: "fb-service",
    imageAlt: "Peserta pelatihan Indonesia mempraktikkan table setup dan tray service di restoran hotel",
    name: "Hospitality English Camp",
    duration: "5 hari",
    minimum: 25,
    priceFrom: 1250000,
    priceLabel: "Mulai Rp1.250.000",
    unit: "per siswa",
    description: "Camp lima hari untuk speaking hospitality, praktik departemen, grooming, interview dasar, dan final role-play.",
    includes: ["Speaking hospitality setiap hari", "Praktik dasar F&B Service dan Housekeeping", "Grooming dan interview dasar", "Table manner dan hotel tour", "Final role-play", "Sertifikat fisik sesuai proposal setelah menyelesaikan kegiatan dan penilaian sesuai ketentuan", "Camp rombongan sudah termasuk", "Makan mengikuti paket rombongan atau ditambah bila diminta, dengan biaya dan ketentuan dalam proposal final", "Modul, dokumentasi, dan laporan"],
    note: "Belum termasuk transport dari sekolah.",
  },
  {
    id: "career-day",
    image: "simulasi-interview",
    imageAlt: "Siswa Indonesia berlatih menjawab pertanyaan interview hospitality dalam bahasa Inggris",
    name: "Career Day di Sekolah",
    duration: "Setengah hari",
    minimum: 50,
    priceFrom: 3000000,
    priceLabel: "Mulai Rp3.000.000",
    unit: "per rombongan",
    description: "Tim datang ke sekolah untuk mengenalkan karier hotel dan kapal pesiar, English interview dasar, dan simulasi layanan tamu.",
    includes: ["Pengenalan karier hotel dan kapal pesiar", "English interview dasar", "Simulasi menyapa dan melayani tamu", "Table setting sederhana", "Sesi tanya jawab untuk siswa dan guru", "Sertifikat fisik sesuai proposal setelah menyelesaikan kegiatan dan penilaian sesuai ketentuan"],
    note: "Belum termasuk transport tim ke sekolah.",
  },
];

const schoolFaq = [
  { q: "Apakah peserta mendapat sertifikat?", a: "Ya. Paket sekolah/rombongan offline SAIL sudah termasuk sertifikat fisik sesuai proposal, diberikan setelah peserta menyelesaikan kegiatan dan penilaian sesuai ketentuan. Makan mengikuti paket rombongan atau ditambah bila diminta, dan dirinci dalam proposal." },
  { q: "Sekolah apa saja yang cocok mengikuti paket ini?", a: "Terutama SMK Perhotelan, Kuliner/Tata Boga, dan Usaha Layanan Wisata. SMA juga bisa, terutama untuk Hotel Experience Day, edu-trip, dan Career Day." },
  { q: "Apakah harga sudah termasuk bus dari sekolah?", a: "Belum, kecuali tertulis dalam proposal final. Sekolah bisa memakai transport sendiri. Bila perlu bantuan mencarikan transport, sampaikan saat meminta proposal." },
  { q: "Apakah guru pendamping membayar?", a: "Untuk Hotel Experience Day, guru pendamping gratis dengan rasio 1 per 20 siswa. Rasio paket lain mengikuti proposal final." },
  { q: "Bagaimana dengan alergi makanan dan kondisi kesehatan siswa?", a: "Sekolah mengirim daftar alergi dan kondisi kesehatan penting sebelum kegiatan. Menu dan aktivitas disesuaikan dengan daftar tersebut dan dikonfirmasi dalam proposal." },
  { q: "Apakah siswa boleh difoto dan divideo?", a: "Dokumentasi dilakukan mengikuti izin sekolah dan orang tua/wali. Sekolah menyampaikan batasan foto/video sebelum kegiatan dimulai." },
  { q: "Kapan harga final disepakati?", a: "Setelah durasi, jumlah siswa, tanggal, rundown, hotel yang dipilih, kebutuhan makan, transport, dan tiket jelas. Camp rombongan yang kegiatannya di Pare dan sertifikat fisik peserta sudah termasuk sesuai proposal; makan mengikuti paket atau ditambah bila diminta. Harga di halaman ini adalah harga mulai; harga dan fasilitas final ditulis dalam proposal." },
  { q: "Bagaimana ketentuan pembatalan rombongan?", a: "Ketentuan final ditulis dalam proposal atau perjanjian. Bila proposal belum mengaturnya: batal lebih dari 30 hari kalender refund 100% dikurangi biaya pihak ketiga yang terbukti, 15–30 hari refund 75%, 7–14 hari refund 50%, kurang dari 7 hari refund 25% atau pindah tanggal satu kali dalam 6 bulan bila kapasitas tersedia. Rinciannya ada di halaman Syarat & Ketentuan dan Kebijakan Refund." },
  { q: "Apakah sekolah harus langsung setuju setelah meminta proposal?", a: "Tidak. Proposal merinci rundown, fasilitas, dan harga final. Sekolah bisa memeriksanya dulu dan berdiskusi dengan guru atau orang tua sebelum memutuskan." },
];

function paketSekolahPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Paket untuk Sekolah" }];
  const cards = schoolPackages.map((pkg) => `<article class="school-card${pkg.featured ? " featured" : ""}" id="${pkg.id}">
      <img class="school-card-img" src="/assets/${pkg.image}-thumb.webp" srcset="/assets/${pkg.image}-thumb.webp 800w, /assets/${pkg.image}.webp 1280w" sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 400px" alt="${chrome.esc(pkg.imageAlt)}" width="800" height="450" loading="lazy" decoding="async">
      <p class="eyebrow">${chrome.esc(pkg.duration)}</p>
      <h3>${chrome.esc(pkg.name)}</h3>
      <p>${chrome.esc(pkg.description)}</p>
      <p class="school-price">${chrome.esc(pkg.priceLabel)} <small>${chrome.esc(pkg.unit)}</small></p>
      <div class="school-meta"><span>Min. ${pkg.minimum} siswa</span><span>${chrome.esc(pkg.duration)}</span></div>
      <ul>${pkg.includes.map((x) => `<li>${chrome.esc(x)}</li>`).join("")}</ul>
      <p class="disclaimer-small">${chrome.esc(pkg.note)}</p>
      <a class="btn btn-wa" href="${chrome.waLink("Halo SAIL Academy Pare, kami ingin meminta proposal " + pkg.name + " untuk sekolah kami.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="school_package">${icon("whatsapp")} Minta Proposal</a>
    </article>`).join("\n");

  const body = `<section class="page-hero">
  <div class="container school-hero-grid">
    <div>
      ${stripHeroBreadcrumb(crumbs)}
      <p class="eyebrow">Untuk SMK &amp; SMA</p>
      <h1>Paket Hospitality untuk Rombongan Sekolah</h1>
      <p class="lead">Siswa belajar langsung di hotel: table manner, hotel tour, English for guest service, dan pengenalan karier hospitality. Untuk kegiatan di Kediri dan Pare, guru menerima dokumentasi dan laporan singkat setelah kegiatan. Pilih kegiatan satu hari di Kediri, edu-trip, camp lima hari, atau Career Day di sekolah.</p>
      <div class="hero-actions">
        <a class="btn btn-wa btn-lg" href="#minta-proposal">${icon("whatsapp")} Minta Proposal</a>
        <a class="btn btn-outline-light btn-lg" href="#kalkulator">Hitung Estimasi</a>
      </div>
    </div>
    <img class="feature-photo" src="/assets/paket-sekolah.webp" srcset="/assets/paket-sekolah-thumb.webp 800w, /assets/paket-sekolah.webp 1280w" sizes="(max-width:760px) 100vw, 640px" alt="Rombongan siswa Indonesia belajar table manner bersama instruktur hospitality" width="1280" height="720" fetchpriority="high" decoding="async">
  </div>
</section>

<section class="section">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Pilihan paket", title: "Lima format kegiatan", lead: "Harga di bawah ini adalah harga mulai per siswa, bukan harga final. Harga final dipengaruhi durasi, hotel yang dipilih, kebutuhan makan, transport, dan jumlah peserta, lalu kami tulis dalam proposal sebelum sekolah memutuskan. Camp rombongan yang kegiatannya di Pare dan sertifikat fisik peserta sudah termasuk sesuai proposal; makan mengikuti paket atau ditambah bila diminta.", align: "center" })}
    <div class="school-packages">${cards}</div>
    <p class="disclaimer-small">Harga final dipengaruhi durasi, ketersediaan dan kelas hotel, kebutuhan makan, transport, tiket, dokumentasi, dan jumlah peserta. Camp rombongan yang kegiatannya di Pare dan sertifikat fisik peserta sudah termasuk sesuai proposal; makan mengikuti paket rombongan atau ditambah bila diminta, dan dirinci dalam proposal. Transport dan tiket hanya termasuk bila tertulis dalam proposal.</p>
  </div>
</section>

<section class="section section-sand">
  <div class="container school-hero-grid">
    <div>
      <p class="eyebrow">Hotel Experience Day</p>
      <h2>Rundown satu hari, 08.00–13.00</h2>
      <p class="lead" style="color:var(--muted)">Format satu hari ini cocok untuk kunjungan industri SMK Perhotelan, Kuliner, Usaha Layanan Wisata, dan SMA. Siswa pulang dengan pengalaman table manner dan gambaran kerja di hotel.</p>
      <div class="photo-grid">
        <img class="feature-photo" src="/assets/fb-service.webp" srcset="/assets/fb-service-thumb.webp 800w, /assets/fb-service.webp 1280w" sizes="(max-width:760px) 100vw, 640px" alt="Peserta pelatihan Indonesia mempraktikkan table setup dan tray service di restoran hotel" width="1280" height="720" loading="lazy" decoding="async">
        <img class="feature-photo" src="/assets/housekeeping.webp" srcset="/assets/housekeeping-thumb.webp 800w, /assets/housekeeping.webp 1280w" sizes="(max-width:760px) 100vw, 640px" alt="Peserta pelatihan Indonesia merapikan tempat tidur dan memeriksa kamar hotel" width="1280" height="720" loading="lazy" decoding="async">
      </div>
    </div>
    <div>
      <table class="rundown">
        <tbody>
          <tr><th>08.00–08.30</th><td>Registrasi dan pembukaan</td></tr>
          <tr><th>08.30–09.15</th><td>Industri hospitality dan pilihan karier</td></tr>
          <tr><th>09.15–10.00</th><td>Hotel tour sesuai izin dan area yang tersedia</td></tr>
          <tr><th>10.00–10.45</th><td>Service etiquette, grooming, dan English for guest service</td></tr>
          <tr><th>10.45–12.15</th><td>Table manner dengan menu bertahap</td></tr>
          <tr><th>12.15–12.45</th><td>Refleksi dan kuis singkat</td></tr>
          <tr><th>12.45–13.00</th><td>Foto bersama dan penyerahan sertifikat fisik</td></tr>
        </tbody>
      </table>
      <div class="info-card" style="margin-top:1rem">
        <h3>Yang perlu disiapkan sekolah</h3>
        <ul>
          <li>Izin orang tua/wali dan daftar peserta final.</li>
          <li>Guru pendamping selama perjalanan dan kegiatan.</li>
          <li>Info alergi makanan dan kondisi kesehatan penting.</li>
          <li>Aturan foto/video siswa.</li>
          <li>Transport dari sekolah, kecuali disepakati lain dalam proposal.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="kalkulator">
  <div class="container contact-grid">
    <form class="form-card" id="school-calculator">
      <p class="eyebrow">Kalkulator estimasi</p>
      <h2>Perkirakan anggaran rombongan</h2>
      <div class="form-grid">
        <div class="field field-full">
          <label for="calc-package">Paket</label>
          <select id="calc-package" name="package">
            ${schoolPackages.map((pkg) => `<option value="${pkg.id}" data-name="${chrome.esc(pkg.name)}" data-min="${pkg.minimum}" data-price="${pkg.priceFrom}" data-unit="${pkg.id === "career-day" ? "rombongan" : "siswa"}">${chrome.esc(pkg.name)} — ${chrome.esc(pkg.priceLabel)} ${chrome.esc(pkg.unit)}</option>`).join("")}
          </select>
        </div>
        <div class="field field-full">
          <label for="calc-students">Jumlah siswa</label>
          <input id="calc-students" name="students" type="number" min="1" max="1000" value="40" inputmode="numeric">
          <small id="calc-note"></small>
        </div>
      </div>
      <div class="calc-result" aria-live="polite">
        <span>Estimasi mulai</span><br><strong id="calc-total">Rp11.160.000</strong>
        <p id="calc-detail"></p>
      </div>
      <div class="form-actions">
        <a class="btn btn-wa btn-lg" id="calc-wa" href="${chrome.waLink("Halo SAIL Academy Pare, kami ingin meminta proposal Paket untuk Sekolah.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="school_calculator">${icon("whatsapp")} Kirim Estimasi via WhatsApp</a>
      </div>
      <p class="disclaimer-small">Estimasi ini memakai harga mulai dan jumlah minimum paket. Camp rombongan yang kegiatannya di Pare sudah termasuk. Harga final dipengaruhi durasi, hotel, kebutuhan makan, transport, dan jumlah peserta, lalu ditulis dalam proposal.</p>
    </form>

    <form class="form-card" id="school-proposal-form">
      <p class="eyebrow">Minta proposal</p>
      <h2 id="minta-proposal">Ceritakan kebutuhan sekolah</h2>
      <div class="form-grid">
        <div class="field"><label for="school-name">Nama sekolah <span class="req">*</span></label><input id="school-name" name="school" required maxlength="100" placeholder="Contoh: SMKN 1 Kediri"><span class="error-msg"></span></div>
        <div class="field"><label for="school-city">Kota/kabupaten <span class="req">*</span></label><input id="school-city" name="city" required maxlength="80" placeholder="Contoh: Kediri"><span class="error-msg"></span></div>
        <div class="field"><label for="school-pic">Nama PIC <span class="req">*</span></label><input id="school-pic" name="pic" required maxlength="80" placeholder="Nama guru/staf"><span class="error-msg"></span></div>
        <div class="field"><label for="school-students">Jumlah siswa <span class="req">*</span></label><input id="school-students" name="students" type="number" min="1" max="1000" required placeholder="40"><span class="error-msg"></span></div>
        <div class="field"><label for="school-package">Paket</label><select id="school-package" name="package">${schoolPackages.map((pkg) => `<option value="${chrome.esc(pkg.name)}">${chrome.esc(pkg.name)}</option>`).join("")}<option value="Belum tahu">Belum tahu, minta rekomendasi</option></select></div>
        <div class="field"><label for="school-date">Rencana tanggal</label><input id="school-date" name="date" type="text" maxlength="60" placeholder="Contoh: Februari 2027"></div>
      </div>
      <div class="form-actions">
        <button class="btn btn-wa btn-lg" type="submit">${icon("whatsapp")} Kirim via WhatsApp</button>
      </div>
      <div class="form-status" id="school-form-status" role="status" aria-live="polite"></div>
      <p class="disclaimer-small">Data hanya dipakai untuk menyusun proposal dan menghubungi PIC sekolah.</p>
    </form>
  </div>
</section>

${chrome.faqBlock(schoolFaq, { eyebrow: "FAQ sekolah", title: "Pertanyaan dari guru dan sekolah", id: "faq-sekolah" })}
${chrome.ctaBand({ title: "Mau dihitungkan untuk sekolah Anda?", text: "Kirim nama sekolah, kota, jumlah siswa, dan rencana tanggal lewat WhatsApp. Kami kirim proposal berisi rundown, fasilitas, dan harga final. Sekolah bisa memeriksanya dulu sebelum memutuskan.", waMsg: "Halo SAIL Academy Pare, kami ingin meminta proposal Paket untuk Sekolah.", primary: { href: "#minta-proposal", label: "Minta Proposal" } })}`;

  return chrome.layout({
    title: "Paket Sekolah Hospitality & Table Manner | SAIL Academy Pare",
    description: "Paket rombongan sekolah di Kediri dan Kampung Inggris Pare: Hotel Experience Day mulai Rp279.000/siswa, edu-trip, Hospitality English Camp, dan Career Day untuk SMK/SMA.",
    path: "/paket-sekolah/",
    active: "sekolah",
    image: "/assets/paket-sekolah.webp",
    imageAlt: "Rombongan siswa Indonesia belajar table manner bersama instruktur hospitality",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.schoolPackages(schoolPackages, "/paket-sekolah/"), schema.faqPage(schoolFaq)],
    body,
  });
}


/* ======================================================================
   SYARAT & KETENTUAN / KEBIJAKAN REFUND (final, berlaku 25 Des 2026)
   ====================================================================== */
const termsFaq = [
  { q: "Apakah deposit bisa kembali?", a: "Bisa, mengikuti tahap pembatalannya. Batal lebih dari 14 hari kalender sebelum kelas: deposit kembali dikurangi biaya admin Rp100.000. Batal 7–14 hari: deposit kembali 50%. Batal kurang dari 7 hari: deposit tidak kembali, tetapi bisa dialihkan satu kali ke angkatan berikutnya dalam 6 bulan. Bila lembaga yang membatalkan program atau OJT yang dijanjikan tidak tersedia, deposit kembali 100% tanpa biaya admin." },
  { q: "Apakah deposit SAIL sama dengan DP English Booster?", a: "Tidak. Deposit SAIL tetap Rp1.000.000 dan kursi angkatan terkunci setelah deposit terverifikasi. DP 30% minimal Rp250.000 adalah ketentuan program offline English Booster dan tidak berlaku untuk SAIL; refund deposit SAIL mengikuti tabel pada halaman ini." },
  { q: "Bagaimana kalau sudah mulai kelas lalu berhalangan?", a: "Tidak ada refund tunai untuk tahap yang sedang berjalan. Bila ada keadaan darurat yang bisa dibuktikan, sisa tahap yang belum dimulai dapat diajukan untuk dibekukan atau pindah angkatan satu kali." },
  { q: "Berapa kehadiran minimum di SAIL?", a: "Kehadiran minimum 85% adalah gerbang untuk melanjutkan tahap program. Peserta yang tidak memenuhi gerbang tidak otomatis mendapat refund; pilihan remedial, pengulangan, atau pindah jalur diputuskan tertulis sebelum tahap berikutnya ditagih." },
  { q: "Refund dikirim ke mana dan berapa lama?", a: "Refund Midtrans dikembalikan melalui transaksi atau metode asal bila memungkinkan; bila tidak, ditransfer ke rekening atas nama peserta atau pembayar setelah verifikasi. Prosesnya maksimal 7 hari kerja untuk transfer langsung dan 14 hari kerja untuk Midtrans sejak data rekening tujuan lengkap dan keputusan final." },
];

function termsPage() {
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Syarat & Ketentuan" },
  ];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Syarat & Ketentuan",
    h1: "Syarat & Ketentuan dan Kebijakan Refund",
    lead: "Ketentuan pendaftaran, deposit, pembatalan, pindah angkatan, kehadiran, dan refund SAIL Academy Pare — Program Pelatihan Hospitality & Kapal Pesiar. Baca halaman ini sebelum membayar, supaya tidak ada yang mengejutkan di tengah jalan.",
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <p><em>Berlaku mulai 25 Desember 2026.</em></p>

      <h2>1. Ketentuan yang berlaku untukmu</h2>
      <ul>
        <li>Ketentuan yang mengikat adalah ketentuan tertulis pada invoice, proposal, atau perjanjian saat kamu membayar. Perubahan kebijakan sesudahnya tidak berlaku surut tanpa persetujuanmu.</li>
        <li>Refund dihitung dari pembayaran yang benar-benar terverifikasi, dikurangi nilai layanan yang sudah kamu terima dan biaya pihak ketiga yang sudah terlanjur dibayar serta tidak dapat dikembalikan. Rinciannya kami kirim tertulis.</li>
        <li>Tidak ada biaya admin tersembunyi. Biaya administrasi pembatalan peserta adalah Rp100.000 per pendaftaran individu, hanya bila pembatalan diajukan setelah pembayaran terverifikasi dan sebelum kelas mulai sesuai tabel di bawah. Biaya ini tidak dikenakan bila lembaga yang membatalkan atau mengubah jadwal secara material.</li>
        <li>Biaya Midtrans atau payment gateway yang tidak dikembalikan penyedia hanya dipotong bila jumlahnya dapat dibuktikan dan sudah dijelaskan sebelum pembayaran. Bila tidak dapat dibuktikan, lembaga yang menanggungnya.</li>
        <li>Pengajuan refund atau pindah jadwal dilakukan tertulis melalui WhatsApp resmi SAIL Academy Pare di <a href="${chrome.waLink("Halo SAIL Academy Pare, saya ingin mengajukan refund/pindah jadwal.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="syarat_ketentuan">082231050400</a>. Pesan yang masuk pada jam layanan setiap hari 08.00–20.00 WIB dicatat sebagai tanggal pengajuan hari itu; pesan di luar jam layanan dicatat pada jam layanan berikutnya, kecuali keadaan darurat yang dapat dibuktikan.</li>
        <li>Keputusan di luar ketentuan halaman ini hanya diambil pimpinan lembaga dan dicatat tertulis.</li>
      </ul>

      <h2>2. Program utama 12 minggu: deposit dan pembatalan</h2>
      <p>Biaya program utama 12 minggu adalah Rp9.990.000, dibayar bertahap: deposit Rp1.000.000 setelah lolos konsultasi dan tes speaking, Rp4.500.000 sebelum kelas, dan Rp4.490.000 sebelum OJT. Rincian tahapnya ada di <a href="/biaya/">halaman Biaya</a>.</p>
      <p>Deposit SAIL ini berbeda dari DP program offline English Booster. Di SAIL, depositnya tetap Rp1.000.000 dan kursi angkatan terkunci setelah deposit terverifikasi; ketentuan refund-nya mengikuti tabel di bawah. DP English Booster (30%, minimal Rp250.000, sisa dibayar maksimal 3 hari sebelum kelas) berlaku untuk program English Booster dan tidak dipakai di SAIL.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Tahap pembatalan</th><th scope="col">Ketentuan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Batal sebelum kelas, lebih dari 14 hari kalender</th><td>Deposit kembali 100% dikurangi biaya admin Rp100.000. Pembayaran tahap lain kembali 100% dikurangi biaya pihak ketiga yang terbukti tidak dapat dikembalikan.</td></tr>
          <tr><th scope="row">Batal 7–14 hari kalender sebelum kelas</th><td>Deposit kembali 50%. Pembayaran di atas deposit kembali 100% dikurangi layanan yang sudah diterima dan biaya pihak ketiga yang terbukti.</td></tr>
          <tr><th scope="row">Batal kurang dari 7 hari kalender sebelum kelas</th><td>Deposit tidak kembali, tetapi dapat dialihkan satu kali ke angkatan berikutnya dalam 6 bulan. Pembayaran di atas deposit kembali dikurangi layanan yang sudah diterima dan biaya pihak ketiga yang terbukti.</td></tr>
          <tr><th scope="row">Setelah kelas berjalan</th><td>Tidak ada refund tunai untuk tahap yang sedang berjalan. Sisa tahap yang belum dimulai dapat dibekukan atau pindah angkatan satu kali karena keadaan darurat yang terbukti. Tahap sebelum OJT yang belum dipakai dikembalikan bila peserta tidak lulus gerbang dan tidak melanjutkan, dikurangi layanan yang sudah diterima.</td></tr>
          <tr><th scope="row">Lembaga membatalkan program atau OJT yang dijanjikan tidak tersedia</th><td>Seluruh pembayaran untuk layanan yang belum diterima dikembalikan 100%, termasuk deposit, tanpa biaya admin.</td></tr>
          <tr><th scope="row">Peserta tidak memenuhi gerbang program</th><td>Bukan otomatis refund. Pilihan remedial, pengulangan, atau pindah jalur diputuskan tertulis sebelum tahap berikutnya ditagih.</td></tr>
        </tbody>
      </table></div>
      <p>Modul yang sudah dibuka, camp yang sudah ditempati, dan layanan lain yang sudah diterima dinilai secara wajar dan dirinci dalam perhitungan. Tidak ada refund atas dokumen, medikal, visa, transport, atau biaya pihak ketiga lain yang kamu bayar langsung kepada pihak yang berhak dan sudah diproses, kecuali pihak tersebut mengembalikannya.</p>

      <h2>3. Kehadiran minimum 85% dan gerbang program</h2>
      <p>Kehadiran minimum peserta program utama adalah <strong>85%</strong>. Kehadiran ini menjadi gerbang untuk melanjutkan tahap program, termasuk menuju OJT. Bila kehadiran atau penilaianmu belum memenuhi gerbang, kami sampaikan pilihan remedial, pengulangan, atau pindah jalur secara tertulis sebelum tahap berikutnya ditagih, supaya kamu bisa memutuskan dengan informasi lengkap. Tidak memenuhi gerbang tidak otomatis berarti refund; ketentuan refund mengikuti tabel pada bagian 2.</p>

      <h2>4. Pindah angkatan dan perubahan jadwal</h2>
      <ul>
        <li>Deposit pada pembatalan kurang dari 7 hari sebelum kelas dapat dialihkan satu kali ke angkatan berikutnya dalam 6 bulan.</li>
        <li>Setelah kelas berjalan, pembekuan atau pindah angkatan satu kali dapat diajukan untuk sisa tahap yang belum dimulai bila ada keadaan darurat yang terbukti, mengikuti ketersediaan kuota angkatan tujuan.</li>
        <li>Bila lembaga mengubah hari atau jam secara material, perubahan diumumkan tertulis sesegera mungkin. Peserta yang tidak dapat mengikuti jadwal baru dapat memilih kelas pengganti, pindah angkatan, atau refund proporsional untuk bagian yang belum berjalan tanpa biaya admin.</li>
        <li>Kelas yang batal karena lembaga atau pengajar diganti penuh, bukan dihapus.</li>
      </ul>

      <h2>5. Rombongan sekolah dan institusi</h2>
      <p>Untuk <a href="/paket-sekolah/">paket rombongan sekolah</a>, ketentuan final wajib tertulis di proposal atau perjanjian. Bila proposal belum mengaturnya, ketentuan berikut yang berlaku:</p>
      <ul>
        <li>Batal lebih dari 30 hari kalender sebelum kegiatan: refund 100% dikurangi biaya pihak ketiga yang terbukti.</li>
        <li>Batal 15–30 hari kalender: refund 75% dari nilai kontrak yang sudah dibayar, dikurangi biaya pihak ketiga yang terbukti.</li>
        <li>Batal 7–14 hari kalender: refund 50%.</li>
        <li>Batal kurang dari 7 hari kalender: refund 25%, atau pindah tanggal satu kali dalam 6 bulan bila kapasitas tersedia.</li>
        <li>Pengurangan jumlah peserta setelah harga dikunci hanya dapat disesuaikan bila diajukan tertulis paling lambat 7 hari sebelum kegiatan dan tidak menurunkan minimum paket. Biaya camp, makan, atau transport yang sudah dipesan tetap ditagih sesuai bukti.</li>
        <li>Bila lembaga yang membatalkan, pembayaran untuk layanan yang belum diterima dikembalikan 100%, atau kegiatan dijadwalkan ulang sesuai pilihan sekolah.</li>
        <li>Keadaan kahar seperti bencana, larangan resmi, atau kondisi keselamatan diprioritaskan pindah tanggal; refund mengikuti biaya yang belum terpakai dan bukti pengeluaran.</li>
      </ul>

      <h2>6. Cara mengajukan refund atau pindah jadwal</h2>
      <ol>
        <li>Kirim nama, program, nomor invoice, alasan, dan pilihanmu (refund atau pindah jadwal) melalui WhatsApp resmi SAIL Academy Pare <a href="${chrome.waLink("Halo SAIL Academy Pare, saya ingin mengajukan refund/pindah jadwal.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="syarat_ketentuan">082231050400</a> pada jam layanan setiap hari 08.00–20.00 WIB. Untuk keperluan tertulis lain, email kami <a href="mailto:sailacademypare@gmail.com">sailacademypare@gmail.com</a>.</li>
        <li>Admin mencatat tanggal pengajuan dan memeriksa data kehadiran, layanan yang sudah diterima, serta fasilitas yang sudah dipakai.</li>
        <li>Keputusan dan rincian perhitungan dikirim tertulis maksimal <strong>3 hari kerja</strong> setelah data lengkap.</li>
        <li>Refund yang disetujui diproses maksimal <strong>7 hari kerja</strong> untuk transfer langsung dan maksimal <strong>14 hari kerja</strong> untuk Midtrans, terhitung sejak data rekening tujuan lengkap dan keputusan final. Waktu dana masuk setelah dilepas mengikuti bank atau payment gateway.</li>
        <li><strong>Midtrans:</strong> refund dikembalikan melalui transaksi atau metode asal bila fitur dan status transaksi memungkinkan, tanpa biaya tambahan di luar potongan yang sudah disetujui tertulis. Bila refund Midtrans tidak tersedia karena status atau metode, pengembalian dilakukan lewat transfer ke rekening atas nama peserta atau pembayar setelah verifikasi.</li>
        <li><strong>Transfer langsung:</strong> refund dikirim ke rekening atas nama peserta atau pembayar asal setelah diverifikasi. Kami tidak pernah meminta PIN, OTP, password, atau data kartu.</li>
        <li>Bukti refund, persetujuan, dan perhitungan disimpan pada invoice dan catatan administrasi lembaga.</li>
      </ol>

      <p class="disclaimer-small">Tidak ada biaya penempatan. Penerimaan, jadwal berangkat, dan penempatan adalah keputusan perusahaan kapal pesiar dan agen resmi; program ini tidak menjanjikan diterima, kapal tertentu, gaji tertentu, atau tanggal berangkat. SAIL Academy Pare adalah unit program LKP English Booster; izin operasional Bahasa Inggris No. 421.9/7987/418.20/2024, penambahan program hospitality dalam proses pengajuan.</p>
    </div>
  </div>
</section>
${chrome.faqBlock(termsFaq, { eyebrow: "FAQ refund", title: "Pertanyaan seputar refund dan pindah jadwal", id: "faq" })}
${chrome.ctaBand({ title: "Masih ragu sebelum membayar?", text: "Tanyakan dulu lewat WhatsApp. Admin menjelaskan tahap pembayaran, ketentuan deposit, dan jadwal angkatan berikutnya sebelum kamu memutuskan.", waMsg: "Halo SAIL Academy Pare, saya ingin tanya ketentuan deposit dan refund program 12 minggu." })}`;

  return chrome.layout({
    title: "Syarat & Ketentuan dan Kebijakan Refund | SAIL Academy Pare",
    description: "Syarat dan ketentuan SAIL Academy Pare: deposit, pembatalan, pindah angkatan, kehadiran minimum 85%, rombongan, dan proses refund.",
    path: "/syarat-ketentuan/",
    active: "",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(termsFaq)],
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
      <p>Saat kamu mengisi Cek Kelayakan atau formulir lama, data yang kamu kirim dapat mencakup nama, usia, pendidikan, domisili, pilihan jalur, pengalaman, kesiapan program, rencana mulai, nomor WhatsApp, dan pesan yang kamu tulis. Form Cek Kelayakan di situs ini menyusun pesan WhatsApp; data baru terkirim saat kamu menekan kirim di WhatsApp. Kami juga mencatat informasi atribusi seperti sumber kunjungan (UTM), halaman asal, dan perujuk (referrer) untuk mengetahui dari mana pengunjung datang ke situs ini.</p>
      <h2>2. Cara kami menggunakan data</h2>
      <ul>
        <li>Menghubungi kamu terkait konsultasi, jadwal, biaya, pendaftaran, dan informasi program.</li>
        <li>Mengelola dan menindaklanjuti permintaan konsultasi.</li>
        <li>Melihat jumlah kunjungan dan pendaftaran secara keseluruhan, tanpa mengidentifikasi individu.</li>
      </ul>
      <p>Kami tidak menjual atau menyewakan data pribadimu kepada pihak ketiga.</p>
      <h2>3. Dasar hukum</h2>
      <p>Pengolahan data dilakukan berdasarkan persetujuan yang kamu berikan saat mengirim formulir dan ketentuan yang berlaku, termasuk Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.</p>
      <h2>4. Cookie, analitik, dan piksel iklan</h2>
      <p>Kami dapat menggunakan cookie dan teknologi pelacakan dari layanan berikut untuk mengukur kunjungan situs dan hasil iklan:</p>
      <ul>
        <li><strong>Google</strong> (Analytics dan Google Ads): mengukur kunjungan dan konversi.</li>
        <li><strong>Meta</strong> (Facebook dan Instagram): mengukur hasil iklan dan menampilkan iklan ke orang yang pernah mengunjungi situs.</li>
        <li><strong>TikTok</strong>: mengukur hasil iklan dan konten.</li>
        <li><strong>Pinterest</strong>: mengukur hasil iklan dan rekomendasi konten.</li>
        <li><strong>LinkedIn</strong>: mengukur hasil iklan dan pendaftaran.</li>
      </ul>
      <p>Pelacakan iklan dan analitik hanya aktif setelah kamu menekan tombol <strong>Terima</strong> pada banner persetujuan cookie. Jika kamu menolak, piksel tidak dimuat. Kamu dapat mengubah pilihan kapan saja melalui tautan <strong>Pengaturan Cookie</strong> di bagian bawah halaman.</p>
      <h2>5. Berapa lama data disimpan</h2>
      <p>Data konsultasi/pendaftaran disimpan selama diperlukan untuk menindaklanjuti permintaan dan memenuhi kewajiban administrasi lembaga. Kamu dapat meminta penghapusan data kapan saja.</p>
      <h2>6. Hak kamu</h2>
      <ul>
        <li>Meminta informasi tentang data pribadi yang kami simpan.</li>
        <li>Meminta perbaikan data yang tidak akurat.</li>
        <li>Meminta penghapusan data pribadimu.</li>
        <li>Menarik persetujuan pemrosesan data.</li>
      </ul>
      <h2>7. Keamanan data</h2>
      <p>Akses ke data konsultasi/pendaftaran dibatasi hanya untuk admin yang berwenang dan dilindungi dengan autentikasi. Data disimpan pada layanan cloud yang kami gunakan untuk operasional situs.</p>
      <h2>8. Hubungi kami</h2>
      <p>Untuk pertanyaan atau permintaan terkait data pribadi, hubungi kami melalui <a href="/kontak/">halaman Kontak</a>${site.contact.email ? ` atau email <a href="mailto:${chrome.esc(site.contact.email)}">${chrome.esc(site.contact.email)}</a>` : ""}.</p>
    </div>
  </div>
</section>`;

  return chrome.layout({
    title: "Kebijakan Privasi | SAIL Academy Pare",
    description: "Kebijakan privasi SAIL Academy Pare: data yang dikumpulkan, penggunaan data, cookie dan piksel iklan, serta hak pengguna.",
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
    title: "Halaman Tidak Ditemukan | SAIL Academy Pare",
    description: "Halaman yang kamu cari tidak ditemukan di situs SAIL Academy Pare. Kembali ke beranda atau lihat program kursus kapal pesiar dan perhotelan kami.",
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
    { loc: "/kalkulator-biaya/", lastmod: TODAY, priority: "0.8", changefreq: "monthly" },
    { loc: "/paket-sekolah/", lastmod: TODAY, priority: "0.9", changefreq: "monthly" },
    { loc: "/pendaftaran/", lastmod: TODAY, priority: "0.8", changefreq: "monthly" },
    { loc: "/tentang/", lastmod: TODAY, priority: "0.6", changefreq: "monthly" },
    { loc: "/kontak/", lastmod: TODAY, priority: "0.6", changefreq: "monthly" },
    { loc: "/blog/", lastmod: articles[0].updated || articles[0].date, priority: "0.8", changefreq: "weekly" },
    ...articles.map((a) => ({ loc: `/blog/${a.slug}/`, lastmod: a.updated || a.date, priority: "0.7", changefreq: "monthly" })),
    { loc: "/syarat-ketentuan/", lastmod: TODAY, priority: "0.4", changefreq: "yearly" },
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

Lokasi: Kampung Inggris, Pare, Kediri, Jawa Timur, Indonesia.
Kontak: WhatsApp ${site.contact.whatsappDisplay}${site.contact.email ? " · " + site.contact.email : ""}
Ketentuan sertifikat: program offline di Pare termasuk camp, modul, dan sertifikat fisik sesuai program setelah peserta menyelesaikan program dan penilaian sesuai ketentuan. Bila kelas dibuka online, termasuk modul dan e-sertifikat; sertifikat fisik (hard certificate) bisa diminta dengan ongkos kirim ditanggung peserta, tanpa camp. Paket sekolah/rombongan offline termasuk sertifikat fisik sesuai proposal; makan mengikuti paket atau ditambah bila diminta.

## Halaman utama
- [Beranda](${chrome.absoluteUrl("/")}): ringkasan program kursus kapal pesiar dan perhotelan di Kampung Inggris Pare.
- [Program](${chrome.absoluteUrl("/program/")}): daftar semua program pelatihan.
- [Biaya](${chrome.absoluteUrl("/biaya/")}): komponen biaya kursus dan cara mendapatkan rincian harga terbaru.
- [Kalkulator Biaya Total](${chrome.absoluteUrl("/kalkulator-biaya/")}): estimasi biaya program plus dokumen pelaut (paspor, BST, SAT, CCM, medical, visa) dan checklist dokumen.
- [Kalkulator Biaya Total](${chrome.absoluteUrl("/kalkulator-biaya/")}): estimasi biaya program plus dokumen pelaut (paspor, BST, SAT, CCM, medical, visa) dan checklist dokumen.
- [Paket untuk Sekolah](${chrome.absoluteUrl("/paket-sekolah/")}): Hotel Experience Day, edu-trip, camp, Career Day, kalkulator estimasi, dan permintaan proposal untuk SMK/SMA.
- [Cek Kelayakan 1 Menit](${chrome.absoluteUrl("/pendaftaran/")}): cek awal calon peserta sebelum konsultasi WhatsApp dan tes speaking singkat.
- [Tentang](${chrome.absoluteUrl("/tentang/")}): profil dan prinsip lembaga.
- [Kontak](${chrome.absoluteUrl("/kontak/")}): WhatsApp, lokasi Kampung Inggris Pare, dan peta.
- [Syarat & Ketentuan dan Kebijakan Refund](${chrome.absoluteUrl("/syarat-ketentuan/")}): ketentuan deposit, pembatalan, pindah angkatan, kehadiran minimum 85%, rombongan, dan proses refund SAIL Academy Pare, berlaku 25 Desember 2026.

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
        { src: "/assets/favicon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/assets/favicon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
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
  Cache-Control: public, max-age=0, must-revalidate

/scripts/*
  Cache-Control: public, max-age=0, must-revalidate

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
  // Terbit + terjadwal. Artikel terjadwal ikut di-seed dengan published_at di
  // masa depan; query publik di functions/_lib/schedule.js yang menahan mereka
  // sampai tanggalnya tiba, jadi tidak perlu ada cron atau edit DB lagi.
  const all = articles.concat(scheduled);
  const rows = all.map((a) => {
    const norm = normalizePost(a);
    const due = a.date > TODAY ? " (terjadwal)" : "";
    return `-- ${a.date}${due}: ${a.title}\nINSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('${sqlEscape(a.slug)}', '${sqlEscape(a.title)}', '${sqlEscape(a.excerpt)}', '${sqlEscape(a.body)}', '${sqlEscape(a.category)}', 'published', '${sqlEscape(norm.metaTitle)}', '${sqlEscape(norm.metaDescription)}', '${sqlEscape(a.date)}T08:00:00.000Z', '${sqlEscape(a.date)}T08:00:00.000Z', '${sqlEscape((a.updated || a.date) + "T08:00:00.000Z")}');`;
  });
  return `-- Seed artikel ke tabel posts. Aman dijalankan berulang (INSERT OR IGNORE).
-- Berisi ${articles.length} artikel terbit dan ${scheduled.length} artikel terjadwal (published_at di masa depan).
-- Artikel terjadwal otomatis tampil saat tanggalnya tiba — lihat functions/_lib/schedule.js.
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
  copyDir(path.join(ROOT, "src", "downloads"), path.join(DIST, "downloads"));
  copyDir(path.join(ROOT, "src", "admin"), path.join(DIST, "admin"));

  // pages
  route("/", homePage());
  route("/program/", programIndexPage());
  programs.forEach((p) => route(`/program/${p.slug}/`, programPage(p)));
  route("/biaya/", biayaPage());
  route("/kalkulator-biaya/", kalkulatorPage());
  route("/paket-sekolah/", paketSekolahPage());
  route("/tentang/", tentangPage());
  route("/kontak/", kontakPage());
  route("/pendaftaran/", pendaftaranPage());
  route("/syarat-ketentuan/", termsPage());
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
  write("_redirects", "/daftar /pendaftaran/ 301\n/daftar/ /pendaftaran/ 301\n/kebijakan-refund /syarat-ketentuan/ 301\n/kebijakan-refund/ /syarat-ketentuan/ 301\n/program/front-office /program/perhotelan/ 301\n/program/front-office/ /program/perhotelan/ 301\n");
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
