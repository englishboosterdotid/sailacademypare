// Komponen UI yang dipakai beberapa halaman (build-time only).
const chrome = require("./chrome.js");
const { icon } = require("./icons.js");
const { roadmap, roadmapNote } = require("../src/content/roadmap.js");
const { pricing } = require("../src/content/pricing.js");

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

// Kartu tahap program 12 minggu. status "open" = bisa didaftarkan sekarang.
function roadmapCards() {
  return `<ol class="roadmap">
${roadmap
  .map(
    (r) => `  <li class="roadmap-item">
    <p class="roadmap-top"><span class="roadmap-step">${chrome.esc(r.step)}</span><span class="roadmap-weeks">${chrome.esc(r.weeks)}</span></p>
    <h3>${chrome.esc(r.title)}</h3>
    <p>${chrome.esc(r.desc)}</p>
    <p class="roadmap-meta">${chrome.esc(r.meta)}</p>
    <a class="link-arrow" href="${chrome.esc(r.href)}">${chrome.esc(r.cta)} ${icon("arrowRight")}</a>
  </li>`
  )
  .join("\n")}
</ol>`;
}

// Section peta jalan lengkap dengan judul + catatan status izin.
function roadmapSection({
  id = "peta-jalan",
  eyebrow = "Peta jalan 12 minggu",
  title = "Tiga tahap kelas, lalu persiapan melamar",
  lead = "Urutannya: bahasa Inggris dulu, lalu praktik departemen, lalu interview dan dokumen. Setelah lulus, kamu dibantu menyiapkan lamaran OJT hotel dan lamaran kerja.",
  sand = false,
} = {}) {
  return `<section class="section${sand ? " section-sand" : ""}" id="${id}">
  <div class="container">
    ${chrome.sectionHead({ eyebrow, title, lead, align: "center" })}
    ${roadmapCards()}
    <p class="roadmap-note">${chrome.esc(roadmapNote)}</p>
  </div>
</section>`;
}

function checkList(items, { dark = false } = {}) {
  return `<ul class="check-list${dark ? " dark" : ""}">
${items.map((t) => `  <li>${icon("checkCircle")}<span>${t}</span></li>`).join("\n")}
</ul>`;
}

// Tabel biaya SAIL + panduan membandingkan program lain secara setara.
// Angka lembaga lain sengaja tidak ditampilkan: model, syarat masuk, dan isi
// programnya berbeda-beda sehingga perbandingan harga mudah menyesatkan.
function compareBlock({ heading = true } = {}) {
  const rows = pricing.compare
    .map(
      (c) =>
        `    <tr class="is-ours"><th scope="row">${chrome.esc(c.name)}${
          c.note ? `<small>${chrome.esc(c.note)}</small>` : ""
        }</th><td>${chrome.esc(c.time)}</td><td>${chrome.esc(c.costLabel)}</td></tr>`
    )
    .join("\n");
  return `${heading ? "<h2>Biaya SAIL, dan cara membandingkannya</h2>" : ""}
<p>Ini biaya SAIL apa adanya. Kami tidak menampilkan harga lembaga lain di tabel ini karena model programnya tidak setara: ada yang mensyaratkan pengalaman hotel, ada yang isinya bahasa Inggris saja, ada yang berjalan setahun. Membandingkan angkanya saja, apalagi dihitung per bulan, gampang menyesatkan.</p>
<div class="table-wrap"><table class="compare-table">
  <thead><tr><th scope="col">Program</th><th scope="col">Waktu</th><th scope="col">Biaya</th></tr></thead>
  <tbody>
${rows}
  </tbody>
</table></div>
<p>Kalau kamu membandingkan dengan program lain, samakan dulu isinya:</p>
<ul>
  <li><strong>Syarat masuknya apa?</strong> Program yang mensyaratkan pengalaman hotel 6–12 bulan tidak bisa dibandingkan langsung dengan program untuk pemula.</li>
  <li><strong>Isinya apa saja?</strong> Bahasa Inggris saja, atau termasuk praktik departemen, camp, modul, dan sertifikat?</li>
  <li><strong>OJT-nya bagaimana?</strong> Minta keterangan tertulis: di hotel mana, berapa lama, dan apa yang terjadi kalau hotelnya tidak tersedia. Di SAIL, OJT tidak dijanjikan sebagai bagian pasti program; setelah lulus kamu dibantu menyiapkan lamaran OJT, dan penempatannya mengikuti ketersediaan serta kesepakatan tertulis dengan hotel.</li>
  <li><strong>Total sampai bisa melamar berapa?</strong> Hitung biaya program ditambah dokumen pelaut dan biaya hidup selama program berjalan, bukan tarif per bulan.</li>
  <li><strong>Izin dan biaya penempatan:</strong> minta nomor izin lembaganya, dan pastikan tidak ada biaya penempatan yang dibebankan ke peserta.</li>
</ul>`;
}

module.exports = { stripHeroBreadcrumb, pageHero, roadmapCards, roadmapSection, checkList, compareBlock };
