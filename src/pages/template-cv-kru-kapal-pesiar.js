// Halaman /template-cv-kru-kapal-pesiar/ — templat CV gratis (Word) plus contoh terisi.
const site = require("../../site.config.js");
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { pageHero } = require("../../lib/ui.js");

function cvTemplatePage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Template CV Kru Kapal Pesiar" }];
  const templateFile = "/downloads/template-cv-kru-kapal-pesiar.docx";
  const exampleFile = "/downloads/contoh-cv-kru-kapal-pesiar.docx";
  const waMsg = "Halo SAIL Academy Pare, saya sudah unduh template CV kru kapal pesiar dan ingin tanya cara memperbaiki CV saya.";

  const bagian = [
    [
      "Nama dan kontak",
      "Nama lengkap huruf kapital, kota, WhatsApp, email. Tambahkan tanggal lahir, kewarganegaraan, dan status bila agen memintanya. Pakai email dari nama sendiri.",
      "RINA KUSUMAWATI<br>Surabaya, East Java, Indonesia<br>rina.kusumawati@email.com",
    ],
    [
      "Profile",
      "Dua sampai tiga kalimat: lulusan atau pengalaman apa, posisi yang dilamar, satu kekuatan yang bisa dibuktikan.",
      "Hospitality graduate with one year experience as a waitress. Applying for Food &amp; Beverage Service on board a cruise ship.",
    ],
    [
      "Work Experience",
      "Urut dari yang terbaru. Tulis posisi, perusahaan, kota, lalu bulan dan tahun. Isi tiga poin: apa yang dikerjakan, berapa tamu per shift, tanggung jawab atau hasilnya.",
      "Serve 40–60 guests per shift in the main restaurant, from greeting to table clearance.",
    ],
    [
      "Education",
      "Nama sekolah atau kampus, kota, tahun. Sebut jurusan dan nilai akhir kalau memang bagus.",
      "SMK Negeri 1 Surabaya, 2022–2025<br>Hospitality programme, final score 84.",
    ],
    [
      "Certifications",
      "Sertifikat yang berhubungan dengan kapal dan layanan tamu: BST/STCW, buku pelaut, sertifikat bahasa Inggris, kursus singkat.",
      "Basic Safety Training (BST/STCW) — in progress, January 2027",
    ],
    [
      "Skills",
      "Keahlian layanan tamu, bahasa beserta levelnya, komputer, dan sikap kerja yang relevan dengan shift panjang.",
      "Languages: Indonesian (native), English (intermediate)",
    ],
    [
      "References",
      "Cukup tulis available on request. Kalau mau mencantumkan nama, minta izin orangnya dulu dan pastikan nomornya aktif.",
      "Available on request.",
    ],
  ];

  const salah = [
    "Menulis “good communication skill” tanpa bukti. Ganti dengan angka dan situasi: berapa tamu per shift, bahasa apa yang dipakai, keluhan seperti apa yang pernah ditangani.",
    "Menerjemahkan nama sekolah, jurusan, atau sertifikat dengan mesin. Nama lembaga resmi ditulis apa adanya; yang diterjemahkan adalah uraian tugasnya.",
    "Memakai alamat email lama yang isinya nama panggilan atau angka acak. Buat alamat dari nama sendiri, misalnya nama.lengkap@email.com.",
    "Mencantumkan semua pekerjaan sejak SMA, termasuk yang tidak berhubungan. Dua atau tiga pengalaman terakhir yang relevan dengan layanan tamu sudah cukup.",
    "Menulis bahasa Inggris “fluent” padahal belum lancar. Tulis level yang jujur, lalu siapkan latihan interview.",
    "Mengirim file Word atau tautan Google Docs. Simpan sebagai PDF dan beri nama CV_NamaLengkap_Posisi.pdf.",
    "Memasang foto selfie, foto grup, atau foto lama dengan latar ramai. Pakai foto formal terbaru, latar merah atau biru, pakaian rapi.",
  ];

  const faq = [
    {
      q: "Apakah perlu memasang foto di CV?",
      a: "Umumnya ya untuk lamaran kapal pesiar di Indonesia, dan agen sering memintanya. Pakai foto formal 3x4 terbaru. Kalau lowongan tidak meminta foto, kotak di kanan atas bisa dihapus.",
    },
    {
      q: "CV-nya bahasa Inggris atau bahasa Indonesia?",
      a: "Bahasa Inggris. Agen dan perusahaan kapal pesiar membaca CV dalam bahasa Inggris, dan interview-nya juga berbahasa Inggris. Nama lembaga resmi seperti SMK atau Kantor Kesyahbandaran tetap ditulis apa adanya.",
    },
    {
      q: "Berapa halaman yang wajar?",
      a: "Satu halaman. Untuk pelamar pertama sampai pengalaman tiga atau empat tahun, satu halaman sudah cukup. Kalau sudah lebih dari lima tahun atau pernah bertugas di kapal, dua halaman masih wajar.",
    },
    {
      q: "Apakah templat ini bisa diedit?",
      a: "Bisa. File .docx terbuka di Microsoft Word, Google Docs, dan WPS. Ganti teks di dalam tanda kurung siku, lalu hapus kurungnya setelah terisi.",
    },
    {
      q: "Apakah CV bagus menjamin lolos seleksi?",
      a: "Tidak. CV hanya menentukan lolos seleksi berkas. Setelah itu ada interview bahasa Inggris, tes Marlins di banyak perusahaan, dan pemeriksaan dokumen. Keputusan penerimaan ada di agen dan perusahaan kapal pesiar.",
    },
  ];

  const rowsHtml = bagian
    .map(
      (r) =>
        `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td><em>${r[2]}</em></td></tr>`
    )
    .join("\n          ");

  const body = `${pageHero({
    crumbs,
    eyebrow: "Panduan gratis",
    h1: "Template CV Kru Kapal Pesiar",
    lead: "CV satu halaman berbahasa Inggris dengan urutan yang biasa diminta agen dan perusahaan kapal pesiar. Unduh templatnya dalam format Word, atau lihat dulu contoh yang sudah terisi.",
    extra: `<div class="hero-actions" style="margin-top:1.2rem">
      <a class="btn btn-primary btn-lg" href="${templateFile}" download>${icon("file")} Unduh Template (DOCX)</a>
      <a class="btn btn-outline-light btn-lg" href="#contoh">Lihat Contoh Terisi</a>
    </div>`,
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <h2>Satu halaman, bahasa Inggris, tanpa hiasan</h2>
      <p>CV kru kapal pesiar bukan portofolio desain. Agen membaca puluhan berkas dalam sehari dan biasanya mencari lima hal: nama dan kontak yang benar, pengalaman layanan tamu, kemampuan bahasa Inggris, sertifikat, dan kesan bahwa orang ini gampang diatur. Semuanya muat di satu halaman.</p>
      <p>Templat ini polos dengan sengaja: satu kolom, tanpa grafik, tanpa bilah warna. Format seperti itu lolos dibaca sistem penyaring lamaran dan tetap enak dibaca orang. Foto formal 3x4 tetap disediakan di kanan atas karena agen sering memintanya; hapus kotaknya kalau lowongan tidak memerlukan foto.</p>
      <p>Kalau pengalaman kerjamu sudah lebih dari lima tahun atau pernah bertugas di kapal, dua halaman masih wajar. Untuk pelamar pertama, satu halaman sudah cukup.</p>
    </div>
  </div>
</section>
<section class="section section-sand">
  <div class="container narrow">
    <div class="prose">
      <h2>Bagian demi bagian</h2>
      <p>Urutan di templat sudah disusun dari yang paling dicari agen. Tanda kurung siku menandai bagian yang perlu diganti; hapus kurungnya setelah terisi.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Bagian</th><th scope="col">Tulis apa</th><th scope="col">Contoh</th></tr></thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table></div>
      <p class="disclaimer-small">Contoh di kolom kanan memakai data fiktif. Nama hotel, angka tamu, dan nilai akhir adalah ilustrasi, bukan data peserta.</p>
    </div>
  </div>
</section>
<section class="section section-white" id="contoh">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Contoh terisi</p>
      <h2>Bentuk akhirnya seperti ini</h2>
      <p>Pelamar F&amp;B Service dengan pengalaman satu tahun di restoran hotel. Datanya fiktif, hanya untuk menunjukkan panjang dan nada kalimat yang wajar.</p>
    </div>
    <div class="cv-card">
      <div class="cv-head">
        <div>
          <p class="cv-name">RINA KUSUMAWATI</p>
          <p class="cv-meta">Surabaya, East Java, Indonesia</p>
          <p class="cv-meta">WhatsApp +62 812-3456-7890 · Email rina.kusumawati@email.com</p>
          <p class="cv-meta">Date of birth 14 March 2003 · Nationality Indonesian · Single</p>
        </div>
        <div class="cv-photo">FOTO<span>3x4</span></div>
      </div>
      <h3 class="cv-sec">Profile</h3>
      <p>SMK graduate with one year experience as a waitress in a hotel restaurant in Surabaya. Applying for Food &amp; Beverage Service on board a cruise ship. Used to serving 40–60 guests per shift, taking orders in English, and staying calm during busy dinner service.</p>
      <h3 class="cv-sec">Work Experience</h3>
      <p class="cv-job"><strong>Waitress — Hotel Grand Nusantara, Surabaya</strong><span>April 2025 – Present</span></p>
      <ul class="cv-list">
        <li>Serve 40–60 guests per shift in the main restaurant, from greeting to table clearance.</li>
        <li>Take food and beverage orders in English for foreign guests and confirm special requests.</li>
        <li>Handle guest complaints about slow service or wrong orders and report them to the supervisor.</li>
        <li>Follow hygiene and grooming standards every shift.</li>
      </ul>
      <p class="cv-job"><strong>Waitress, part-time — Kafe Kopi Pahlawan, Surabaya</strong><span>January 2024 – March 2025</span></p>
      <ul class="cv-list">
        <li>Prepared the dining area before opening and served 20–30 guests per day.</li>
        <li>Trained two new part-time staff on the menu and the ordering system.</li>
      </ul>
      <h3 class="cv-sec">Education</h3>
      <p class="cv-job"><strong>SMK Negeri 1 Surabaya</strong><span>2022 – 2025</span></p>
      <ul class="cv-list">
        <li>Hospitality programme, final examination score 84.</li>
      </ul>
      <h3 class="cv-sec">Certifications</h3>
      <ul class="cv-list">
        <li>Basic Safety Training (BST/STCW) — in progress, January 2027</li>
        <li>Bahasa Inggris Layanan Tamu, Tahap 1 — SAIL Academy Pare, 2026</li>
        <li>Food Safety and Hygiene — 2025</li>
      </ul>
      <h3 class="cv-sec">Skills</h3>
      <ul class="cv-list">
        <li>Guest service: table setting, order taking, tray service, complaint handling</li>
        <li>Languages: Indonesian (native), English (intermediate — daily guest conversation)</li>
        <li>Computer: Microsoft Office, restaurant POS system</li>
        <li>Personal: punctual, team player, comfortable with long shifts</li>
      </ul>
      <h3 class="cv-sec">References</h3>
      <p>Available on request.</p>
    </div>
    <p class="cv-note">Contoh di atas juga tersedia sebagai file Word untuk dibandingkan dengan CV-mu.</p>
    <div class="hero-actions" style="justify-content:center;margin-top:1rem">
      <a class="btn btn-primary" href="${exampleFile}" download>${icon("file")} Unduh Contoh (DOCX)</a>
      <a class="btn btn-outline" href="${templateFile}" download>Unduh Templat Kosong</a>
    </div>
  </div>
</section>
<section class="section section-sand">
  <div class="container narrow">
    <div class="prose">
      <h2>Kesalahan yang sering muncul</h2>
      <ul>
        ${salah.map((t) => `<li>${t}</li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</section>
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <h2>Setelah CV selesai</h2>
      <p>CV hanya membuka pintu seleksi berkas. Setelah itu ada interview bahasa Inggris dan, di banyak perusahaan, Marlins Test. Perbaikan CV dibahas di <a href="/program/bahasa-inggris-kapal-pesiar/">Tahap 1</a> dan <a href="/program/bahasa-inggris-hospitality/">Marlins &amp; Interview Sprint</a>, jadi tulisanmu dibaca tutor dan dilatih sampai wajar diucapkan.</p>
      <p>Dokumen yang perlu disiapkan bersama CV ada di <a href="/checklist-dokumen-pelaut/">Checklist Dokumen Pelaut</a>. Perkiraan biayanya bisa dihitung di <a href="/kalkulator-biaya/">kalkulator biaya</a>. Untuk latihan menjawab, unduh <a href="/latihan-interview-kapal-pesiar/">Lembar Latihan Interview</a> (PDF gratis, 30 pertanyaan).</p>
    </div>
  </div>
</section>
${chrome.faqBlock(faq, { eyebrow: "FAQ CV", title: "Pertanyaan seputar CV kapal pesiar", id: "faq" })}
${chrome.ctaBand({
  title: "Sudah ada CV, tinggal latihan interview?",
  text: "Simulasi interview bahasa Inggris, jawaban untuk pertanyaan posisi dan perilaku, dan latihan Marlins ada di Marlins & Interview Sprint (2–4 minggu) atau Tahap 1 (4 minggu). Konsultasi awal belum berbayar.",
  waMsg: "Halo SAIL Academy Pare, saya sudah unduh template CV kru kapal pesiar dan ingin tanya cara memperbaiki CV saya.",
})}`;

  return chrome.layout({
    title: "Template CV Kru Kapal Pesiar (Word, Gratis) | SAIL",
    description:
      "Template CV satu halaman dalam bahasa Inggris untuk melamar kerja di kapal pesiar. Unduh file Word, lihat contoh terisi, dan baca urutan bagiannya.",
    path: "/template-cv-kru-kapal-pesiar/",
    active: "blog",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(faq)],
    body,
  });
}

module.exports = { cvTemplatePage };
