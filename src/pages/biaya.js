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
    a: `Tahap 1 — Bahasa Inggris Kru Kapal Pesiar: ${rp(pricing.tahap1.priceFrom)}, camp 4 minggu di Pare sudah termasuk. Dibayar dua tahap: DP ${rp(
      pricing.tahap1.stages[0].amount
    )} setelah lolos konsultasi dan tes speaking, lalu pelunasan ${rp(pricing.tahap1.stages[1].amount)} sebelum kelas dimulai.`,
  },
  {
    q: "Bagaimana cara membayar program 12 minggu?",
    a: "Dibayar per tahap. Tahap 1 Rp1.990.000 dibayar saat kamu mulai (DP Rp500.000 setelah lolos konsultasi dan tes speaking, sisa Rp1.490.000 sebelum kelas), Tahap 2 Rp4.500.000 saat praktik departemen dimulai, dan Tahap 3 Rp3.500.000 saat tahap interview dimulai. Kamu hanya membayar tahap yang sedang kamu jalani.",
  },
  {
    q: "Berapa total biaya program 12 minggu?",
    a: `${rp(pricing.main.programPrice)}, camp sudah termasuk. Dibayar per tahap: Tahap 1 ${rp(
      pricing.main.stages[0].amount
    )}, Tahap 2 ${rp(pricing.main.stages[1].amount)}, Tahap 3 ${rp(
      pricing.main.stages[2].amount
    )}. Tahap 2 dan 3 baru ditagih setelah tahapnya resmi dibuka dan kamu memutuskan lanjut.`,
  },
  {
    q: "Kalau saya sudah bayar Tahap 1 lalu lanjut ke Tahap 2, bagaimana hitungannya?",
    a: `Biaya Tahap 1 dihitung sebagai bagian dari biaya Program 12 Minggu, bukan tambahan. Jadi kalau kamu lanjut, yang dibayar berikutnya hanya Tahap 2 ${rp(
      pricing.main.stages[1].amount
    )} dan Tahap 3 ${rp(
      pricing.main.stages[2].amount
    )}. Totalnya tetap ${rp(pricing.main.programPrice)}, bukan ${rp(pricing.main.programPrice + pricing.main.stages[0].amount)}.`,
  },
  {
    q: "Apa saja yang belum termasuk?",
    a: "Camp, modul, dan sertifikat fisik sudah termasuk. Makan peserta individu bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis. Dokumen pelaut, medikal, visa, dan biaya hidup selama masa tunggu belum termasuk.",
  },
  {
    q: "Apakah camp dan makan termasuk?",
    a: "Camp, modul, dan sertifikat fisik sudah termasuk di biaya Tahap 1. Kamar diisi 2–4 orang sesuai luas, sudah ada kasur, almari, bantal, kipas, listrik, dan wifi, dengan tutor pendamping. Makan peserta individu bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis. Untuk paket sekolah, camp rombongan yang kegiatannya di Pare sudah termasuk; makan mengikuti paket rombongan atau ditambah bila diminta, sesuai proposal.",
  },
  {
    q: "Apakah ada kelas online?",
    a: "Belum. Tahap 1 dan Marlins Sprint berjalan offline di Pare, karena 40 dari 96 jam Tahap 1 ada di kelas camp pagi dan malam. Kelas online tidak dibuka selama formatnya masih begitu.",
  },
  {
    q: "Apakah sertifikatnya fisik?",
    a: "Ya, fisik dan sudah termasuk biaya program. Diberikan setelah kamu menyelesaikan program dan penilaian sesuai ketentuan. Untuk paket sekolah/rombongan, sertifikat fisik sudah termasuk sesuai proposal.",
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
    a: "DP Rp500.000 kembali penuh kalau kelas dibatalkan lembaga atau jadwal yang dijanjikan tidak tersedia. Kalau kamu sendiri yang membatalkan, berlaku potongan bertahap: makin dekat ke tanggal kelas, makin besar potongannya. Tabel lengkapnya ada di halaman Syarat & Ketentuan."
  },
  {
    q: "Bagaimana cara mengajukan refund dan berapa lama prosesnya?",
    a: "Ajukan tertulis lewat WhatsApp resmi SAIL 082231050400 dengan nama, program, nomor tagihan pembayaran, alasan, dan pilihan refund atau pindah jadwal. Keputusan dan rincian perhitungan dikirim tertulis maksimal 3 hari kerja setelah data lengkap. Refund yang disetujui diproses maksimal 7 hari kerja untuk transfer langsung dan 14 hari kerja untuk Midtrans, terhitung sejak data rekening tujuan lengkap dan keputusan final.",
  },
  {
    q: "Apakah DP SAIL sama dengan DP English Booster?",
    a: "Tidak. DP SAIL untuk Tahap 1 adalah Rp500.000, dibayar setelah lolos konsultasi dan tes speaking, dan kursi angkatan terkunci setelah DP terverifikasi. DP 30% minimal Rp250.000 dengan sisa maksimal 3 hari sebelum kelas adalah ketentuan program offline English Booster, bukan SAIL.",
  },
  {
    q: "Bagaimana cara membandingkan dengan program lain?",
    a: "Samakan dulu isinya: syarat masuknya (ada program yang mensyaratkan pengalaman hotel), apa saja yang termasuk, berapa lama sampai bisa melamar, dan bagaimana keterangan OJT-nya tertulis. Menghitung tarif per bulan dari program yang lama dan isinya berbeda gampang menyesatkan. Di SAIL totalnya Rp9.990.000 untuk 12 minggu kelas, camp sudah termasuk, dibayar per tahap.",
  },
  {
    q: "Apakah OJT hotel dijanjikan?",
    a: "Tidak dijanjikan sebagai bagian pasti program. Setelah lulus 12 minggu, kamu dibantu menyiapkan lamaran OJT hotel dan lamaran kerja. Penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, dan keterangannya disampaikan tertulis sebelum kamu memutuskan lanjut ke tahap berikutnya.",
  },
  {
    q: "Kenapa 12 minggu, bukan 6 bulan atau 1 tahun?",
    a: "Karena 12 minggu kelas intensif cukup untuk membangun bahasa Inggris layanan tamu, praktik satu departemen, dan persiapan interview secara berurutan, tanpa menunggu setahun untuk mulai melamar. Biaya program juga dipecah per tahap supaya risikonya kecil: kamu hanya membayar tahap yang sedang dijalani.",
  },
  {
    q: "Berapa biaya kelas lain?",
    a: "Marlins & Interview Sprint 2–4 minggu: Rp999.000–1.490.000. Harga final mengikuti kebutuhan remedial. Kelasnya offline di Pare; modul dan sertifikat fisik sudah termasuk, camp dihitung terpisah dan dikonfirmasi admin sebelum pendaftaran.",
  },
];

function biayaPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Biaya" }];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Biaya program",
    h1: "Biaya Program SAIL Academy Pare",
    lead: `Mulai dari ${rp(
      pricing.tahap1.priceFrom
    )} untuk 4 minggu pertama, camp sudah termasuk. Total program 12 minggu ${rp(
      pricing.main.programPrice
    )}, dibayar per tahap: kamu hanya membayar tahap yang sedang dijalani.`,
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <h2>Tahap 1 — 4 minggu bahasa Inggris</h2>
      <p>Bahasa Inggris Kru Kapal Pesiar, 4 minggu kelas intensif di Kampung Inggris Pare, maksimal 12 peserta per angkatan. Ini tahap pertama dari Program 12 Minggu: Senin–Kamis 4 pertemuan sehari, Jumat ujian mingguan, total 96 jam.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Tahap pembayaran</th><th scope="col">Jumlah</th></tr></thead>
        <tbody>
          ${pricing.tahap1.stages
            .map((x) => `<tr><th scope="row">${chrome.esc(x.label)}</th><td>${rp(x.amount)}</td></tr>`)
            .join("\n          ")}
          <tr><th scope="row">Total (camp sudah termasuk)</th><td><strong>${rp(pricing.tahap1.priceFrom)}</strong></td></tr>
        </tbody>
      </table></div>
      <p>${chrome.esc(pricing.tahap1.refund)} Kursi angkatan terkunci setelah DP terverifikasi. Ketentuan pembatalan oleh peserta, pindah angkatan, dan proses refund ada di <a href="/syarat-ketentuan/">Syarat &amp; Ketentuan dan Kebijakan Refund</a>.</p>

      <h2>Program 12 minggu — total dan tahapannya</h2>
      <p>Program lengkapnya berjalan 12 minggu kelas di Pare: Tahap 2 praktik F&amp;B Service atau Housekeeping, lalu Tahap 3 interview dan dokumen. Setelah lulus, kamu dibantu menyiapkan lamaran OJT hotel dan lamaran kerja; penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, jadi tidak dijanjikan sebagai bagian pasti program. Pembayarannya mengikuti tahap yang sedang kamu jalani.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Tahap pembayaran</th><th scope="col">Jumlah</th></tr></thead>
        <tbody>
          ${pricing.main.stages
            .map((x) => `<tr><th scope="row">${chrome.esc(x.label)}</th><td>${rp(x.amount)}</td></tr>`)
            .join("\n          ")}
          <tr><th scope="row">Total (camp sudah termasuk)</th><td><strong>${rp(pricing.main.programPrice)}</strong></td></tr>
        </tbody>
      </table></div>
      <p>Tahap 1 yang kamu bayar sekarang sudah termasuk di angka itu. Kalau kamu lanjut, sisanya hanya Tahap 2 dan Tahap 3.</p>
      <p class="disclaimer-small">Tahap 2 dan Tahap 3 ditagih saat tahapnya dimulai, bukan di muka.</p>

      <h2>Biaya dalam tiga angka</h2>
      <div class="grid grid-3">
        <div class="info-card">
          <p class="eyebrow">Bisa dibayar sekarang</p>
          <h3>${rp(pricing.tahap1.priceFrom)}</h3>
          <p>Tahap 1, 4 minggu kelas intensif di Pare, maksimal 12 peserta. Camp 4 minggu sudah termasuk.</p>
        </div>
        <div class="info-card">
          <p class="eyebrow">Rencana program 12 minggu</p>
          <h3>${rp(pricing.main.programPrice)}</h3>
          <p>Dibayar per tahap: Tahap 1 Rp1.990.000, Tahap 2 Rp4.500.000, Tahap 3 Rp3.500.000. Kamu hanya membayar tahap yang sedang dijalani.</p>
        </div>
        <div class="info-card">
          <p class="eyebrow">Waktu yang dipakai</p>
          <h3>12 minggu kelas</h3>
          <p>4 minggu bahasa Inggris, 6 minggu praktik departemen, 2 minggu interview dan dokumen. Setelah itu kamu menyiapkan lamaran OJT dan lamaran kerja.</p>
        </div>
      </div>
      <p>Semua angka di atas terbuka sejak awal, jadi kamu bisa membandingkannya sebelum menghubungi kami. Banyak lembaga di Kampung Inggris baru menyebut biaya setelah kamu chat. Mau lihat total biaya program plus dokumen pelaut dalam satu angka? Buka <a href="/kalkulator-biaya/">kalkulator biaya total</a>.</p>

      <h2>Yang kamu dapat di Tahap 1</h2>
      <ul>
        ${pricing.included.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>

      <h2>Yang perlu kamu siapkan sendiri</h2>
      <ul>
        ${pricing.notIncluded.map((x) => `<li>${chrome.esc(x)}</li>`).join("\n        ")}
      </ul>
      <p class="disclaimer-small">Tanpa biaya penempatan. Penerimaan, jadwal berangkat, dan penempatan adalah keputusan perusahaan kapal pesiar dan agen resmi, bukan janji lembaga kursus.</p>

      <h2>Semua program dan statusnya</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Program</th><th scope="col">Durasi</th><th scope="col">Biaya</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="/program/${pricing.tahap1.slug}/">${chrome.esc(pricing.tahap1.name)}</a></th><td>4 minggu</td><td>${rp(
            pricing.tahap1.priceFrom
          )}</td></tr>
          ${pricing.supporting
            .map(
              (x) =>
                `<tr><th scope="row"><a href="/program/${x.slug}/">${chrome.esc(x.name)}</a></th><td>${chrome.esc(
                  x.duration
                )}</td><td>${chrome.esc(x.priceLabel)}</td></tr>`
            )
            .join("\n          ")}
          <tr><th scope="row"><a href="/program/kapal-pesiar/">Program Kru Kapal Pesiar 12 Minggu</a></th><td>12 minggu</td><td>${rp(
            pricing.main.programPrice
          )}</td></tr>
          <tr><th scope="row"><a href="/program/food-beverage/">Jalur F&amp;B Service</a> / <a href="/program/housekeeping/">Housekeeping</a></th><td>6 minggu</td><td>Masuk biaya program (Tahap 2)</td></tr>
        </tbody>
      </table></div>
      <p>Camp 4 minggu di Pare sudah termasuk di harga dan tidak dijual terpisah. Kamar diisi 2–4 orang sesuai luas ruangan, sudah ada kasur, almari, bantal, kipas, listrik, dan wifi, dengan tutor pendamping. Kelas camp pagi (vocabulary dan drill) dan kelas camp malam (speaking practice) dipegang tutor camp. Kelas utama dipegang tutor SAIL. Modul dan sertifikat fisik juga sudah termasuk.</p>

      <h2>Biaya SAIL, dan cara membandingkannya</h2>
      ${compareBlock({ heading: false })}

      <h2>Paket untuk sekolah</h2>
      <p>Untuk rombongan SMK/SMA. Angka di bawah adalah harga mulai per siswa; rincian biaya dan fasilitas ada di proposal.</p>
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
      <p>Camp 4 minggu, modul, dan sertifikat fisik sudah termasuk di biaya program. Selain itu, siapkan anggaran makan (kecuali makan tambahan yang kamu minta dan dikonfirmasi tertulis), transport, laundry, dan pulsa selama kelas. Rinciannya ada di <a href="/blog/biaya-hidup-di-kampung-inggris-pare/">artikel biaya hidup di Kampung Inggris Pare</a>.</p>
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
      "Biaya SAIL Academy Pare: Tahap 1 (4 minggu) Rp1.990.000, camp sudah termasuk. Total program 12 minggu Rp9.990.000, dibayar per tahap.",
    path: "/biaya/",
    active: "biaya",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(biayaFaq)],
    body,
  });
}

module.exports = { biayaPage, biayaFaq };
