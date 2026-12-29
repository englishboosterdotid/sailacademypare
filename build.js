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
const { pageHero, stripHeroBreadcrumb } = require("./lib/ui.js");
const { homePage } = require("./src/pages/home.js");
const { programIndexPage, programPage } = require("./src/pages/programs.js");
const { biayaPage } = require("./src/pages/biaya.js");
const { kalkulatorPage } = require("./src/pages/kalkulator.js");
const { tentangPage } = require("./src/pages/tentang.js");
const { kontakPage } = require("./src/pages/kontak.js");
const { pendaftaranPage } = require("./src/pages/pendaftaran.js");
const { termsPage } = require("./src/pages/terms.js");
const { notFoundPage } = require("./src/pages/notfound.js");

const ROOT = __dirname;
const DIST = path.join(ROOT, "dist");
const SITE_URL = String(process.env.SITE_URL || site.siteUrl).replace(/\/+$/, "");
chrome.setBaseUrl(SITE_URL);
// SITE_NOINDEX=1 dipakai saat deploy ke subdomain preview: semua halaman
// mendapat meta robots noindex, robots.txt menolak semua crawler, dan header
// X-Robots-Tag ditambahkan. Deploy produksi tanpa variabel ini.
const NOINDEX = process.env.SITE_NOINDEX === "1";
chrome.setNoindex(NOINDEX);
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
  if (NOINDEX) return `User-agent: *
Disallow: /
`;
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
- [Biaya](${chrome.absoluteUrl("/biaya/")}): biaya Tahap 1 (4 minggu, Rp1.490.000–1.990.000) dan rencana biaya program 12 minggu Rp9.990.000 yang belum dibuka.
- [Kalkulator Biaya Total](${chrome.absoluteUrl("/kalkulator-biaya/")}): estimasi biaya program plus dokumen pelaut (paspor, BST, SAT, CCM, medical, visa) dan checklist dokumen.
- [Paket untuk Sekolah](${chrome.absoluteUrl("/paket-sekolah/")}): Hotel Experience Day, edu-trip, camp, Career Day, kalkulator estimasi, dan permintaan proposal untuk SMK/SMA.
- [Cek Kelayakan 1 Menit](${chrome.absoluteUrl("/pendaftaran/")}): cek awal calon peserta sebelum konsultasi WhatsApp dan tes speaking singkat.
- [Tentang](${chrome.absoluteUrl("/tentang/")}): profil, legalitas, dan prinsip lembaga.
- [Kontak](${chrome.absoluteUrl("/kontak/")}): WhatsApp, lokasi Kampung Inggris Pare, dan peta.
- [Syarat & Ketentuan dan Kebijakan Refund](${chrome.absoluteUrl("/syarat-ketentuan/")}): ketentuan deposit Tahap 1 Rp500.000, pembatalan, pindah angkatan, kehadiran minimum 85%, rombongan, dan proses refund SAIL Academy Pare, berlaku 30 Desember 2026.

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
${NOINDEX ? "  X-Robots-Tag: noindex, nofollow\n" : ""}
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
  route("/", homePage(articles));
  route("/program/", programIndexPage());
  programs.forEach((p) => route(`/program/${p.slug}/`, programPage(p, { articleBySlug, bySlug })));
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
  write("_redirects", "/daftar /pendaftaran/ 301\n/daftar/ /pendaftaran/ 301\n/kebijakan-refund /syarat-ketentuan/ 301\n/kebijakan-refund/ /syarat-ketentuan/ 301\n/program/front-office /program/bahasa-inggris-kapal-pesiar/ 301\n/program/front-office/ /program/bahasa-inggris-kapal-pesiar/ 301\n/program/perhotelan /program/bahasa-inggris-kapal-pesiar/ 301\n/program/perhotelan/ /program/bahasa-inggris-kapal-pesiar/ 301\n");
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
