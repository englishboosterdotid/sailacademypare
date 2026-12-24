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
    a: "SAIL Academy Pare adalah program persiapan hospitality dan kapal pesiar di Kampung Inggris, Pare, Kediri, dengan fokus F&B Service, Housekeeping, bahasa Inggris layanan tamu, dan latihan interview.",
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
    a: "Di Kampung Inggris, Pare, Kabupaten Kediri, Jawa Timur.",
  },
  {
    q: "Bagaimana cara mendaftar?",
    a: "Mulai dari Cek Kelayakan 1 Menit, lanjut konsultasi WhatsApp, tes speaking singkat, lalu pendaftaran bila programnya cocok.",
  },
];

function heroArt() {
  return `<div class="hero-art reveal">
  <div class="hero-art-frame">
    <img class="hero-photo" src="/assets/hero-kapal-pesiar.webp" alt="Peserta pelatihan hospitality Indonesia mengenakan seragam navy dan merah di dek kapal pesiar" width="1600" height="900" fetchpriority="high" decoding="async">
  </div>
  <div class="float-card fc-1">${icon("mapPin")}<span>Kampung Inggris, Pare<small>Kediri, Jawa Timur</small></span></div>
  <div class="float-card fc-2">${icon("message")}<span>Latihan interview<small>CV, simulasi, persiapan dokumen</small></span></div>
</div>`;
}

function homePage() {
  const crumbs = [{ name: "Beranda" }];
  const latest = articles.slice(0, 3);
  const trust = [
    { label: "Metode", title: "Kelas kecil, banyak praktik", desc: "Materi mengikuti urutan kerja nyata di hotel dan kapal pesiar." },
    { label: "Persiapan seleksi", title: "CV dan simulasi interview", desc: "Latihan menjawab pertanyaan penguji dalam bahasa Inggris." },
    { label: "Untuk sekolah", title: "Hotel Experience Day", desc: "Table manner, hotel tour, dan English for guest service untuk rombongan siswa." },
    { label: "Lokasi", title: "Pare, Kabupaten Kediri", desc: "Suasana belajar yang mendukung latihan bahasa Inggris setiap hari." },
  ];

  const body = `<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Hospitality &amp; Kapal Pesiar · Kampung Inggris Pare</p>
      <h1>Kursus Kapal Pesiar &amp; Perhotelan di <em>Kampung Inggris Pare</em></h1>
      <p class="hero-lead">Pelatihan praktis untuk pemula: bahasa Inggris hospitality, housekeeping, food &amp; beverage, front office, sampai latihan interview. Siapkan karier di kapal pesiar atau hotel, dimulai dari Pare.</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="/pendaftaran/">Cek Kelayakan 1 Menit ${icon("arrowRight")}</a>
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
      <li class="step"><span class="step-num">1</span><h3>Cek kelayakan 1 menit</h3><p>Isi usia, pendidikan, domisili, pengalaman, dan rencana mulai. Lanjut konsultasi WhatsApp.</p></li>
      <li class="step"><span class="step-num">2</span><h3>Belajar keterampilan inti</h3><p>Housekeeping, F&amp;B, front office, atau bahasa Inggris hospitality, dengan porsi praktik langsung.</p></li>
      <li class="step"><span class="step-num">3</span><h3>Latihan bahasa Inggris</h3><p>Percakapan tamu, istilah operasional, dan simulasi situasi kerja sehari-hari.</p></li>
      <li class="step"><span class="step-num">4</span><h3>CV &amp; simulasi interview</h3><p>Menulis CV format cruise/hotel dan berlatih menjawab pertanyaan interview yang sering muncul.</p></li>
      <li class="step"><span class="step-num">5</span><h3>Siap melamar kerja</h3><p>Memahami alur rekrutmen resmi, dokumen, dan cara menghindari penipuan lowongan.</p></li>
    </ol>
  </div>
</section>

${(site.testimonials || []).length ? `<section class="section section-sand" id="testimoni"><div class="container">${chrome.sectionHead({ eyebrow: "Kata alumni", title: "Cerita dari mereka yang sudah melangkah", align: "center" })}<div class="grid grid-3">${site.testimonials.map((t) => `<figure class="value-card" style="margin:0"><blockquote style="margin:0 0 .8rem;font-size:.95rem">“${chrome.esc(t.quote)}”</blockquote><figcaption><strong>${chrome.esc(t.name)}</strong><br><span style="font-size:.82rem;color:var(--muted)">${chrome.esc(t.role || t.program || "")}</span></figcaption></figure>`).join("")}</div></div></section>` : ""}

<section class="section" id="paket-sekolah">
  <div class="container school-hero-grid">
    <div>
      <p class="eyebrow">Untuk sekolah</p>
      <h2>Hotel Experience Day untuk rombongan siswa</h2>
      <p class="lead" style="color:var(--muted)">Satu hari belajar table manner, hotel tour, service etiquette, dan English for guest service. Minimal 30 siswa, Rp279.000 per siswa, belum termasuk transport dari sekolah.</p>
      <ul class="check-list dark">
        <li>${icon("checkCircle")} Cocok untuk SMK Perhotelan, Kuliner, Usaha Layanan Wisata, dan SMA</li>
        <li>${icon("checkCircle")} Sertifikat, dokumentasi, dan laporan singkat untuk sekolah</li>
        <li>${icon("checkCircle")} Guru pendamping gratis 1 per 20 siswa</li>
      </ul>
      <div class="hero-actions" style="margin-top:1.2rem">
        <a class="btn btn-primary" href="/paket-sekolah/">Lihat Paket Sekolah ${icon("arrowRight")}</a>
        <a class="btn btn-wa" href="${chrome.waLink("Halo SAIL Academy Pare, kami ingin meminta proposal Paket untuk Sekolah.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="home_school">${icon("whatsapp")} Minta Proposal</a>
      </div>
    </div>
    <img class="feature-photo" src="/assets/paket-sekolah.webp" alt="Rombongan siswa Indonesia belajar table manner bersama instruktur hospitality" width="1280" height="960" loading="lazy" decoding="async">
  </div>
</section>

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
      "Program hospitality dan kapal pesiar di Kampung Inggris, Pare. F&B Service, Housekeeping, English for hospitality, latihan interview, dan paket untuk sekolah.",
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
  primary: { href: "/pendaftaran/?program=" + p.slug, label: "Cek Kelayakan 1 Menit" },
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
    h1: "Program Hospitality &amp; Kapal Pesiar di Kampung Inggris Pare",
    lead: "SAIL Academy Pare membantu pemula menyiapkan keterampilan hospitality, bahasa Inggris layanan tamu, dan kesiapan interview untuk hotel dan kapal pesiar.",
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
      ${site.permit.number ? `<div class="legal-box"><h3>Legalitas</h3><p>${chrome.esc(site.permit.label)}: ${chrome.esc(site.permit.number)}.</p></div>` : `<div class="info-card"><h3>Untuk rombongan sekolah</h3><p>Hotel Experience Day, edu-trip, camp, dan Career Day untuk SMK/SMA.</p><p><a href="/paket-sekolah/">Lihat Paket untuk Sekolah →</a></p></div>`}
      <div class="info-card">
        <h3>Informasi singkat</h3>
        <ul class="check-list dark">
          <li>${icon("mapPin")}<span>${chrome.esc(site.contact.address.street)}, ${chrome.esc(site.contact.address.city)}, ${chrome.esc(site.contact.address.region)}</span></li>
          ${site.contact.hours ? `<li>${icon("clock")}<span>${chrome.esc(site.contact.hours)}</span></li>` : ""}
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
    title: "Tentang SAIL Academy Pare | Hospitality & Kapal Pesiar",
    description:
      "Kenali SAIL Academy Pare di Kampung Inggris, Pare, Kediri: cara mengajar, prinsip, program hospitality, dan paket kegiatan untuk sekolah.",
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
    h1: "Hubungi SAIL Academy Pare",
    lead: "Tanya program, biaya, jadwal, atau paket sekolah lewat WhatsApp. Untuk kunjungan, buat janji dulu agar admin bisa menyiapkan waktu.",
  })}
<section class="section section-white">
  <div class="container contact-grid">
    <div>
      <p class="eyebrow">Kontak langsung</p>
      <h2>Chat WhatsApp atau buat janji kunjungan</h2>
      <ul class="contact-list" style="margin-top:1.2rem">
        <li>${icon("whatsapp")}<div><strong>WhatsApp</strong><a href="${chrome.waLink()}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kontak">${chrome.esc(site.contact.whatsappDisplay)}</a><br><span style="font-size:.84rem;color:var(--muted)">Respons tercepat pada jam kerja</span></div></li>
        ${site.contact.email ? `<li>${icon("mail")}<div><strong>Email</strong><a href="mailto:${chrome.esc(site.contact.email)}">${chrome.esc(site.contact.email)}</a></div></li>` : ""}
        <li>${icon("mapPin")}<div><strong>Alamat</strong>${chrome.esc(site.contact.address.street)}, ${chrome.esc(site.contact.address.city)}, ${chrome.esc(site.contact.address.region)}${site.contact.address.postalCode ? " " + chrome.esc(site.contact.address.postalCode) : ""}</div></li>
        ${site.contact.hours ? `<li>${icon("clock")}<div><strong>Jam operasional</strong>${chrome.esc(site.contact.hours)}</div></li>` : ""}
      </ul>
      <div class="contact-social" data-contact-social${socialRow ? "" : " hidden"}>

        <div class="social-row" data-social-links${socialRow ? "" : " hidden"}>${socialRow}</div>
      </div>
      <div class="hero-actions" style="margin-top:1.5rem">
        <a class="btn btn-wa" href="${chrome.waLink("Halo Sail Academy Pare, saya ingin bertanya.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kontak_btn">${icon("whatsapp")} Chat WhatsApp</a>
        <a class="btn btn-outline" href="/pendaftaran/">Cek Kelayakan 1 Menit</a>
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
    lead: "Jawab delapan hal singkat. Setelah itu lanjut konsultasi WhatsApp, tes speaking singkat, lalu pendaftaran bila programnya cocok. Belum ada pembayaran di tahap ini.",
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
        <h3>Alurnya</h3>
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
        <p>Lihat harga program reguler sebelum konsultasi agar pembahasannya lebih konkret.</p>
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
    name: "Hotel Experience Day",
    duration: "1 hari",
    minimum: 30,
    priceFrom: 279000,
    priceLabel: "Rp279.000",
    unit: "per siswa",
    featured: true,
    description: "Table manner menu bertahap, hotel tour, service etiquette, grooming, dan English for guest service dalam satu hari.",
    includes: ["Table manner dengan menu bertahap", "Hotel tour sesuai izin dan area yang tersedia", "Service etiquette dan grooming", "English for guest service", "Sertifikat, dokumentasi, dan laporan singkat", "Guru pendamping gratis 1 per 20 siswa"],
    note: "Belum termasuk transport dari sekolah.",
  },
  {
    id: "one-day-edu-trip",
    name: "One Day Edu-Trip",
    duration: "1 hari",
    minimum: 35,
    priceFrom: 349000,
    priceLabel: "Rp349.000–399.000",
    unit: "per siswa",
    description: "Hotel Experience Day ditambah Kampung Inggris, trial speaking, dan rekreasi ringan di Kediri bila waktu cukup.",
    includes: ["Seluruh isi Hotel Experience Day", "Tur Kampung Inggris Pare", "Trial speaking class", "Simpang Lima Gumul untuk foto/rekreasi ringan bila waktu", "Sertifikat, dokumentasi, dan laporan singkat"],
    note: "Belum termasuk bus dari kota asal.",
  },
  {
    id: "hospitality-edu-trip-2d1n",
    name: "Hospitality Edu-Trip 2D1N",
    duration: "2 hari 1 malam",
    minimum: 35,
    priceFrom: 749000,
    priceLabel: "Rp749.000–899.000",
    unit: "per siswa",
    description: "Dua hari untuk sekolah luar Kediri: Kampung Inggris, pengalaman hotel, praktik dasar, dan rekreasi Kediri.",
    includes: ["Kampung Inggris dan speaking challenge", "Hotel experience dan table manner", "Praktik dasar F&B/Housekeeping atau career session", "Rekreasi Kediri sesuai rundown", "Sertifikat, dokumentasi, dan laporan singkat"],
    note: "Belum termasuk bus kota asal. Harga final tergantung penginapan, makan, tiket, dan transport lokal.",
  },
  {
    id: "hospitality-english-camp",
    name: "Hospitality English Camp",
    duration: "5 hari",
    minimum: 25,
    priceFrom: 1250000,
    priceLabel: "Rp1.250.000–1.490.000",
    unit: "per siswa",
    description: "Camp lima hari untuk speaking hospitality, praktik departemen, grooming, interview dasar, dan final role-play.",
    includes: ["Speaking hospitality setiap hari", "Praktik dasar F&B Service dan Housekeeping", "Grooming dan interview dasar", "Table manner dan hotel tour", "Final role-play", "Camp, makan, modul, kaos, sertifikat, dokumentasi, dan laporan bila tertulis dalam proposal final"],
    note: "Belum termasuk transport dari sekolah.",
  },
  {
    id: "career-day",
    name: "Career Day di Sekolah",
    duration: "Setengah hari",
    minimum: 50,
    priceFrom: 3000000,
    priceLabel: "Rp3–5 juta",
    unit: "per rombongan",
    description: "Tim datang ke sekolah untuk mengenalkan karier hotel dan kapal pesiar, English interview dasar, dan simulasi layanan tamu.",
    includes: ["Pengenalan karier hotel dan kapal pesiar", "English interview dasar", "Simulasi menyapa dan melayani tamu", "Table setting sederhana", "Sesi tanya jawab untuk siswa dan guru"],
    note: "Belum termasuk transport tim ke sekolah.",
  },
];

const schoolFaq = [
  { q: "Sekolah apa saja yang cocok mengikuti paket ini?", a: "Terutama SMK Perhotelan, Kuliner/Tata Boga, dan Usaha Layanan Wisata. SMA juga bisa, terutama untuk Hotel Experience Day, edu-trip, dan Career Day." },
  { q: "Apakah harga sudah termasuk bus dari sekolah?", a: "Belum, kecuali tertulis dalam proposal final. Harga di halaman ini belum termasuk bus dari kota asal agar sekolah bebas memakai transport sendiri atau meminta kami membantu mencarikan mitra transport." },
  { q: "Apakah guru pendamping membayar?", a: "Untuk Hotel Experience Day, guru pendamping gratis dengan rasio 1 per 20 siswa. Rasio paket lain mengikuti proposal final." },
  { q: "Bagaimana dengan alergi makanan dan kondisi kesehatan siswa?", a: "Sekolah mengirim daftar alergi dan kondisi kesehatan penting sebelum kegiatan. Menu dan aktivitas disesuaikan sejauh memungkinkan dan dikonfirmasi dalam proposal." },
  { q: "Apakah siswa boleh difoto dan divideo?", a: "Dokumentasi dilakukan mengikuti izin sekolah dan orang tua/wali. Sekolah menyampaikan batasan foto/video sebelum kegiatan dimulai." },
  { q: "Kapan harga final dikunci?", a: "Setelah jumlah siswa, tanggal, rundown, transport, penginapan, makan, dan tiket yang dibutuhkan jelas. Harga dan fasilitas final dituangkan dalam proposal tertulis." },
];

function paketSekolahPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Paket untuk Sekolah" }];
  const cards = schoolPackages.map((pkg) => `<article class="school-card${pkg.featured ? " featured" : ""}" id="${pkg.id}">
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
      <p class="lead">Table manner, hotel tour, English for guest service, dan pengenalan karier hospitality. Pilih kegiatan satu hari di Kediri, edu-trip, camp lima hari, atau Career Day di sekolah.</p>
      <div class="hero-actions">
        <a class="btn btn-wa btn-lg" href="#minta-proposal">${icon("whatsapp")} Minta Proposal</a>
        <a class="btn btn-outline-light btn-lg" href="#kalkulator">Hitung Estimasi</a>
      </div>
    </div>
    <img class="feature-photo" src="/assets/paket-sekolah.webp" alt="Siswa Indonesia belajar table manner dalam rombongan sekolah" width="1280" height="960" fetchpriority="high" decoding="async">
  </div>
</section>

<section class="section">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Pilihan paket", title: "Lima format kegiatan", lead: "Harga berikut adalah titik awal perhitungan. Rincian final mengikuti jumlah siswa, tanggal, dan fasilitas yang disepakati tertulis.", align: "center" })}
    <div class="school-packages">${cards}</div>
    <p class="disclaimer-small">Harga dan rundown final mengikuti ketersediaan hotel, jumlah peserta, dan kesepakatan tertulis. Transport, penginapan, makan, dan tiket hanya termasuk bila tertulis dalam proposal.</p>
  </div>
</section>

<section class="section section-sand">
  <div class="container school-hero-grid">
    <div>
      <p class="eyebrow">Hotel Experience Day</p>
      <h2>Rundown satu hari, 08.00–13.00</h2>
      <p class="lead" style="color:var(--muted)">Format ini paling sederhana untuk kunjungan industri SMK Perhotelan, Kuliner, Usaha Layanan Wisata, dan SMA.</p>
      <div class="photo-grid">
        <img class="feature-photo" src="/assets/fb-service.webp" alt="Praktik F&B Service dan table setup" width="1280" height="960" loading="lazy" decoding="async">
        <img class="feature-photo" src="/assets/housekeeping.webp" alt="Praktik housekeeping merapikan kamar hotel" width="1280" height="960" loading="lazy" decoding="async">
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
          <tr><th>12.45–13.00</th><td>Foto bersama dan sertifikat</td></tr>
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
            ${schoolPackages.map((pkg) => `<option value="${pkg.id}" data-name="${chrome.esc(pkg.name)}" data-min="${pkg.minimum}" data-price="${pkg.priceFrom}" data-unit="${pkg.id === "career-day" ? "rombongan" : "siswa"}">${chrome.esc(pkg.name)} — mulai ${chrome.esc(pkg.priceLabel)} ${chrome.esc(pkg.unit)}</option>`).join("")}
          </select>
        </div>
        <div class="field field-full">
          <label for="calc-students">Jumlah siswa</label>
          <input id="calc-students" name="students" type="number" min="1" max="1000" value="40" inputmode="numeric">
          <small id="calc-note"></small>
        </div>
      </div>
      <div class="calc-result" aria-live="polite">
        <span>Estimasi mulai</span><br><strong id="calc-total">Rp0</strong>
        <p id="calc-detail"></p>
      </div>
      <div class="form-actions">
        <a class="btn btn-wa btn-lg" id="calc-wa" href="${chrome.waLink("Halo SAIL Academy Pare, kami ingin meminta proposal Paket untuk Sekolah.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="school_calculator">${icon("whatsapp")} Kirim Estimasi via WhatsApp</a>
      </div>
      <p class="disclaimer-small">Estimasi memakai harga mulai dan jumlah minimum paket. Harga final mengikuti proposal tertulis.</p>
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
${chrome.ctaBand({ title: "Mau kami hitungkan untuk sekolahmu?", text: "Kirim nama sekolah, kota, jumlah siswa, dan rencana tanggal. Proposal akan merinci rundown, fasilitas, dan harga final.", waMsg: "Halo SAIL Academy Pare, kami ingin meminta proposal Paket untuk Sekolah.", primary: { href: "#minta-proposal", label: "Minta Proposal" } })}`;

  return chrome.layout({
    title: "Paket Sekolah Hospitality & Table Manner | SAIL Academy Pare",
    description: "Paket rombongan sekolah di Kediri dan Kampung Inggris Pare: Hotel Experience Day Rp279.000/siswa, edu-trip, Hospitality English Camp, dan Career Day untuk SMK/SMA.",
    path: "/paket-sekolah/",
    active: "sekolah",
    image: "/assets/paket-sekolah.webp",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.schoolPackages(schoolPackages, "/paket-sekolah/"), schema.faqPage(schoolFaq)],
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
      <p>Saat kamu mengisi Cek Kelayakan atau formulir lama, data yang kamu kirim dapat mencakup nama, usia, pendidikan, domisili, pilihan jalur, pengalaman, kesiapan program, rencana mulai, nomor WhatsApp, dan pesan yang kamu tulis. Form Cek Kelayakan di situs ini menyusun pesan WhatsApp; data baru terkirim saat kamu menekan kirim di WhatsApp. Kami juga mencatat informasi atribusi seperti sumber kunjungan (UTM), halaman asal, dan perujuk (referrer) untuk memahami efektivitas informasi yang kami sampaikan.</p>
      <h2>2. Cara kami menggunakan data</h2>
      <ul>
        <li>Menghubungi kamu terkait konsultasi, jadwal, biaya, pendaftaran, dan informasi program.</li>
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
    { loc: "/paket-sekolah/", lastmod: TODAY, priority: "0.9", changefreq: "monthly" },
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

Lokasi: Kampung Inggris, Pare, Kediri, Jawa Timur, Indonesia.
Kontak: WhatsApp ${site.contact.whatsappDisplay}${site.contact.email ? " · " + site.contact.email : ""}

## Halaman utama
- [Beranda](${chrome.absoluteUrl("/")}): ringkasan program kursus kapal pesiar dan perhotelan di Kampung Inggris Pare.
- [Program](${chrome.absoluteUrl("/program/")}): daftar semua program pelatihan.
- [Biaya](${chrome.absoluteUrl("/biaya/")}): komponen biaya kursus dan cara mendapatkan rincian harga terbaru.
- [Paket untuk Sekolah](${chrome.absoluteUrl("/paket-sekolah/")}): Hotel Experience Day, edu-trip, camp, Career Day, kalkulator estimasi, dan permintaan proposal untuk SMK/SMA.
- [Cek Kelayakan 1 Menit](${chrome.absoluteUrl("/pendaftaran/")}): cek awal calon peserta sebelum konsultasi WhatsApp dan tes speaking singkat.
- [Tentang](${chrome.absoluteUrl("/tentang/")}): profil dan prinsip lembaga.
- [Kontak](${chrome.absoluteUrl("/kontak/")}): WhatsApp, lokasi Kampung Inggris Pare, dan peta.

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
  route("/paket-sekolah/", paketSekolahPage());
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
