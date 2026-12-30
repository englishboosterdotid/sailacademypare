// Halaman /tentang/.
const site = require("../../site.config.js");
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { pageHero } = require("../../lib/ui.js");
const { programs } = require("../content/programs.js");

function tentangPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Tentang SAIL" }];
  const values = [
    { icon: "target", title: "Yang kami janjikan prosesnya", text: "Kelas maksimal 12 orang, 96 jam belajar, latihan interview yang direkam, dan CV yang dibaca ulang. Penerimaan kerja tetap keputusan perusahaan kapal pesiar." },
    { icon: "book", title: "Praktik langsung", text: "Peserta berlatih mengerjakan tugasnya: merapikan kamar, menyiapkan meja, melayani tamu, dan berbicara dalam bahasa Inggris." },
    { icon: "wallet", title: "Biaya dirinci di awal", text: "Rincian biaya dijelaskan sebelum pendaftaran, termasuk apa yang belum termasuk." },
  ];

  const permitBox = site.permit.number
    ? `<div class="legal-box" id="legalitas"><h3>Legalitas &amp; Penyelenggara</h3><p>${chrome.esc(site.organizerNote)} ${chrome.esc(
        site.permit.label
      )} No. ${chrome.esc(site.permit.number)}${
        site.permit.validUntil ? `, berlaku ${chrome.esc(site.permit.issued)}–${chrome.esc(site.permit.validUntil)}` : ""
      }.</p>${site.permit.scopeNote ? `<p>${chrome.esc(site.permit.scopeNote)}</p>` : ""}</div>`
    : "";

  const body = `${pageHero({
    crumbs,
    eyebrow: "Tentang kami",
    h1: "SAIL Academy Pare — Pelatihan Hospitality &amp; Kapal Pesiar",
    lead: "SAIL Academy Pare adalah program pelatihan hospitality dan kapal pesiar di Kampung Inggris Pare, di bawah LKP English Booster. Programnya untuk pemula yang ingin menyiapkan diri bekerja di hotel atau kapal pesiar: bahasa Inggris layanan tamu, praktik departemen, dan latihan interview.",
  })}
<section class="section section-white">
  <div class="container about-grid">
    <div class="prose">
      <h2>Kenapa SAIL dibuka di Pare</h2>
      <p>Banyak orang di sekitar Pare dan daerah lain ingin bekerja di kapal pesiar atau hotel, tetapi belum tahu harus mulai dari mana. Informasi berserakan, biaya tidak jelas, dan masih ada saja yang tertipu janji “dijamin berangkat”.</p>
      <p>SAIL adalah singkatan dari <strong>School of Accommodation, Interview, and Language</strong>. Program utamanya berlangsung 12 minggu, maksimal 12 peserta, dengan tiga tahap kelas: 4 minggu bahasa Inggris, 6 minggu praktik departemen, lalu 2 minggu interview dan dokumen. Setelah lulus, peserta dibantu menyiapkan lamaran OJT hotel dan lamaran kerja.</p>
      <h2>Yang bisa kamu cek sebelum membayar</h2>
      <p>Kurikulum, cara penilaian, rincian biaya, dan salinan izin lembaga bisa kamu minta sebelum membayar. Penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, jadi tidak dijanjikan sebagai bagian pasti program; wawancara kerja mengikuti jadwal agen penempatan.</p>
      <p>Pendaftaran dibuka per tahap, dimulai dari Tahap 1. Angkatan baru dibuka tiap bulan; jadwal terdekat bisa ditanyakan lewat WhatsApp.</p>
      <h2>Cara kami mengajar</h2>
      <p>Tahap 1 membangun bahasa Inggris layanan tamu sampai lancar tanpa membaca teks. Tahap 2 praktik departemen. Tahap 3 CV, dokumen, mock interview, dan penilaian akhir. Setelah lulus, persiapan lamaran OJT dan lamaran kerja.</p>
    </div>
    <aside class="form-aside">
      ${permitBox}
      <div class="info-card">
        <h3>Informasi singkat</h3>
        <ul class="check-list dark">
          <li>${icon("mapPin")}<span>${chrome.esc(site.contact.address.street)}, ${chrome.esc(site.contact.address.city)}, ${chrome.esc(
    site.contact.address.region
  )}</span></li>
          ${site.contact.hours ? `<li>${icon("clock")}<span>${chrome.esc(site.contact.hours)}</span></li>` : ""}
          <li>${icon("users")}<span>Program utama maks. 12 peserta</span></li>
          <li>${icon("file")}<span>Semua kelas offline di Pare: modul &amp; sertifikat fisik termasuk</span></li>
        </ul>
      </div>
      <div class="info-card">
        <h3>Program</h3>
        <ul class="check-list dark">
          ${programs
            .map((p) => `<li>${icon("checkCircle")}<span><a href="/program/${p.slug}/">${chrome.esc(p.title)}</a></span></li>`)
            .join("\n          ")}
        </ul>
      </div>
    </aside>
  </div>
</section>
<section class="section section-sand">
  <div class="container">
    ${chrome.sectionHead({ eyebrow: "Prinsip kami", title: "Cara kami menjalankan program", align: "center" })}
    <div class="value-grid">
      ${values
        .map(
          (v) =>
            `<div class="value-card"><span class="icon-badge">${icon(v.icon)}</span><h3>${chrome.esc(v.title)}</h3><p>${chrome.esc(v.text)}</p></div>`
        )
        .join("\n      ")}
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
    title: "Tentang SAIL — Pelatihan Hospitality & Kapal Pesiar",
    description:
      "Kenali SAIL Academy Pare, Pelatihan Hospitality & Kapal Pesiar di Kampung Inggris Pare: kepanjangan SAIL, cara mengajar, prinsip, legalitas, dan tim.",
    path: "/tentang/",
    active: "tentang",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

module.exports = { tentangPage };
