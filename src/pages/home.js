// Beranda SAIL Academy Pare.
const site = require("../../site.config.js");
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { roadmapSection } = require("../../lib/ui.js");

const homeFaq = [
  {
    q: "Apa itu SAIL Academy Pare?",
    a: "SAIL Academy Pare adalah program pelatihan hospitality dan kapal pesiar di Kampung Inggris, Pare, Kediri, di bawah LKP English Booster. Fokusnya bahasa Inggris layanan tamu, praktik F&B Service atau Housekeeping, dan latihan interview.",
  },
  {
    q: "Berapa lama programnya?",
    a: "Program utamanya 12 minggu kelas intensif: 4 minggu bahasa Inggris layanan tamu, 6 minggu praktik departemen, 2 minggu interview dan dokumen. Setelah lulus, peserta dibantu menyiapkan lamaran OJT hotel dan lamaran kerja; penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel. Maksimal 12 peserta per angkatan.",
  },
  {
    q: "Kenapa 12 minggu, bukan 12 bulan?",
    a: "Karena 12 minggu kelas intensif cukup untuk membangun bahasa Inggris layanan tamu, praktik satu departemen, dan persiapan interview secara berurutan, tanpa menunggu setahun untuk mulai melamar. Total biayanya Rp9.990.000, camp sudah termasuk, dibayar per tahap.",
  },
  {
    q: "Program apa saja yang ada?",
    a: "Program utamanya Program Kru Kapal Pesiar 12 Minggu: Tahap 1 bahasa Inggris layanan tamu 4 minggu (Rp1.990.000, camp sudah termasuk), Tahap 2 praktik F&B Service atau Housekeeping 6 minggu, Tahap 3 interview dan dokumen 2 minggu. Setelah lulus dibantu menyiapkan lamaran OJT dan lamaran kerja. Ada juga Marlins & Interview Sprint 2–4 minggu (Rp999.000–1.490.000) untuk yang sudah punya pengalaman hotel.",
  },
  {
    q: "Berapa biayanya?",
    a: "Tahap 1: Rp1.990.000, camp 4 minggu di Pare sudah termasuk, dibayar dua tahap — DP Rp500.000 setelah lolos konsultasi dan tes speaking, lalu pelunasan Rp1.490.000 sebelum kelas. Modul dan sertifikat fisik sudah termasuk; makan peserta, dokumen pelaut, medikal, dan visa belum termasuk. Program 12 minggu: Rp9.990.000, camp sudah termasuk, dibayar per tahap (Tahap 1 Rp1.990.000, Tahap 2 Rp4.500.000, Tahap 3 Rp3.500.000), dan biaya Tahap 1 sudah termasuk di dalamnya.",
  },
  {
    q: "Apakah lembaganya berizin?",
    a: "SAIL Academy Pare adalah unit program LKP English Booster. Izin operasional Dinas Pendidikan No. 421.9/7987/418.20/2024 cakupannya Kursus dan Pelatihan Bahasa Inggris; program hospitality dan kapal pesiar belum tercakup dalam izin itu dan penambahannya sedang diajukan. Salinan izin bisa kamu minta lewat WhatsApp sebelum membayar.",
  },
  {
    q: "Apakah lulusan dijamin langsung bekerja?",
    a: "Tidak ada lembaga yang bisa memastikan seseorang diterima kerja sebelum proses seleksi perusahaan. Karena itu, pastikan syarat, tahapan, dan seluruh biaya dijelaskan tertulis sejak awal. Kami menyiapkan keterampilan, bahasa Inggris, CV, dan latihan interview agar kamu siap dinilai. Tidak ada biaya penempatan.",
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
    a: "Mulai dari Cek Kelayakan 1 Menit, lanjut konsultasi WhatsApp, tes speaking singkat, lalu DP Rp500.000 bila kamu memutuskan mendaftar Tahap 1.",
  },
  {
    q: "Bagaimana ketentuan refund dan pindah jadwal?",
    a: "DP Rp500.000 kembali penuh kalau kelas dibatalkan lembaga atau jadwal yang dijanjikan tidak tersedia. Kalau kamu sendiri yang membatalkan, berlaku potongan bertahap: makin dekat ke tanggal kelas, makin besar potongannya. Tabel lengkapnya ada di halaman Syarat & Ketentuan.",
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

function testimonialSection() {
  const list = site.testimonials || [];
  if (!list.length) return "";
  return `<section class="section section-sand" id="testimoni"><div class="container">${chrome.sectionHead({
    eyebrow: "Jejak alumni English Booster",
    title: "Dari kelas bahasa Inggris ke kapal pesiar",
    lead: "Ini alumni kelas Bahasa Inggris English Booster, lembaga yang menaungi SAIL Academy Pare — bukan alumni program 12 minggu SAIL, yang angkatan pertamanya belum lulus.",
    align: "center",
  })}<div class="testi-grid">${list
    .map(
      (t) => `<figure class="testi-card">${
        (t.images || []).length
          ? `<div class="testi-media">${t.images
              .map(
                (src, i) =>
                  `<img src="${chrome.esc(src)}" alt="${chrome.esc(t.name)} — ${
                    i === 0 ? "saat belajar di English Booster" : "sekarang bekerja di kapal pesiar"
                  }" loading="lazy" width="720" height="1280">`
              )
              .join("")}</div>`
          : ""
      }<div class="testi-body"><p class="testi-caption">${chrome.esc(t.caption || t.quote || "")}</p><figcaption><strong>${chrome.esc(
        t.name
      )}</strong><span>${chrome.esc([t.role, t.program].filter(Boolean).join(" · "))}</span></figcaption></div></figure>`
    )
    .join("")}</div></div></section>`;
}

function homePage(articles) {
  const latest = articles.slice(0, 3);
  const trust = [
    { label: "Program utama", title: "12 minggu, maks. 12 peserta", desc: "4 minggu bahasa Inggris, 6 minggu departemen, 2 minggu interview dan dokumen." },
    { label: "Tahap 1", title: "4 minggu, Rp1.990.000", desc: "Kelas bahasa Inggris layanan tamu dan interview, camp sudah termasuk. Pintu masuk program 12 minggu." },
    { label: "Legalitas", title: "Izin LKP English Booster", desc: "Izin operasional No. 421.9/7987/418.20/2024 untuk Kursus dan Pelatihan Bahasa Inggris. Salinan izin bisa diminta lewat WhatsApp." },
    { label: "Untuk sekolah", title: "Hotel Experience Day", desc: "Table manner, hotel tour, dan English for guest service untuk rombongan siswa." },
  ];

  const body = `<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">SAIL Academy Pare — Pelatihan Hospitality &amp; Kapal Pesiar</p>
      <h1>12 Minggu, Bukan 12 Bulan</h1>
      <p class="hero-lead">Belajar 4 minggu bahasa Inggris layanan tamu, 6 minggu praktik F&amp;B Service atau Housekeeping, lalu 2 minggu interview dan dokumen. Semuanya di Kampung Inggris Pare, maksimal 12 orang per angkatan. Kamu mulai dari Tahap 1.</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="/pendaftaran/">Cek Kelayakan 1 Menit ${icon("arrowRight")}</a>
        <a class="btn btn-outline-light btn-lg" href="#peta-jalan">Lihat Peta Jalan ${icon("arrowRight")}</a>
      </div>
      <ul class="hero-points">
        <li>${icon("checkCircle")} 4 minggu bahasa Inggris → 6 minggu departemen → 2 minggu interview</li>
        <li>${icon("checkCircle")} Tahap 1 (4 minggu) Rp1.990.000, camp sudah termasuk</li>
        <li>${icon("checkCircle")} Tahap 2 praktik F&amp;B Service atau Housekeeping, 6 minggu</li>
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
        (t) =>
          `<div class="trust-item"><span class="trust-label">${chrome.esc(t.label)}</span><strong>${chrome.esc(t.title)}</strong><span class="trust-desc">${chrome.esc(t.desc)}</span></div>`
      )
      .join("\n    ")}
  </div>
</section>

<section class="section" id="program">
  <div class="container">
    <div class="section-head-row">
      <div class="section-head">
        <p class="eyebrow">Program pelatihan</p>
        <h2>Tiga tahap kelas, mulai dari bahasa Inggris</h2>
        <p class="lead">Program utamanya 12 minggu dengan tiga tahap kelas. Kamu mulai dari Tahap 1: 4 minggu bahasa Inggris layanan tamu. Setelah lulus, lanjut ke Tahap 2 praktik departemen.</p>
      </div>
      <a class="link-arrow" href="/program/">Semua program ${icon("arrowRight")}</a>
    </div>
    <div class="grid grid-3">
      ${(site.__programs || []).map((p) => chrome.programCard(p)).join("\n      ")}
    </div>
  </div>
</section>

${roadmapSection({ sand: true })}

<section class="section" id="keunggulan">
  <div class="container why-grid">
    <div>
      <p class="eyebrow">Kenapa 12 minggu</p>
      <h2>Yang dinilai saat interview</h2>
      <p class="lead" style="color:var(--muted)">Bahasa Inggris saja belum cukup. Agen juga menilai cara kamu bekerja di departemen, penampilan, dan jawaban interview. Program 12 minggu menyiapkan keempatnya secara berurutan, dan setiap tahap punya gerbang penilaian sebelum lanjut.</p>
      <ul class="why-list" style="margin-top:1.6rem">
        ${(site.highlights || [])
          .map(
            (h) =>
              `<li class="why-item"><span class="icon-badge">${icon(h.icon)}</span><div><h3>${chrome.esc(h.title)}</h3><p>${chrome.esc(h.text)}</p></div></li>`
          )
          .join("\n        ")}
      </ul>
    </div>
    <aside class="why-panel">
      <p class="eyebrow">Cara kami mengajar</p>
      <h3>4 minggu bahasa Inggris. 6 minggu departemen. 2 minggu interview.</h3>
      <p>Tahap 1 membangun bahasa Inggris layanan tamu sampai lancar tanpa membaca teks. Tahap 2 praktik F&amp;B Service atau Housekeeping. Tahap 3 CV, dokumen, mock interview, dan penilaian akhir. Setelah lulus, kamu dibantu menyiapkan lamaran OJT hotel dan lamaran kerja; penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel.</p>
      <ul class="check-list">
        <li>${icon("checkCircle")} Tahap 1: 4 minggu, Rp1.990.000, camp sudah termasuk</li>
        <li>${icon("checkCircle")} Tahap 2 praktik departemen 6 minggu, Tahap 3 interview dan dokumen 2 minggu</li>
        <li>${icon("checkCircle")} Penilaian akhir: kehadiran min. 85% dan percakapan tanpa membaca teks</li>
        <li>${icon("checkCircle")} Tidak ada biaya penempatan</li>
      </ul>
      ${
        (site.stats || []).length
          ? `<p class="why-note">${site.stats.map((s) => `<strong>${chrome.esc(s.value)}</strong> ${chrome.esc(s.label)}`).join(" · ")}</p>`
          : `<p class="why-note">Jadwal kelas mengikuti angkatan yang sedang dibuka. Chat WhatsApp untuk jadwal terdekat dan sisa kuota angkatan ini.</p>`
      }
    </aside>
  </div>
</section>

${testimonialSection()}

<section class="section" id="paket-sekolah">
  <div class="container school-hero-grid">
    <div>
      <p class="eyebrow">Untuk sekolah</p>
      <h2>Hotel Experience Day untuk rombongan siswa</h2>
      <p class="lead" style="color:var(--muted)">Siswa belajar langsung di hotel: table manner, hotel tour, service etiquette, dan English for guest service. Minimal 30 siswa, mulai Rp279.000 per siswa. Sekolah menerima dokumentasi dan laporan singkat setelah kegiatan.</p>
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
  text: "Isi cek kelayakan 1 menit atau chat WhatsApp. Ceritakan pendidikan terakhir dan target kerjamu, admin bantu pilihkan tahap yang sesuai. Konsultasi awal belum berbayar.",
  waMsg: "Halo SAIL Academy Pare, saya ingin tanya Program Kru Kapal Pesiar 12 Minggu.",
})}`;

  return chrome.layout({
    title: "SAIL Academy Pare — Pelatihan Hospitality & Kapal Pesiar",
    description:
      "Program Kru Kapal Pesiar 12 minggu di Pare: 4 minggu bahasa Inggris, 6 minggu F&B atau Housekeeping, 2 minggu interview dan dokumen. Tahap 1 sudah dibuka.",
    path: "/",
    active: "home",
    jsonLd: [schema.organization(), schema.website(), schema.faqPage(homeFaq)],
    body,
    bodyClass: "page-home",
  });
}

module.exports = { homePage, homeFaq };
