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
    a: "Program utamanya 12 minggu kelas intensif: 4 minggu bahasa Inggris layanan tamu, 6 minggu praktik departemen, 2 minggu interview dan dokumen, lalu OJT hotel 3–6 bulan. Maksimal 12 peserta per angkatan.",
  },
  {
    q: "Kenapa 12 minggu, bukan 12 bulan?",
    a: "Karena yang dihitung bukan hanya tarif per bulan. 12 minggu kira-kira 3 bulan, jadi kamu bisa segera masuk tahap OJT dan melamar, sementara program yang lebih panjang menunda penghasilan pertama. Di poster publiknya, diploma 1 tahun di Pare dijual Rp13,5–14,5 juta plus pendaftaran Rp500 ribu untuk 11 bulan; program 12 minggu kami Rp9,99 juta, atau Rp10,49 juta dengan camp.",
  },
  {
    q: "Program apa yang bisa saya daftarkan sekarang?",
    a: "Tahap 1 — Bahasa Inggris Kru Kapal Pesiar (4 minggu, Rp1.490.000–1.990.000) dan Marlins & Interview Sprint (2–4 minggu, Rp999.000–1.490.000). Tahap 2–3 dan OJT pada Program 12 Minggu belum dibuka untuk pendaftaran; daftar tunggunya gratis.",
  },
  {
    q: "Berapa biayanya?",
    a: "Tahap 1: Rp1.490.000 tanpa camp atau Rp1.990.000 dengan camp, dibayar dua tahap — deposit Rp500.000 setelah lolos konsultasi dan tes speaking, lalu pelunasan Rp990.000 sebelum kelas. Camp, modul, dan sertifikat fisik sudah termasuk; makan peserta, dokumen pelaut, medikal, dan visa belum termasuk. Program 12 minggu: Rp9.990.000 tanpa camp atau Rp10.490.000 dengan camp, dibayar per tahap, dan biaya Tahap 1 sudah termasuk di dalamnya.",
  },
  {
    q: "Apakah izinnya sudah mencakup program hospitality?",
    a: "Belum. Izin operasional LKP English Booster No. 421.9/7987/418.20/2024 baru mencakup Kursus dan Pelatihan Bahasa Inggris. Perluasan izin untuk program hospitality sedang diajukan, dan itu sebabnya Tahap 2–3 serta OJT belum dibuka untuk pendaftaran. Kami menuliskan ini apa adanya supaya kamu tahu batasnya sebelum membayar.",
  },
  {
    q: "Apakah lulusan dijamin langsung bekerja?",
    a: "Tidak. Penerimaan, jadwal berangkat, dan penempatan adalah keputusan perusahaan kapal pesiar dan agen resmi. Kami menyiapkan keterampilan, bahasa Inggris, CV, dan latihan interview. Tidak ada biaya penempatan.",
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
    a: "Mulai dari Cek Kelayakan 1 Menit, lanjut konsultasi WhatsApp, tes speaking singkat, lalu deposit Rp500.000 bila kamu memutuskan mendaftar Tahap 1.",
  },
  {
    q: "Bagaimana ketentuan refund dan pindah jadwal?",
    a: "Deposit Rp500.000 kembali penuh bila kelas dibatalkan lembaga atau jadwal yang dijanjikan tidak tersedia. Pembatalan oleh peserta mengikuti tahapnya: lebih dari 14 hari sebelum kelas deposit kembali dikurangi biaya admin Rp100.000, 7–14 hari deposit kembali 50%, kurang dari 7 hari deposit tidak kembali tetapi bisa dialihkan satu kali ke angkatan berikutnya dalam 6 bulan. Rinciannya ada di halaman Syarat & Ketentuan dan Kebijakan Refund.",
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
    eyebrow: "Jejak alumni",
    title: "Dari kelas bahasa Inggris ke kapal pesiar",
    lead: "Alumni kelas Bahasa Inggris English Booster — lembaga yang menaungi SAIL Academy Pare.",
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
    { label: "Program utama", title: "12 minggu, maks. 12 peserta", desc: "4 minggu bahasa Inggris, 6 minggu departemen, 2 minggu interview, lalu OJT hotel." },
    { label: "Bisa didaftarkan sekarang", title: "Tahap 1: 4 minggu, Rp1.490.000", desc: "Kelas bahasa Inggris layanan tamu dan interview. Pintu masuk program 12 minggu." },
    { label: "Legalitas", title: "Izin LKP English Booster", desc: "Izin untuk Kursus dan Pelatihan Bahasa Inggris. Perluasan untuk hospitality sedang diajukan." },
    { label: "Untuk sekolah", title: "Hotel Experience Day", desc: "Table manner, hotel tour, dan English for guest service untuk rombongan siswa." },
  ];

  const body = `<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">SAIL Academy Pare — Program Pelatihan Hospitality &amp; Kapal Pesiar</p>
      <h1>12 Minggu, Bukan 12 Bulan</h1>
      <p class="hero-lead">Program Kru Kapal Pesiar SAIL Academy Pare: 4 minggu bahasa Inggris layanan tamu, 6 minggu praktik F&amp;B Service atau Housekeeping, 2 minggu interview dan dokumen, lalu OJT hotel 3–6 bulan. Tahap 1 bisa kamu daftarkan sekarang. Maksimal 12 peserta per angkatan di Kampung Inggris Pare.</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="/pendaftaran/">Cek Kelayakan 1 Menit ${icon("arrowRight")}</a>
        <a class="btn btn-outline-light btn-lg" href="#peta-jalan">Lihat Peta Jalan ${icon("arrowRight")}</a>
      </div>
      <ul class="hero-points">
        <li>${icon("checkCircle")} 4 minggu bahasa Inggris → 6 minggu departemen → 2 minggu interview → OJT</li>
        <li>${icon("checkCircle")} Tahap 1 (4 minggu) Rp1.490.000–1.990.000, bisa didaftarkan sekarang</li>
        <li>${icon("checkCircle")} Tahap 2–3 dan OJT dibuka bertahap setelah izin diperluas</li>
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
        <h2>Mulai dari tahap yang bisa kamu daftar sekarang</h2>
        <p class="lead">Program utamanya 12 minggu dengan empat tahap. Yang sudah dibuka hari ini adalah Tahap 1: 4 minggu bahasa Inggris layanan tamu. Jalur F&amp;B Service dan Housekeeping adalah Tahap 2 yang menunggu perluasan izin.</p>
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
      <p>Tahap 1 membangun bahasa Inggris layanan tamu sampai lancar tanpa membaca teks. Tahap 2 praktik F&amp;B Service atau Housekeeping. Tahap 3 CV, dokumen, mock interview, dan penilaian akhir. Setelah lulus, OJT hotel 3–6 bulan.</p>
      <ul class="check-list">
        <li>${icon("checkCircle")} Tahap 1 bisa didaftarkan sekarang: 4 minggu, Rp1.490.000–1.990.000</li>
        <li>${icon("checkCircle")} Tahap 2–3 dan OJT menyusul setelah izin diperluas</li>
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
  text: "Isi cek kelayakan 1 menit atau chat WhatsApp. Ceritakan pendidikan terakhir dan target kerjamu, admin bantu pilihkan tahap yang sesuai. Konsultasi awal belum berbayar.",
  waMsg: "Halo SAIL Academy Pare, saya ingin tanya Program Kru Kapal Pesiar 12 Minggu.",
})}`;

  return chrome.layout({
    title: "SAIL Academy Pare — Pelatihan Hospitality & Kapal Pesiar",
    description:
      "Program Kru Kapal Pesiar 12 minggu di Pare: 4 minggu bahasa Inggris, 6 minggu F&B atau Housekeeping, 2 minggu interview, lalu OJT hotel. Tahap 1 sudah dibuka.",
    path: "/",
    active: "home",
    jsonLd: [schema.organization(), schema.website(), schema.faqPage(homeFaq)],
    body,
    bodyClass: "page-home",
  });
}

module.exports = { homePage, homeFaq };
