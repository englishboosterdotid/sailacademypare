// Halaman /syarat-ketentuan/ — syarat & ketentuan dan kebijakan refund.
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { pageHero } = require("../../lib/ui.js");
const { pricing, rp } = require("../content/pricing.js");

const termsFaq = [
  {
    q: "Apakah deposit bisa kembali?",
    a: "Bisa, mengikuti tahap pembatalannya. Batal lebih dari 14 hari kalender sebelum kelas: deposit kembali dikurangi biaya admin Rp100.000. Batal 7–14 hari: deposit kembali 50%. Batal kurang dari 7 hari: deposit tidak kembali, tetapi bisa dialihkan satu kali ke angkatan berikutnya dalam 6 bulan. Bila lembaga yang membatalkan kelas atau jadwal yang dijanjikan tidak tersedia, deposit kembali 100% tanpa biaya admin.",
  },
  {
    q: "Apakah deposit SAIL sama dengan DP English Booster?",
    a: "Tidak. Deposit SAIL untuk Tahap 1 adalah Rp500.000 dan kursi angkatan terkunci setelah deposit terverifikasi. DP 30% minimal Rp250.000 adalah ketentuan program offline English Booster dan tidak berlaku untuk SAIL; refund deposit SAIL mengikuti tabel pada halaman ini.",
  },
  {
    q: "Apakah saya bisa membayar tahap 2 atau OJT sekarang?",
    a: "Tidak. Tahap 2–3 dan OJT belum dibuka, jadi belum ada tagihan untuk bagian itu. Daftar tunggunya gratis. Biaya tahap berikutnya baru ditagih setelah tahapnya resmi dibuka dan kamu memutuskan lanjut.",
  },
  {
    q: "Bagaimana kalau sudah mulai kelas lalu berhalangan?",
    a: "Tidak ada refund tunai untuk tahap yang sedang berjalan. Bila ada keadaan darurat yang bisa dibuktikan, sisa tahap yang belum dimulai dapat diajukan untuk dibekukan atau pindah angkatan satu kali.",
  },
  {
    q: "Berapa kehadiran minimum di SAIL?",
    a: "Kehadiran minimum 85% adalah gerbang untuk menyelesaikan tahap dan melanjutkan ke tahap berikutnya. Peserta yang tidak memenuhi gerbang tidak otomatis mendapat refund; pilihan remedial, pengulangan, atau pindah jadwal diputuskan tertulis.",
  },
  {
    q: "Refund dikirim ke mana dan berapa lama?",
    a: "Refund Midtrans dikembalikan melalui transaksi atau metode asal bila memungkinkan; bila tidak, ditransfer ke rekening atas nama peserta atau pembayar setelah verifikasi. Prosesnya maksimal 7 hari kerja untuk transfer langsung dan 14 hari kerja untuk Midtrans sejak data rekening tujuan lengkap dan keputusan final.",
  },
];

function termsPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Syarat & Ketentuan" }];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Syarat & Ketentuan",
    h1: "Syarat & Ketentuan dan Kebijakan Refund",
    lead: "Ketentuan pendaftaran, deposit, pembatalan, pindah angkatan, kehadiran, dan refund SAIL Academy Pare — Program Pelatihan Hospitality & Kapal Pesiar. Baca halaman ini sebelum membayar, supaya tidak ada yang mengejutkan di tengah jalan.",
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <p><em>Berlaku mulai 30 Desember 2026.</em></p>

      <h2>1. Ketentuan yang berlaku untukmu</h2>
      <ul>
        <li>Ketentuan yang mengikat adalah ketentuan tertulis pada invoice, proposal, atau perjanjian saat kamu membayar. Perubahan kebijakan sesudahnya tidak berlaku surut tanpa persetujuanmu.</li>
        <li>Refund dihitung dari pembayaran yang benar-benar terverifikasi, dikurangi nilai layanan yang sudah kamu terima dan biaya pihak ketiga yang sudah terlanjur dibayar serta tidak dapat dikembalikan. Rinciannya kami kirim tertulis.</li>
        <li>Tidak ada biaya admin tersembunyi. Biaya administrasi pembatalan peserta adalah Rp100.000 per pendaftaran individu, hanya bila pembatalan diajukan setelah pembayaran terverifikasi dan sebelum kelas mulai sesuai tabel di bawah. Biaya ini tidak dikenakan bila lembaga yang membatalkan atau mengubah jadwal secara material.</li>
        <li>Biaya Midtrans atau payment gateway yang tidak dikembalikan penyedia hanya dipotong bila jumlahnya dapat dibuktikan dan sudah dijelaskan sebelum pembayaran. Bila tidak dapat dibuktikan, lembaga yang menanggungnya.</li>
        <li>Pengajuan refund atau pindah jadwal dilakukan tertulis melalui WhatsApp resmi SAIL Academy Pare di <a href="${chrome.waLink("Halo SAIL Academy Pare, saya ingin mengajukan refund/pindah jadwal.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="syarat_ketentuan">082231050400</a>. Pesan yang masuk pada jam layanan setiap hari 08.00–20.00 WIB dicatat sebagai tanggal pengajuan hari itu; pesan di luar jam layanan dicatat pada jam layanan berikutnya, kecuali keadaan darurat yang dapat dibuktikan.</li>
        <li>Keputusan di luar ketentuan halaman ini hanya diambil pimpinan lembaga dan dicatat tertulis.</li>
      </ul>

      <h2>2. Tahap 1: deposit dan pembatalan</h2>
      <p>Yang bisa didaftarkan sekarang adalah Tahap 1 — Bahasa Inggris Kru Kapal Pesiar, 4 minggu: ${rp(
        pricing.tahap1.priceFrom
      )} tanpa camp atau ${rp(pricing.tahap1.priceTo)} dengan camp. Dibayar dua tahap: deposit ${rp(
        pricing.tahap1.stages[0].amount
      )} setelah lolos konsultasi dan tes speaking, lalu pelunasan ${rp(
        pricing.tahap1.stages[1].amount
      )} sebelum kelas dimulai. Tambahan camp ${rp(pricing.tahap1.stages[2].amount)} dibayar bersama pelunasan. Rincian tahapnya ada di <a href="/biaya/">halaman Biaya</a>.</p>
      <p>Deposit SAIL ini berbeda dari DP program offline English Booster. Di SAIL, deposit Tahap 1 adalah Rp500.000 dan kursi angkatan terkunci setelah deposit terverifikasi; ketentuan refund-nya mengikuti tabel di bawah. DP English Booster (30%, minimal Rp250.000, sisa dibayar maksimal 3 hari sebelum kelas) berlaku untuk program English Booster dan tidak dipakai di SAIL.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Tahap pembatalan</th><th scope="col">Ketentuan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Batal sebelum kelas, lebih dari 14 hari kalender</th><td>Deposit kembali 100% dikurangi biaya admin Rp100.000. Pembayaran tahap lain kembali 100% dikurangi biaya pihak ketiga yang terbukti tidak dapat dikembalikan.</td></tr>
          <tr><th scope="row">Batal 7–14 hari kalender sebelum kelas</th><td>Deposit kembali 50%. Pembayaran di atas deposit kembali 100% dikurangi layanan yang sudah diterima dan biaya pihak ketiga yang terbukti.</td></tr>
          <tr><th scope="row">Batal kurang dari 7 hari kalender sebelum kelas</th><td>Deposit tidak kembali, tetapi dapat dialihkan satu kali ke angkatan berikutnya dalam 6 bulan. Pembayaran di atas deposit kembali dikurangi layanan yang sudah diterima dan biaya pihak ketiga yang terbukti.</td></tr>
          <tr><th scope="row">Setelah kelas berjalan</th><td>Tidak ada refund tunai untuk tahap yang sedang berjalan. Sisa tahap yang belum dimulai dapat dibekukan atau pindah angkatan satu kali karena keadaan darurat yang terbukti.</td></tr>
          <tr><th scope="row">Lembaga membatalkan kelas atau jadwal yang dijanjikan tidak tersedia</th><td>Seluruh pembayaran untuk layanan yang belum diterima dikembalikan 100%, termasuk deposit, tanpa biaya admin.</td></tr>
          <tr><th scope="row">Peserta tidak memenuhi gerbang program</th><td>Bukan otomatis refund. Pilihan remedial, pengulangan, atau pindah jadwal diputuskan tertulis.</td></tr>
        </tbody>
      </table></div>
      <p>Modul yang sudah dibuka, camp yang sudah ditempati, dan layanan lain yang sudah diterima dinilai secara wajar dan dirinci dalam perhitungan. Tidak ada refund atas dokumen, medikal, visa, transport, atau biaya pihak ketiga lain yang kamu bayar langsung kepada pihak yang berhak dan sudah diproses, kecuali pihak tersebut mengembalikannya.</p>

      <h2>3. Program 12 minggu: belum dibuka</h2>
      <p>Program Kru Kapal Pesiar 12 Minggu terdiri dari Tahap 1 (4 minggu), Tahap 2 (6 minggu), Tahap 3 (2 minggu), dan OJT hotel 3–6 bulan. Saat ini baru Tahap 1 yang dibuka untuk pendaftaran. Tahap 2–3 dan OJT belum bisa didaftarkan karena izin LKP English Booster masih untuk Kursus dan Pelatihan Bahasa Inggris dan perluasan izin sedang diajukan.</p>
      <p>Biaya program 12 minggu adalah ${rp(pricing.main.programPrice)} tanpa camp atau ${rp(
        pricing.main.programPriceWithCamp
      )} dengan camp, dibayar per tahap: ${rp(pricing.main.stages[0].amount)} (Tahap 1, dibayar saat mendaftar Tahap 1), ${rp(
        pricing.main.stages[1].amount
      )} (Tahap 2, ditagih saat Tahap 2 dibuka dan kamu memutuskan lanjut), dan ${rp(
        pricing.main.stages[2].amount
      )} (Tahap 3 dan pendampingan OJT, ditagih saat Tahap 3 dibuka). Biaya Tahap 1 dihitung sebagai bagian dari biaya program, bukan tambahan. Tidak ada tagihan untuk tahap yang belum dibuka, dan daftar tunggunya gratis.</p>

      <h2>4. Kehadiran minimum 85% dan gerbang program</h2>
      <p>Kehadiran minimum peserta adalah <strong>85%</strong>. Kehadiran ini menjadi gerbang untuk menyelesaikan Tahap 1 dan melanjutkan ke tahap berikutnya. Bila kehadiran atau penilaianmu belum memenuhi gerbang, kami sampaikan pilihan remedial, pengulangan, atau pindah jadwal secara tertulis. Tidak memenuhi gerbang tidak otomatis berarti refund; ketentuan refund mengikuti tabel pada bagian 2.</p>

      <h2>5. Pindah angkatan dan perubahan jadwal</h2>
      <ul>
        <li>Deposit pada pembatalan kurang dari 7 hari sebelum kelas dapat dialihkan satu kali ke angkatan berikutnya dalam 6 bulan.</li>
        <li>Setelah kelas berjalan, pembekuan atau pindah angkatan satu kali dapat diajukan untuk sisa tahap yang belum dimulai bila ada keadaan darurat yang terbukti, mengikuti ketersediaan kuota angkatan tujuan.</li>
        <li>Bila lembaga mengubah hari atau jam secara material, perubahan diumumkan tertulis sesegera mungkin. Peserta yang tidak dapat mengikuti jadwal baru dapat memilih kelas pengganti, pindah angkatan, atau refund proporsional untuk bagian yang belum berjalan tanpa biaya admin.</li>
        <li>Kelas yang batal karena lembaga atau pengajar diganti penuh, bukan dihapus.</li>
      </ul>

      <h2>6. Rombongan sekolah dan institusi</h2>
      <p>Untuk <a href="/paket-sekolah/">paket rombongan sekolah</a>, ketentuan final wajib tertulis di proposal atau perjanjian. Bila proposal belum mengaturnya, ketentuan berikut yang berlaku:</p>
      <ul>
        <li>Batal lebih dari 30 hari kalender sebelum kegiatan: refund 100% dikurangi biaya pihak ketiga yang terbukti.</li>
        <li>Batal 15–30 hari kalender: refund 75% dari nilai kontrak yang sudah dibayar, dikurangi biaya pihak ketiga yang terbukti.</li>
        <li>Batal 7–14 hari kalender: refund 50%.</li>
        <li>Batal kurang dari 7 hari kalender: refund 25%, atau pindah tanggal satu kali dalam 6 bulan bila kapasitas tersedia.</li>
        <li>Pengurangan jumlah peserta setelah harga dikunci hanya dapat disesuaikan bila diajukan tertulis paling lambat 7 hari sebelum kegiatan dan tidak menurunkan minimum paket. Biaya camp, makan, atau transport yang sudah dipesan tetap ditagih sesuai bukti.</li>
        <li>Bila lembaga yang membatalkan, pembayaran untuk layanan yang belum diterima dikembalikan 100%, atau kegiatan dijadwalkan ulang sesuai pilihan sekolah.</li>
        <li>Keadaan kahar seperti bencana, larangan resmi, atau kondisi keselamatan diprioritaskan pindah tanggal; refund mengikuti biaya yang belum terpakai dan bukti pengeluaran.</li>
      </ul>

      <h2>7. Cara mengajukan refund atau pindah jadwal</h2>
      <ol>
        <li>Kirim nama, program, nomor invoice, alasan, dan pilihanmu (refund atau pindah jadwal) melalui WhatsApp resmi SAIL Academy Pare <a href="${chrome.waLink("Halo SAIL Academy Pare, saya ingin mengajukan refund/pindah jadwal.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="syarat_ketentuan">082231050400</a> pada jam layanan setiap hari 08.00–20.00 WIB. Untuk keperluan tertulis lain, email kami <a href="mailto:sailacademypare@gmail.com">sailacademypare@gmail.com</a>.</li>
        <li>Admin mencatat tanggal pengajuan dan memeriksa data kehadiran, layanan yang sudah diterima, serta fasilitas yang sudah dipakai.</li>
        <li>Keputusan dan rincian perhitungan dikirim tertulis maksimal <strong>3 hari kerja</strong> setelah data lengkap.</li>
        <li>Refund yang disetujui diproses maksimal <strong>7 hari kerja</strong> untuk transfer langsung dan maksimal <strong>14 hari kerja</strong> untuk Midtrans, terhitung sejak data rekening tujuan lengkap dan keputusan final. Waktu dana masuk setelah dilepas mengikuti bank atau payment gateway.</li>
        <li><strong>Midtrans:</strong> refund dikembalikan melalui transaksi atau metode asal bila fitur dan status transaksi memungkinkan, tanpa biaya tambahan di luar potongan yang sudah disetujui tertulis. Bila refund Midtrans tidak tersedia karena status atau metode, pengembalian dilakukan lewat transfer ke rekening atas nama peserta atau pembayar setelah verifikasi.</li>
        <li><strong>Transfer langsung:</strong> refund dikirim ke rekening atas nama peserta atau pembayar asal setelah diverifikasi. Kami tidak pernah meminta PIN, OTP, password, atau data kartu.</li>
        <li>Bukti refund, persetujuan, dan perhitungan disimpan pada invoice dan catatan administrasi lembaga.</li>
      </ol>

      <p class="disclaimer-small">Tidak ada biaya penempatan. Penerimaan, jadwal berangkat, dan penempatan adalah keputusan perusahaan kapal pesiar dan agen resmi; program ini tidak menjanjikan diterima, kapal tertentu, gaji tertentu, atau tanggal berangkat. SAIL Academy Pare adalah unit program LKP English Booster; izin operasional Kursus dan Pelatihan Bahasa Inggris No. 421.9/7987/418.20/2024, penambahan program hospitality dalam proses pengajuan.</p>
    </div>
  </div>
</section>
${chrome.faqBlock(termsFaq, { eyebrow: "FAQ refund", title: "Pertanyaan seputar refund dan pindah jadwal", id: "faq" })}
${chrome.ctaBand({ title: "Masih ragu sebelum membayar?", text: "Tanyakan dulu lewat WhatsApp. Admin menjelaskan tahap pembayaran, ketentuan deposit, dan jadwal angkatan berikutnya sebelum kamu memutuskan.", waMsg: "Halo SAIL Academy Pare, saya ingin tanya ketentuan deposit dan refund Tahap 1." })}`;

  return chrome.layout({
    title: "Syarat & Ketentuan dan Kebijakan Refund | SAIL Academy Pare",
    description:
      "Syarat dan ketentuan SAIL Academy Pare: deposit Tahap 1 Rp500.000, pembatalan, pindah angkatan, kehadiran minimum 85%, rombongan, dan proses refund.",
    path: "/syarat-ketentuan/",
    active: "",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(termsFaq)],
    body,
  });
}

module.exports = { termsPage, termsFaq };
