// Komponen UI yang dipakai beberapa halaman (build-time only).
const chrome = require("./chrome.js");
const { icon } = require("./icons.js");
const { roadmap, roadmapNote } = require("../src/content/roadmap.js");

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

module.exports = { stripHeroBreadcrumb, pageHero, roadmapCards, roadmapSection, checkList };
