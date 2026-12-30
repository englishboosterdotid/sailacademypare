// Halaman /latihan-interview-kapal-pesiar/ — lembar latihan interview (PDF) gratis.
const site = require("../../site.config.js");
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { pageHero } = require("../../lib/ui.js");

function interviewSheetPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Lembar Latihan Interview" }];
  const pdf = "/downloads/lembar-latihan-interview-kapal-pesiar.pdf";
  const waMsg = "Halo SAIL Academy Pare, saya sudah unduh lembar latihan interview kapal pesiar dan ingin tanya tentang kelas interview.";

  const isi = [
    "30 pertanyaan dalam lima kelompok: pembuka, pengalaman dan keterampilan, situasional, kepribadian, penutup.",
    "Satu baris kerangka jawaban di bawah tiap pertanyaan, dalam bahasa Indonesia, supaya kamu tahu arah jawabannya.",
    "Lima contoh jawaban lengkap dalam bahasa Inggris, dengan catatan kenapa jawaban itu berhasil.",
    "Kerangka situasi–tugas–tindakan–hasil dan urutan dengar–minta maaf–solusi–lapor.",
    "Checklist sepuluh poin untuk menilai kesiapanmu sendiri sebelum wawancara.",
    "Tabel catatan latihan untuk menandai pertanyaan yang masih tersendat.",
  ];

  const cuplikan = [
    ["Tell me about yourself.", "Jawab 45–60 detik: siapa kamu, pengalaman atau pelatihan yang relevan, dan kenapa melamar posisi ini."],
    ["Why do you want to work on a cruise ship?", "Sebut alasan yang spesifik: suka melayani tamu, ingin bekerja dengan orang dari berbagai negara, ingin berkembang."],
    ["What is your weakness?", "Sebut kelemahan nyata dan langkah yang sudah kamu lakukan untuk memperbaikinya."],
    ["What would you do if a guest complains?", "Dengar, minta maaf, cari solusi yang bisa kamu berikan, lalu lapor atasan."],
    ["Do you have any questions for us?", "Siapkan satu atau dua: jadwal pelatihan, rute awal, atau dokumen yang perlu disiapkan."],
  ];

  const faq = [
    {
      q: "Apakah lembar ini termasuk latihan Marlins Test?",
      a: "Tidak. Marlins Test adalah tes bahasa Inggris terpisah dengan soal listening, reading, dan grammar. Lembar ini khusus wawancara. Untuk simulasi Marlins, ada di kelas Marlins & Interview Sprint.",
    },
    {
      q: "Berapa lama waktu latihan yang wajar?",
      a: "Dua pekan, 15–20 menit sehari. Cukup untuk menjawab 30 pertanyaan dua kali dan merekam ulang yang masih tersendat.",
    },
    {
      q: "Interview-nya pakai bahasa Indonesia atau Inggris?",
      a: "Wawancara dengan perusahaan kapal pesiar umumnya berbahasa Inggris. Wawancara awal dengan agen kadang berbahasa Indonesia, tetapi kerangka jawaban di lembar ini tetap berguna untuk keduanya.",
    },
    {
      q: "Boleh dicetak dan dibagikan ke teman?",
      a: "Boleh. Cetak untuk diri sendiri atau bagikan filenya ke teman yang juga sedang melamar. Jangan dijual atau diubah isinya.",
    },
    {
      q: "Apakah latihan ini menjamin lolos wawancara?",
      a: "Tidak. Keputusan penerimaan ada di agen dan perusahaan kapal pesiar. Yang bisa kamu kendalikan: kejelasan bahasa Inggris, cerita pengalaman yang jujur, dan kesiapan dokumen.",
    },
  ];

  const body = `${pageHero({
    crumbs,
    eyebrow: "Panduan gratis",
    h1: "Lembar Latihan Interview Kapal Pesiar",
    lead: "30 pertanyaan yang paling sering keluar, satu baris kerangka jawaban untuk tiap pertanyaan, dan lima contoh jawaban lengkap dalam bahasa Inggris. Empat halaman, siap dicetak.",
    extra: `<div class="hero-actions" style="margin-top:1.2rem">
      <a class="btn btn-primary btn-lg" href="${pdf}" download>${icon("file")} Unduh Lembar Latihan (PDF)</a>
      <a class="btn btn-outline-light btn-lg" href="#contoh">Lihat Contoh Jawaban</a>
    </div>`,
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <h2>Cara pakai lembar ini</h2>
      <p>Latihan interview yang berhasil bukan yang paling lama, melainkan yang paling sering diulang dengan cara yang benar. Tiga langkah ini sudah cukup untuk satu lembar:</p>
      <ol>
        <li>Jawab dulu di kertas, dalam bahasa Inggris, tanpa melihat contoh. Tulis poin, bukan kalimat panjang.</li>
        <li>Rekam suaramu dengan ponsel. Target 45–60 detik untuk pertanyaan pembuka, 20–40 detik untuk sisanya.</li>
        <li>Dengarkan ulang, tandai kalimat yang tersendat, lalu latih lagi di depan cermin atau teman sampai tidak terdengar menghafal.</li>
      </ol>
      <p>Kenapa harus direkam? Karena masalah yang paling sering muncul bukan kekurangan kosakata, melainkan kalimat yang terlalu panjang dan jawaban yang berputar-putar. Rekaman menunjukkan itu dalam sekali dengar, dan kamu bisa langsung memotong bagian yang tidak perlu.</p>
    </div>
  </div>
</section>
<section class="section section-sand">
  <div class="container narrow">
    <div class="prose">
      <h2>Isi lembarnya</h2>
      <ul>
        ${isi.map((t) => `<li>${chrome.esc(t)}</li>`).join("\n        ")}
      </ul>
      <h2>Lima pertanyaan pertama</h2>
      <p>Ini cuplikan dari bagian pembuka. Kerangka lengkap untuk 30 pertanyaan ada di PDF.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Pertanyaan</th><th scope="col">Kerangka jawaban</th></tr></thead>
        <tbody>
          ${cuplikan
            .map((r) => `<tr><th scope="row" style="min-width:220px">${r[0]}</th><td>${chrome.esc(r[1])}</td></tr>`)
            .join("\n          ")}
        </tbody>
      </table></div>
    </div>
  </div>
</section>
<section class="section section-white" id="contoh">
  <div class="container narrow">
    <div class="prose">
      <h2>Dua contoh jawaban</h2>
      <p>Dua jawaban di bawah memakai profil yang sama dengan contoh CV: waitress hotel satu tahun, melamar posisi F&amp;B Service. Pakai strukturnya, ganti isinya dengan pengalamanmu sendiri.</p>
    </div>
    <div class="qa-card">
      <p class="qa-q"><span>1</span>Tell me about yourself.</p>
      <p class="qa-a">Good morning. My name is Rina Kusumawati, I am 23 and I come from Surabaya. For the last year I have worked as a waitress at Hotel Grand Nusantara, where I serve 40 to 60 guests per shift and take orders in English for foreign guests. Before that I worked part-time in a cafe while I was at SMK Negeri 1 Surabaya, majoring in hospitality. I am applying for Food and Beverage Service because I enjoy meeting guests and I want to work with a team from different countries.</p>
      <p class="qa-why">Lima kalimat: pembuka, pengalaman, latar pendidikan, alasan melamar. Tidak ada kalimat yang tidak perlu.</p>
    </div>
    <div class="qa-card">
      <p class="qa-q"><span>9</span>What is your weakness?</p>
      <p class="qa-a">My English is still improving, especially when a guest speaks quickly. So I practice every day by recording my answers and I ask my supervisor to repeat an order when I am not sure. In the last few months I can already take orders for a full section without help.</p>
      <p class="qa-why">Kelemahan nyata, tindakan yang sudah jalan, dan bukti kemajuan. Jangan menjawab “I am a perfectionist”.</p>
    </div>
    <div class="prose">
      <p>Tiga contoh lain ada di PDF: alasan melamar ke kapal pesiar, cara menangani tamu yang komplain, dan pertanyaan yang bisa kamu ajukan ke pewawancara di akhir sesi.</p>
    </div>
  </div>
</section>
<section class="section section-sand">
  <div class="container narrow">
    <div class="prose">
      <h2>Setelah latihan di rumah</h2>
      <p>Lembar ini untuk latihan mandiri. Kalau ingin dilatih langsung, <a href="/program/bahasa-inggris-hospitality/">Marlins &amp; Interview Sprint</a> (2–4 minggu) berisi simulasi interview, jawaban untuk pertanyaan posisi dan perilaku, CV bahasa Inggris, dan mock interview terekam. Untuk yang belum punya dasar, mulailah dari <a href="/program/bahasa-inggris-kapal-pesiar/">Tahap 1</a> (4 minggu, camp sudah termasuk).</p>
      <p>Berkas lamaran yang lain ada di <a href="/checklist-dokumen-pelaut/">Checklist Dokumen Pelaut</a>, dan templat CV satu halaman bisa diunduh di <a href="/template-cv-kru-kapal-pesiar/">Template CV Kru Kapal Pesiar</a>.</p>
    </div>
  </div>
</section>
${chrome.faqBlock(faq, { eyebrow: "FAQ latihan", title: "Pertanyaan seputar latihan interview", id: "faq" })}
${chrome.ctaBand({
  title: "Mau dilatih langsung oleh tutor?",
  text: "Simulasi interview bahasa Inggris, latihan menjawab pertanyaan posisi dan perilaku, dan simulasi Marlins ada di Marlins & Interview Sprint atau Tahap 1. Konsultasi awal belum berbayar.",
  waMsg: "Halo SAIL Academy Pare, saya sudah unduh lembar latihan interview kapal pesiar dan ingin tanya tentang kelas interview.",
})}`;

  return chrome.layout({
    title: "Lembar Latihan Interview Kapal Pesiar (PDF Gratis) | SAIL",
    description:
      "30 pertanyaan interview kru kapal pesiar dengan kerangka jawaban, lima contoh jawaban bahasa Inggris, dan checklist kesiapan. PDF empat halaman, gratis.",
    path: "/latihan-interview-kapal-pesiar/",
    active: "blog",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(faq)],
    body,
  });
}

module.exports = { interviewSheetPage };
