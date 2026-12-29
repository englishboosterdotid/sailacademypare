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
    (r) => `  <li class="roadmap-item roadmap-${r.status}">
    <p class="roadmap-top"><span class="roadmap-step">${chrome.esc(r.step)}</span><span class="roadmap-weeks">${chrome.esc(r.weeks)}</span></p>
    <h3>${chrome.esc(r.title)}</h3>
    <p>${chrome.esc(r.desc)}</p>
    <p class="roadmap-meta">${chrome.esc(r.meta)}</p>
    <p class="roadmap-status"><span class="chip chip-${r.status}">${chrome.esc(r.statusLabel)}</span></p>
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
  title = "Empat tahap dari kelas sampai OJT",
  lead = "Tahap 1 sudah bisa kamu daftarkan sekarang. Tahap 2–3 dan OJT dibuka bertahap setelah izin program hospitality diperluas — daftar tunggunya gratis.",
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

// Tabel pembanding pasar + catatan sumber. Dipakai di /biaya/ dan halaman
// Program 12 Minggu. Angka pembanding ada di src/content/pricing.js.
function compareBlock({ heading = true } = {}) {
  const rows = pricing.compare
    .map(
      (c) =>
        `    <tr${c.ours ? ' class="is-ours"' : ""}><th scope="row">${chrome.esc(c.name)}${
          c.note ? `<small>${chrome.esc(c.note)}</small>` : ""
        }</th><td>${chrome.esc(c.time)}</td><td>${chrome.esc(c.costLabel)}</td></tr>`
    )
    .join("\n");
  return `${heading ? "<h2>Bandingkan dengan program kursus kapal pesiar lain</h2>" : ""}
<p>Ini angka yang dipublikasikan lembaga kursus kapal pesiar lain di Pare pada Desember 2026. Kami tulis apa adanya, termasuk bagian yang membuat kami terlihat lebih mahal kalau dihitung per bulan.</p>
<div class="table-wrap"><table class="compare-table">
  <thead><tr><th scope="col">Program</th><th scope="col">Waktu</th><th scope="col">Biaya</th></tr></thead>
  <tbody>
${rows}
  </tbody>
</table></div>
<ul>
  <li><strong>Masuk lebih murah.</strong> Untuk mulai, kamu perlu Rp1.790.000 di Tahap 1, bukan Rp12–14,5 juta di depan.</li>
  <li><strong>Total lebih murah.</strong> 12 minggu kelas plus OJT Rp10.290.000, camp sudah termasuk. Diploma 1 tahun Rp13.500.000–14.500.000 plus pendaftaran Rp500.000.</li>
  <li><strong>Kelas lebih singkat.</strong> Kelasnya 12 minggu, bukan 5 bulan kelas (3 bulan pendidikan plus 2 bulan pendalaman).</li>
  <li><strong>Per bulan sampai OJT selesai.</strong> 12 minggu kelas plus OJT 6 bulan sama dengan 9 bulan, sekitar Rp1.143.000 per bulan. Diploma 1 tahun Rp13,5 juta dibagi 11 bulan, sekitar Rp1.227.000 per bulan. Kalau OJT-mu 3 bulan, totalnya 6 bulan dan Rp1.715.000 per bulan, tetapi kamu selesai 5 bulan lebih cepat.</li>
  <li><strong>Yang perlu kamu cek di lembaga mana pun:</strong> izin dan akreditasinya, apakah OJT dijanjikan tertulis, dan apakah ada biaya penempatan.</li>
</ul>
<p>Di luar Pare, pilihanmu biasanya salah satu dari tiga model. Kursus bahasa Inggris umum 1–3 bulan di kota besar: paling murah, tetapi tidak menyentuh praktik departemen. Diploma perhotelan 1–2 tahun di sekolah pariwisata: paling lengkap, tetapi biaya kuliah dan biaya hidup ikut dihitung selama 1–2 tahun. Langsung mendaftar ke agen penempatan tanpa pelatihan: tidak ada biaya kelas, tetapi kamu dinilai dengan keterampilan yang kamu bawa sendiri.</p>
<p class="disclaimer-small">Harga pembanding dikutip dari poster dan halaman publik lembaga kursus di Pare, dicek 30 Desember 2026. Harga bisa berubah, jadi konfirmasi langsung ke lembaganya sebelum memutuskan.</p>`;
}

module.exports = { stripHeroBreadcrumb, pageHero, roadmapCards, roadmapSection, checkList, compareBlock };
