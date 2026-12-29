// Halaman /biaya/.
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { pageHero, compareBlock } = require("../../lib/ui.js");
const { pricing, rp } = require("../content/pricing.js");
const { schoolPackages } = require("../content/school.js");

const biayaFaq = [
  {
    q: "Berapa biaya yang bisa saya bayar sekarang?",
    a: "Tahap 1 — Bahasa Inggris Kru Kapal Pesiar: Rp1.490.000 tanpa camp atau Rp1.990.000 dengan camp. Dibayar dua tahap: DP Rp500.000 setelah lolos konsultasi dan tes speaking, lalu pelunasan Rp990.000 sebelum kelas dimulai. Tambahan camp Rp500.000 dibayar bersama pelunasan.",
  },
  {
    q: "Kenapa biaya program 12 minggu belum bisa dibayar?",
    a: "Karena Tahap 2–3 dan OJT belum dibuka untuk pendaftaran. Izin LKP English Booster saat ini baru mencakup Kursus dan Pelatihan Bahasa Inggris, dan perluasan izin untuk program hospitality sedang diajukan. Kami tidak menagih tahap yang belum bisa kami jalankan. Daftar tunggunya gratis.",
  },
  {
    q: "Berapa rencana biaya program 12 minggu?",
    a: "Rp9.990.000 tanpa camp atau Rp10.490.000 dengan camp. Dibayar per tahap: Tahap 1 Rp1.490.000, Tahap 2 Rp4.500.000, Tahap 3 dan pendampingan OJT Rp4.000.000. Tahap 2 dan 3 baru ditagih setelah tahapnya resmi dibuka dan kamu memutuskan lanjut.",
  },
  {
    q: "Kalau saya sudah bayar Tahap 1 lalu lanjut ke Tahap 2, bagaimana hitungannya?",
    a: "Biaya Tahap 1 dihitung sebagai bagian dari biaya Program 12 Minggu, bukan tambahan. Jadi kalau kamu lanjut, yang dibayar berikutnya hanya Tahap 2 Rp4.500.000 dan Tahap 3 Rp4.000.000. Totalnya tetap Rp9.990.000 (atau Rp10.490.000 dengan camp), bukan Rp11.480.000.",
  },
  {
    q: "Apa saja yang belum termasuk?",
    a: "Untuk kelas offline di Pare, camp, modul, dan sertifikat fisik sudah termasuk. Makan peserta individu bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis. Dokumen pelaut, medikal, visa, dan kebutuhan pribadi selama masa tunggu belum termasuk. Bila kelas diikuti online, ongkos kirim sertifikat fisik (hard certificate) yang diminta peserta juga belum termasuk.",
  },
  {
    q: "Apakah camp dan makan termasuk?",
    a: "Camp, modul, dan sertifikat fisik sudah termasuk untuk kelas offline di Pare. Makan peserta individu bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis. Peserta online tidak mendapat camp. Untuk paket sekolah, camp rombongan yang kegiatannya di Pare sudah termasuk; makan mengikuti paket rombongan atau ditambah bila diminta, sesuai proposal.",
  },
  {
    q: "Sertifikatnya fisik atau e-sertifikat?",
    a: "Peserta kelas offline di Pare mendapat sertifikat fisik yang sudah termasuk biaya program, setelah menyelesaikan program dan penilaian sesuai ketentuan. Bila kelas dibuka online, peserta mendapat e-sertifikat dan modul; sertifikat fisik (hard certificate) bisa diminta dengan ongkos kirim ditanggung peserta. Untuk paket sekolah/rombongan offline, sertifikat fisik sudah termasuk sesuai proposal.",
  },
  {
    q: "Apakah ada biaya penempatan?",
    a: "Tidak ada biaya penempatan. Penerimaan, jadwal berangkat, dan penempatan adalah keputusan perusahaan kapal pesiar dan agen resmi.",
  },
  {
    q: "Bagaimana jika kelas dibatalkan lembaga?",
    a: "Seluruh pembayaran untuk layanan yang belum diterima dikembalikan 100%, termasuk DP Rp500.000, tanpa biaya admin. Ketentuan yang sama berlaku bila jadwal yang dijanjikan tidak tersedia.",
  },
  {
    q: "Kalau saya batal atau ingin pindah angkatan, bagaimana?",
    a: "Batal lebih dari 14 hari kalender sebelum kelas: DP kembali dikurangi biaya admin Rp100.000 dan pembayaran tahap lain kembali dikurangi biaya pihak ketiga yang terbukti tidak bisa dikembalikan. Batal 7–14 hari: DP kembali 50%. Batal kurang dari 7 hari: DP tidak kembali, tetapi bisa dialihkan satu kali ke angkatan berikutnya dalam 6 bulan. Setelah kelas berjalan tidak ada refund tunai untuk tahap yang sedang berjalan; keadaan darurat yang terbukti bisa diajukan untuk pembekuan atau pindah angkatan satu kali. Rincian lengkap ada di halaman Syarat & Ketentuan dan Kebijakan Refund.",
  },
  {
    q: "Bagaimana cara mengajukan refund dan berapa lama prosesnya?",
    a: "Ajukan tertulis lewat WhatsApp resmi SAIL 082231050400 dengan nama, program, nomor invoice, alasan, dan pilihan refund atau pindah jadwal. Keputusan dan rincian perhitungan dikirim tertulis maksimal 3 hari kerja setelah data lengkap. Refund yang disetujui diproses maksimal 7 hari kerja untuk transfer langsung dan 14 hari kerja untuk Midtrans, terhitung sejak data rekening tujuan lengkap dan keputusan final.",
  },
  {
    q: "Apakah DP SAIL sama dengan DP English Booster?",
    a: "Tidak. DP SAIL untuk Tahap 1 adalah Rp500.000, dibayar setelah lolos konsultasi dan tes speaking, dan kursi angkatan terkunci setelah DP terverifikasi. DP 30% minimal Rp250.000 dengan sisa maksimal 3 hari sebelum kelas adalah ketentuan program offline English Booster, bukan SAIL.",
  },
  {
    q: "Bagaimana kalau dibandingkan program diploma 1 tahun di Pare?",
    a: "Di poster publiknya, diploma 1 tahun di Pare dijual Rp13.500.000–14.500.000 plus pendaftaran Rp500.000 untuk 3 bulan kelas, 6 bulan OJT, dan 2 bulan pendalaman. Program 12 minggu kami Rp9.990.000, atau Rp10.490.000 dengan camp, untuk 12 minggu kelas dan OJT 3–6 bulan. Kalau dihitung per bulan, program 1 tahun terlihat lebih murah karena waktunya lebih panjang; kalau dihitung total dan waktu sampai bisa melamar, 12 minggu lebih ringan. Cek juga izin, akreditasi, dan janji OJT tertulis di lembaga mana pun.",
  },
  {
    q: "Kenapa 12 minggu, bukan 6 bulan atau 1 tahun?",
    a: "Karena yang dibandingkan bukan hanya tarif per bulan. Program 12 minggu selesai lebih cepat sehingga kamu bisa segera masuk tahap OJT dan melamar, sementara program yang lebih panjang menunda penghasilan pertama. Biaya program juga dipecah per tahap supaya risikonya kecil.",
  },
  {
    q: "Berapa biaya kelas lain?",
    a: "Marlins & Interview Sprint 2–4 minggu: Rp999.000–1.490.000. Harga final mengikuti format kelas yang dibuka. Peserta offline di Pare sudah termasuk camp, modul, dan sertifikat fisik; peserta online termasuk modul dan e-sertifikat, sedangkan hard certificate bisa diminta dengan ongkos kirim ditanggung peserta.",
  },
];

function biayaPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Biaya" }];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Biaya program",
    h1: "Biaya Program SAIL Academy Pare",
    lead: `Yang bisa dibayar sekarang hanya Tahap 1: ${rp(pricing.tahap1.priceFrom)} tanpa camp, ${rp(
      pricing.tahap1.priceTo
    )} dengan camp. Rencana biaya program 12 minggu sebesar ${rp(
      pricing.main.programPrice
    )} baru ditagih setelah Tahap 2 dibuka. Semua yang belum termasuk juga ditulis di halaman ini.`,
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <h2>Tahap 1 — bisa didaftarkan sekarang</h2>
      <p>Bahasa Inggris Kru Kapal Pesiar, 4 minggu kelas intensif di Kampung Inggris Pare, maksimal 12 peserta per angkatan. Ini tahap pertama dari Program 12 Minggu dan satu-satunya tahap yang sudah dibuka untuk pendaftaran.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Tahap pembayaran</th><th scope="col">Jumlah</th></tr></thead>
        <tbody>
          ${pricing.tahap1.stages
            .map((x) => `<tr><th scope="row">${chrome.esc(x.label)}</th><td>${rp(x.amount)}</td></tr>`)
            .join("\n          ")}
          <tr><th scope="row">Total tanpa camp</th><td><strong>${rp(pricing.tahap1.priceFrom)}</strong></td></tr>
          <tr><th scope="row">Total dengan camp</th><td><strong>${rp(pricing.tahap1.priceTo)}</strong></td></tr>
        </tbody>
      </table></div>
      <p>${chrome.esc(pricing.tahap1.refund)} Kursi angkatan terkunci setelah DP terverifikasi. Ketentuan pembatalan oleh peserta, pindah angkatan, dan proses refund ada di <a href="/syarat-ketentuan/">Syarat &amp; Ketentuan dan Kebijakan Refund</a>.</p>

      <h2>Program 12 minggu — rencana biaya, belum dibuka</h2>
      <p>Program lengkapnya berjalan 12 minggu kelas di Pare lalu OJT hotel 3–6 bulan. Tahap 2 (praktik F&amp;B Service atau Housekeeping), Tahap 3 (interview dan dokumen), dan OJT belum dibuka karena izin program hospitality masih diajukan. Biaya di bawah ini belum ditagih dan tidak perlu dibayar untuk masuk daftar tunggu.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Tahap pembayaran</th><th scope="col">Jumlah</th></tr></thead>
        <tbody>
          ${pricing.main.stages
            .map((x) => `<tr><th scope="row">${chrome.esc(x.label)}</th><td>${rp(x.amount)}</td></tr>`)
            .join("\n          ")}
          <tr><th scope="row">Total tanpa camp</th><td><strong>${rp(pricing.main.programPrice)}</strong></td></tr>
          <tr><th scope="row">Total dengan camp</th><td><strong>${rp(pricing.main.programPriceWithCamp)}</strong></td></tr>
        </tbody>
      </table></div>
      <p>Biaya Tahap 1 yang kamu bayar sekarang dihitung sebagai bagian dari angka di atas, bukan tambahan. Kalau kamu lanjut, yang dibayar berikutnya hanya Tahap 2 dan Tahap 3.</p>
      <p class="disclaimer-small">Tahap 2 dan Tahap 3 belum ditagih. Tidak ada pembayaran di muka untuk tahap yang belum dibuka.</p>

      <h2>Biaya dalam tiga angka</h2>
      <div class="grid grid-3">
        <div class="info-card">
          <p class="eyebrow">Bisa dibayar sekarang</p>
          <h3>${rp(pricing.tahap1.priceFrom)}</h3>
          <p>Tahap 1, 4 minggu kelas intensif di Pare, maksimal 12 peserta. Tanpa camp. Dengan camp ${rp(
            pricing.tahap1.priceTo
          )}.</p>
        </div>
        <div class="info-card">
          <p class="eyebrow">Rencana program 12 minggu</p>
          <h3>${rp(pricing.main.programPrice)}</h3>
          <p>Dibayar tiga tahap setelah Tahap 2 dibuka. Setara ±Rp3.330.000 per bulan untuk 12 minggu, yang kira-kira 3 bulan.</p>
        </div>
        <div class="info-card">
          <p class="eyebrow">Waktu yang dipakai</p>
          <h3>3 bulan, bukan 12</h3>
          <p>Program 1 tahun menunda penghasilan sekitar 8 bulan lebih lama. Dengan gaji awal kru Rp10 juta per bulan, selisih 8 bulan itu sekitar Rp80 juta — jauh lebih besar daripada selisih biaya programnya.</p>
        </div>
      </div>
      <p>Harga di halaman ini kami tulis terbuka. Di Kampung Inggris banyak lembaga baru menyebut biaya setelah kamu chat, jadi angka di atas bisa langsung kamu bandingkan. Untuk menghitung biaya program plus dokumen pelaut dalam satu angka, buka <a href="/kalkulator-biaya/">kalkulator biaya total</a>.</p>

      <h2>Yang sudah termasuk di Tahap 1</h2>
      <ul>
        ${pricing.included.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>

      <h2>Yang belum termasuk</h2>
      <ul>
        ${pricing.notIncluded.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>
      <p class="disclaimer-small">Tidak ada biaya penempatan. Penerimaan, jadwal berangkat, dan penempatan adalah keputusan perusahaan kapal pesiar dan agen resmi. Program ini tidak menjanjikan diterima, kapal tertentu, gaji tertentu, atau tanggal berangkat.</p>

      <h2>Semua program dan statusnya</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Program</th><th scope="col">Durasi</th><th scope="col">Biaya</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="/program/${pricing.tahap1.slug}/">${chrome.esc(pricing.tahap1.name)}</a></th><td>4 minggu</td><td>${rp(
            pricing.tahap1.priceFrom
          )}–${rp(pricing.tahap1.priceTo)}</td></tr>
          ${pricing.supporting
            .map(
              (x) =>
                `<tr><th scope="row"><a href="/program/${x.slug}/">${chrome.esc(x.name)}</a></th><td>${chrome.esc(
                  x.duration
                )}</td><td>${chrome.esc(x.priceLabel)}</td></tr>`
            )
            .join("\n          ")}
          <tr><th scope="row"><a href="/program/kapal-pesiar/">Program Kru Kapal Pesiar 12 Minggu</a></th><td>12 minggu + OJT</td><td>${rp(
            pricing.main.programPrice
          )} (rencana, belum dibuka)</td></tr>
          <tr><th scope="row"><a href="/program/food-beverage/">Jalur F&amp;B Service</a> / <a href="/program/housekeeping/">Housekeeping</a></th><td>6 minggu</td><td>Masuk biaya program (Tahap 2, belum dibuka)</td></tr>
        </tbody>
      </table></div>
      <p>Harga final mengikuti format kelas yang dibuka. Peserta offline di Pare sudah termasuk camp, modul, dan sertifikat fisik setelah menyelesaikan program dan penilaian sesuai ketentuan. Bila kelas dibuka online, biayanya termasuk modul dan e-sertifikat; sertifikat fisik (hard certificate) bisa diminta dengan ongkos kirim ditanggung peserta, dan camp tidak termasuk.</p>

      <h2>Bandingkan dengan program kursus kapal pesiar lain</h2>
      ${compareBlock({ heading: false })}

      <h2>Paket untuk sekolah</h2>
      <p>Untuk rombongan SMK/SMA. Angka di bawah adalah harga mulai; harga final ditulis di proposal setelah tanggal, jumlah siswa, dan kebutuhan makan jelas.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Paket</th><th scope="col">Durasi</th><th scope="col">Minimal</th><th scope="col">Harga mulai</th></tr></thead>
        <tbody>
          ${schoolPackages
            .map(
              (pkg) =>
                `<tr><th scope="row"><a href="/paket-sekolah/#${pkg.id}">${chrome.esc(pkg.name)}</a></th><td>${chrome.esc(
                  pkg.duration
                )}</td><td>${pkg.minimum} siswa</td><td>${chrome.esc(pkg.priceLabel)} ${chrome.esc(pkg.unit)}</td></tr>`
            )
            .join("\n          ")}
        </tbody>
      </table></div>
      <ul>
        <li>Camp rombongan sudah termasuk untuk kegiatan di Pare. Makan mengikuti paket atau ditambah bila diminta, dan ditulis di proposal.</li>
        <li>Transport dari sekolah belum termasuk, kecuali tertulis lain di proposal.</li>
        <li>Sertifikat fisik sudah termasuk sesuai proposal, diberikan setelah siswa menyelesaikan kegiatan dan penilaian.</li>
      </ul>
      <p>Rincian tiap paket, rundown, dan permintaan proposal ada di <a href="/paket-sekolah/">halaman paket sekolah</a>.</p>

      <h2>Perkiraan biaya hidup di Pare</h2>
      <p>Camp selama program offline di Pare sudah termasuk, begitu juga modul dan sertifikat fisiknya. Selain biaya program, siapkan anggaran makan (kecuali makan tambahan yang kamu minta dan dikonfirmasi tertulis), transport, laundry, dan pulsa selama kelas. Rinciannya ada di <a href="/blog/biaya-hidup-di-kampung-inggris-pare/">artikel biaya hidup di Kampung Inggris Pare</a>.</p>
    </div>
    <div class="inline-cta" style="margin-top:2rem">
      <div>
        <p class="inline-cta-title">Mau cek dulu apakah programnya cocok?</p>
        <p>Isi Cek Kelayakan 1 Menit, lalu konsultasi WhatsApp dan tes speaking singkat. Belum ada pembayaran di tahap itu.</p>
      </div>
      <div class="inline-cta-actions">
        <a class="btn btn-primary" href="/pendaftaran/">Cek Kelayakan 1 Menit</a>
        <a class="btn btn-wa" href="${chrome.waLink("Halo SAIL Academy Pare, saya ingin tanya biaya Tahap 1.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="biaya_cta">${icon("whatsapp")} Tanya via WhatsApp</a>
      </div>
    </div>
  </div>
</section>
${chrome.faqBlock(biayaFaq, { eyebrow: "FAQ biaya", title: "Pertanyaan seputar biaya", id: "faq" })}
${chrome.ctaBand({ waMsg: "Halo SAIL Academy Pare, saya ingin tanya biaya program." })}`;

  return chrome.layout({
    title: "Biaya Program Tahap 1 & Program 12 Minggu | SAIL Academy",
    description:
      "Biaya SAIL Academy Pare: Tahap 1 (4 minggu) Rp1.490.000–1.990.000 bisa didaftarkan sekarang. Rencana biaya program 12 minggu Rp9.990.000 belum dibuka.",
    path: "/biaya/",
    active: "biaya",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(biayaFaq)],
    body,
  });
}

module.exports = { biayaPage, biayaFaq };
