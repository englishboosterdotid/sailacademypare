// Halaman /program/ (indeks) dan /program/<slug>/ (detail).
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { pageHero, stripHeroBreadcrumb, roadmapSection, compareBlock } = require("../../lib/ui.js");
const { programs } = require("../content/programs.js");
const { pricing, rp } = require("../content/pricing.js");

const TAHAP1 = "/program/bahasa-inggris-kapal-pesiar/";

function programIndexPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Program" }];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Program pelatihan",
    h1: "Program SAIL Academy Pare",
    lead: `Program utamanya Program Kru Kapal Pesiar 12 Minggu dengan empat tahap: 4 minggu bahasa Inggris, 6 minggu praktik departemen, 2 minggu interview, lalu OJT hotel. Yang bisa didaftarkan sekarang adalah Tahap 1 (4 minggu, ${rp(
      pricing.tahap1.priceFrom
    )}, camp sudah termasuk) dan Marlins & Interview Sprint. Tahap 2–3 dan OJT menunggu perluasan izin.`,
  })}
<section class="section">
  <div class="container">
    <div class="grid grid-3">
      ${programs.map((p) => chrome.programCard(p)).join("\n      ")}
    </div>
  </div>
</section>
${roadmapSection({ sand: true })}
<section class="section">
  <div class="container narrow">
    ${chrome.sectionHead({ eyebrow: "Bingung memilih?", title: "Cara memilih program", lead: "Pilih berdasarkan kondisi kamu sekarang. Kalau ragu, tanya admin dulu sebelum membayar apa pun.", align: "center" })}
    <div class="grid grid-2">
      <div class="info-card"><h3>Belum punya pengalaman dan bahasa Inggris masih dasar</h3><p>Mulai dari <a href="${TAHAP1}">Tahap 1 — Bahasa Inggris Kru Kapal Pesiar</a>, 4 minggu. Ini pintu masuk Program 12 Minggu dan satu-satunya tahap yang bisa didaftarkan sekarang.</p></div>
      <div class="info-card"><h3>Sudah punya pengalaman hotel, pernah gagal seleksi</h3><p>Ambil <a href="/program/bahasa-inggris-hospitality/">Marlins &amp; Interview Sprint</a> 2–4 minggu untuk memperbaiki soal Marlins, jawaban interview, dan CV.</p></div>
      <div class="info-card"><h3>Ingin lihat program lengkapnya dulu</h3><p>Baca <a href="/program/kapal-pesiar/">Program Kru Kapal Pesiar 12 Minggu</a> dan peta jalannya, lalu masuk daftar tunggu Tahap 2–3 tanpa biaya.</p></div>
      <div class="info-card"><h3>Ingin tahu biaya dulu?</h3><p>Lihat <a href="/biaya/">rincian biaya Tahap 1 dan rencana biaya program 12 minggu</a>, atau hitung total dokumen di <a href="/kalkulator-biaya/">kalkulator biaya</a>.</p></div>
    </div>
  </div>
</section>
${chrome.ctaBand({ waMsg: "Halo SAIL Academy Pare, saya bingung memilih program. Bisa bantu rekomendasi?" })}`;

  return chrome.layout({
    title: "Program Hospitality & Kapal Pesiar | SAIL Academy Pare",
    description:
      "Program Kru Kapal Pesiar 12 minggu, Tahap 1 bahasa Inggris 4 minggu, jalur F&B Service dan Housekeeping, serta Marlins & Interview Sprint di Pare.",
    path: "/program/",
    active: "program",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

function priceNote(p) {
  if (p.slug === pricing.tahap1.slug) {
    return `Biaya Tahap 1 <strong>${rp(
      pricing.tahap1.priceFrom
    )}</strong>, camp 4 minggu di Pare sudah termasuk, dibayar dua tahap: DP ${rp(pricing.tahap1.stages[0].amount)} setelah lolos konsultasi dan tes speaking, lalu pelunasan ${rp(
      pricing.tahap1.stages[1].amount
    )} sebelum kelas dimulai. Modul dan sertifikat fisik sudah termasuk setelah kamu menyelesaikan program dan penilaian. Makan bisa ditambah bila diminta, dengan biaya yang dikonfirmasi tertulis; dokumen pelaut, medikal, dan visa belum termasuk. Tidak ada biaya penempatan.`;
  }
  if (p.status === "open") {
    return "Harga mengikuti format kelas yang dibuka. Peserta offline di Pare mendapat modul dan sertifikat fisik setelah menyelesaikan program dan penilaian; camp dihitung terpisah dan dikonfirmasi admin sebelum pendaftaran. Bila diikuti online, yang termasuk modul dan e-sertifikat; sertifikat fisik bisa diminta dengan ongkos kirim ditanggung peserta. Rincian biaya ada di halaman Biaya.";
  }
  return `Pendaftaran tahap ini <strong>belum dibuka</strong>. Rencana biaya Program 12 Minggu adalah ${rp(
    pricing.main.programPrice
  )}, dibayar tiga tahap setelah Tahap 2 resmi dibuka. Yang bisa kamu bayar sekarang hanya Tahap 1: ${rp(
    pricing.tahap1.priceFrom
  )}, camp sudah termasuk. Tidak ada pembayaran di muka untuk tahap yang belum dibuka, dan tidak ada biaya penempatan.`;
}

function heroActions(p) {
  if (p.status === "open") {
    return `<a class="btn btn-wa btn-lg" href="${chrome.waLink(p.waMsg)}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="program_hero">${icon("whatsapp")} Tanya via WhatsApp</a>
          <a class="btn btn-primary btn-lg" href="/pendaftaran/?program=${p.slug}">Cek Kelayakan 1 Menit ${icon("arrowRight")}</a>`;
  }
  return `<a class="btn btn-wa btn-lg" href="${chrome.waLink(p.waMsg)}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="program_hero">${icon("whatsapp")} Masuk Daftar Tunggu</a>
          <a class="btn btn-primary btn-lg" href="${TAHAP1}">Mulai dari Tahap 1 ${icon("arrowRight")}</a>`;
}

function afterSection(p) {
  if (!p.after) return "";
  return `<section class="section section-sand" id="setelah-lulus">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: p.after.eyebrow, title: p.after.title, lead: p.after.lead })}
    <div class="career-grid">
      ${p.after.items
        .map(
          (it) =>
            `<div class="career-item">${icon("checkCircle")}<div><strong>${chrome.esc(it.title)}</strong><span>${chrome.esc(it.desc)}</span></div></div>`
        )
        .join("\n      ")}
    </div>
    <p style="margin-top:1.4rem;font-size:.92rem;color:var(--muted)">Rincian dokumen dan urutannya ada di <a href="/blog/sertifikat-stcw-bst-sat-ccm/">sertifikat STCW, BST, SAT, dan CCM</a> serta <a href="/blog/cara-cek-agensi-resmi-siukak/">cara cek agensi resmi (SIUKAK)</a>.</p>
  </div>
</section>`;
}

function scheduleSection(s) {
  return `<section class="section section-white" id="jadwal">
  <div class="container narrow">
    <p class="eyebrow">${chrome.esc(s.eyebrow)}</p>
    <h2>${chrome.esc(s.title)}</h2>
    <p>${chrome.esc(s.lead)}</p>
    <div class="table-wrap"><table>
      <thead><tr><th scope="col">Waktu</th><th scope="col">Sesi</th><th scope="col">Isi</th></tr></thead>
      <tbody>
        ${s.rows
          .map(
            (r) =>
              `<tr><th scope="row">${chrome.esc(r.time)}</th><td><strong>${chrome.esc(r.label)}</strong></td><td>${chrome.esc(r.desc)}</td></tr>`
          )
          .join("\n        ")}
      </tbody>
    </table></div>
    <p class="disclaimer-small">${chrome.esc(s.note)}</p>
  </div>
</section>
`;
}

function programPage(p, { articleBySlug, bySlug } = {}) {
  const path = `/program/${p.slug}/`;
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Program", href: "/program/" }, { name: p.navTitle || p.title }];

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
          ${heroActions(p)}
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

${p.roadmap ? roadmapSection({ sand: true }) : ""}
${
  p.compare
    ? `<section class="section section-white" id="bandingkan">
  <div class="container narrow">
    <div class="prose">
      ${compareBlock()}
    </div>
  </div>
</section>`
    : ""
}
${afterSection(p)}

<section class="section section-sand">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Materi pelatihan", title: "Apa yang akan kamu pelajari", lead: "Materi disusun berurutan: pengenalan, praktik berulang, lalu simulasi kerja dan persiapan seleksi." })}
    <div class="module-grid">
      ${p.modules
        .map(
          (m) =>
            `<article class="module-card"><span class="icon-badge">${icon(m.icon)}</span><h3>${chrome.esc(m.title)}</h3><p>${chrome.esc(m.desc)}</p></article>`
        )
        .join("\n      ")}
    </div>
  </div>
</section>

${p.schedule ? scheduleSection(p.schedule) : ""}
<section class="section section-white">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Prospek karier", title: "Posisi yang bisa kamu lamar", lead: "Posisi entry-level yang relevan dengan jalur ini. Penerimaan tetap keputusan perusahaan dan agen resmi." })}
    <div class="career-grid">
      ${p.careers
        .map((c) => `<div class="career-item">${icon("briefcase")}<div><strong>${chrome.esc(c.title)}</strong><span>${chrome.esc(c.desc)}</span></div></div>`)
        .join("\n      ")}
    </div>
    <p style="margin-top:1.4rem;font-size:.92rem;color:var(--muted)">Ingin tahu kisaran penghasilannya? Baca <a href="/blog/gaji-crew-kapal-pesiar/">gaji crew kapal pesiar per posisi</a> dan <a href="/blog/prospek-kerja-perhotelan/">prospek kerja perhotelan</a>.</p>
  </div>
</section>

<section class="section-tight section-sand">
  <div class="container">
    <div class="inline-cta" style="margin:0">
      <div>
        <p class="inline-cta-title">Biaya ${chrome.esc(p.title)}</p>
        <p>${priceNote(p)}</p>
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
        .map((slug) => (articleBySlug && articleBySlug(slug)) || (bySlug && bySlug(slug)))
        .filter(Boolean)
        .map((item) => (item.excerpt ? chrome.articleCard(item) : chrome.programCard(item)))
        .join("\n      ")}
    </div>
  </div>
</section>

${chrome.ctaBand({
  title: p.status === "open" ? "Tertarik dengan " + p.title + "?" : "Masuk daftar tunggu " + p.title + "?",
  text:
    p.status === "open"
      ? "Tanyakan jadwal, biaya, dan apakah program ini cocok dengan latar belakangmu. Konsultasi lewat WhatsApp belum berbayar dan belum mewajibkanmu mendaftar."
      : "Daftar tunggu gratis dan belum ada pembayaran. Kamu dihubungi lebih dulu saat tahap ini dibuka. Sementara itu, Tahap 1 sudah bisa kamu mulai sekarang.",
  waMsg: p.waMsg,
  primary:
    p.status === "open"
      ? { href: "/pendaftaran/?program=" + p.slug, label: "Cek Kelayakan 1 Menit" }
      : { href: TAHAP1, label: "Lihat Tahap 1" },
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

module.exports = { programIndexPage, programPage };
