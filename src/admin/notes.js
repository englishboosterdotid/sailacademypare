/* Catatan internal admin — dirender di #/catatan.
   Diperbarui manual setiap kali ada keputusan copy, harga, atau izin.
   File ini hanya dibaca panel admin (noindex), tidak ikut ke halaman publik. */
window.SAIL_NOTES = {
  updated: "30 Desember 2026",
  intro:
    "Referensi untuk admin dan penjualan: apa yang sengaja tidak ditampilkan di situs, kalimat yang masih perlu diputuskan, dan angka yang berlaku sekarang. Prinsipnya: calon siswa konsultasi dulu lewat WhatsApp, jadi label status dan kalimat defensif tidak perlu muncul di halaman publik.",
  sections: [
    {
      title: "Sudah dihapus dari halaman publik",
      type: "list",
      note: "Jangan dikembalikan ke situs.",
      items: [
        "Chip dan badge status: \"Bisa didaftarkan sekarang\", \"Tahap 2 · daftar tunggu\", \"Dibuka setelah izin diperluas\", \"Menunggu kesepakatan hotel mitra\".",
        "Baris fakta \"Status: Dibuka untuk pendaftaran\" dan \"Tahap 1 dibuka · Tahap 2–3 daftar tunggu\".",
        "Dropdown navigasi, footer, kalkulator biaya, dan dropdown Cek Kelayakan (\"(daftar tunggu)\" diganti \"(4 tahap)\").",
        "Judul bagian \"Tahap 1 — bisa didaftarkan sekarang\" jadi \"Tahap 1 — 4 minggu bahasa Inggris\"; \"Program 12 minggu — rencana biaya, belum dibuka\" jadi \"total dan tahapannya\".",
        "FAQ \"Kapan jalur F&B bisa didaftarkan?\" jadi \"Bagaimana cara masuk jalur F&B?\"; \"Kenapa biaya program 12 minggu belum bisa dibayar?\" jadi \"Bagaimana cara membayar program 12 minggu?\".",
        "Frasa catatan internal: \"rencana biaya\", \"ditulis terbuka\", \"kami tulis apa adanya\", \"angka di atas bisa langsung kamu bandingkan\".",
        "Disclaimer pembatalan panjang di halaman pemasaran diringkas; tabel rincinya hanya ada di halaman Syarat & Ketentuan.",
        "Kata \"program\" di navbar header (label menu jadi \"Kelas\", \"Kru Kapal Pesiar 12 Minggu\", \"Lihat Semua Kelas\").",
      ],
    },
    {
      title: "Masih ada di publik — perlu keputusan pemilik",
      type: "table",
      head: ["Kalimat / bagian", "Lokasi", "Kenapa berisiko", "Usul"],
      rows: [
        [
          "\"Tahap 2, Tahap 3, dan OJT dijalankan setelah izin program hospitality lembaga diperluas.\"",
          "Syarat & Ketentuan §3",
          "Kalau dihapus total, siswa bisa mengira bisa lanjut ke Tahap 2",
          "Biarkan hanya di S&K, jangan dikembalikan ke halaman pemasaran",
        ],
        [
          "\"Penambahan program hospitality sedang diajukan ke Dinas Pendidikan\"",
          "FAQ beranda",
          "Menyebut proses yang belum selesai",
          "Cukup nomor izin yang berlaku, atau hapus",
        ],
        [
          "\"penambahan program hospitality dalam proses pengajuan\"",
          "Footer legal",
          "Terbaca di semua halaman",
          "Pindahkan ke halaman Tentang; footer cukup nomor izin",
        ],
        [
          "Tabel pembatalan: DP tidak kembali, refund 50%, potongan admin Rp100.000",
          "Syarat & Ketentuan, FAQ",
          "Wajib secara hukum, tapi menakutkan di halaman jualan",
          "Tetap di S&K; di FAQ cukup satu kalimat (sudah dilakukan)",
        ],
        [
          "\"Kehadiran minimum 85% … tidak otomatis refund\"",
          "S&K, FAQ",
          "Terdengar seperti ancaman",
          "Tulis ulang jadi manfaat: \"Kehadiran 85% supaya latihanmu tidak sia-sia\"; sanksi tetap di S&K",
        ],
        [
          "\"OJT dan wawancara agen mengikuti kesepakatan resmi dengan hotel mitra\"",
          "/tentang/",
          "Terdengar belum ada mitra",
          "Ganti jadi \"OJT dijalankan bersama hotel mitra\" setelah MoU ditandatangani",
        ],
        [
          "\"Harga mulai … harga final ditulis di proposal … belum termasuk transport\"",
          "/paket-sekolah/",
          "Terdengar administratif",
          "Pindahkan detail ke FAQ; di kartu cukup \"Mulai Rp279.000/siswa\"",
        ],
        [
          "\"camp dihitung terpisah dan dikonfirmasi admin sebelum pendaftaran\"",
          "Marlins & Interview Sprint",
          "Terdengar ragu-ragu",
          "Tetapkan satu angka camp untuk Marlins supaya bisa ditulis langsung",
        ],
        [
          "\"Harga bisa berubah, jadi konfirmasi langsung ke lembaganya\"",
          "Tabel pembanding di /biaya/",
          "Justru melindungi",
          "Biarkan",
        ],
      ],
    },
    {
      title: "Angka yang berlaku sekarang",
      type: "table",
      head: ["Hal", "Nilai"],
      rows: [
        ["Tahap 1 (4 minggu, offline Pare)", "Rp1.990.000, camp 4 minggu sudah termasuk"],
        ["Pembayaran Tahap 1", "DP Rp500.000 setelah lolos konsultasi dan tes speaking, pelunasan Rp1.490.000 sebelum kelas"],
        ["Program 12 minggu", "Rp10.490.000 (Tahap 1 Rp1.990.000 + Tahap 2 Rp4.500.000 + Tahap 3 Rp4.000.000)"],
        ["Biaya per bulan sampai siap melamar", "±Rp1.166.000 (9 bulan); diploma 1 tahun ±Rp1.227.000"],
        ["Jadwal Tahap 1", "Senin–Kamis 4 pertemuan: kelas camp pagi 60', main class 2 × 90', kelas camp malam 90'; Jumat exam 2 jam"],
        ["Total jam Tahap 1", "96 jam untuk 4 minggu (48 main class, 40 kelas camp, 8 exam), 24 jam per minggu"],
        ["Kuota", "Maksimal 12 peserta per angkatan"],
        ["Izin", "LKP English Booster, No. 421.9/7987/418.20/2024, Kursus dan Pelatihan Bahasa Inggris"],
        ["Kos pasar Pare (tanpa kerja sama)", "Rp400–700 ribu per bulan, kamar AC/kamar mandi dalam bisa lebih"],
        ["Tarif kos kerja sama lembaga", "Rp200–350 ribu per bulan (internal, jangan ditulis di situs)"],
        ["Pembanding pasar (poster publik, Des 2026)", "Diploma 1 tahun Rp13,5–14,5 jt + 500 rb; Executive 10 bulan Rp12–12,5 jt + 250 rb; EFCS 2 bulan Rp7 jt + 150 rb"],
      ],
    },
    {
      title: "Data yang masih perlu diisi pemilik",
      type: "list",
      items: [
        "Isi camp Rp500.000: berapa orang per kamar, listrik/air/wifi termasuk atau tidak, ada tutor jaga malam atau tidak.",
        "Konfirmasi jam: main class 2 × 90 menit per hari, kelas camp pagi 60 menit, kelas camp malam 90 menit, Jumat exam 2 jam.",
        "Konfirmasi bahwa kelas camp dipegang tutor camp dan sudah termasuk biaya camp.",
        "Perbaiki artikel biaya hidup di Kampung Inggris Pare: angka kos Rp400–700 ribu sudah sesuai, belum menyebut tarif kerja sama lembaga.",
        "Tanggal perluasan izin program hospitality: setelah keluar, semua kalimat \"setelah izin diperluas\" bisa dihapus permanen.",
        "Google Search Console dan GA4: ID belum dipasang.",
      ],
    },
  ],
};
