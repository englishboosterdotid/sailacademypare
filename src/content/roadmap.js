// Peta jalan Program Kru Kapal Pesiar 12 Minggu — satu sumber untuk beranda,
// halaman program, halaman Tahap 1, dan FAQ.
//
// Catatan internal: label status ("bisa didaftarkan sekarang", "daftar tunggu",
// "menunggu izin") sengaja TIDAK ditampilkan di kartu. Informasi itu dibawa di
// percakapan WhatsApp saat konsultasi dan di halaman Syarat & Ketentuan.
const roadmap = [
  {
    step: "Tahap 1",
    weeks: "Minggu 1–4",
    title: "Bahasa Inggris layanan tamu",
    desc: "Menyapa tamu, menjelaskan menu dan fasilitas, menangani keluhan, menjawab telepon, dan latihan interview dalam bahasa Inggris. Ditutup dengan simulasi Marlins.",
    meta: "4 minggu · Rp1.990.000, camp termasuk",
    href: "/program/bahasa-inggris-kapal-pesiar/",
    cta: "Lihat Tahap 1",
  },
  {
    step: "Tahap 2",
    weeks: "Minggu 5–10",
    title: "Praktik departemen",
    desc: "Pilih satu jalur: F&B Service (table setup, sequence of service, menu, keluhan) atau Housekeeping (standar kamar, making bed, linen, privasi tamu).",
    meta: "6 minggu · Rp4.500.000",
    href: "/program/food-beverage/",
    cta: "Lihat jalur F&B",
  },
  {
    step: "Tahap 3",
    weeks: "Minggu 11–12",
    title: "Interview dan dokumen",
    desc: "CV bahasa Inggris, jawaban interview posisi dan perilaku, mock interview terekam, penilaian akhir, dan panduan dokumen pelaut.",
    meta: "2 minggu · Rp3.500.000",
    href: "/program/kapal-pesiar/#peta-jalan",
    cta: "Lihat tahap",
  },
  {
    step: "Setelah lulus",
    weeks: "Persiapan melamar",
    title: "Persiapan OJT dan lamaran kerja",
    desc: "Bagi yang lulus penilaian akhir: dibantu menyiapkan lamaran OJT hotel dan lamaran lewat agen resmi. Penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, jadi tidak dijanjikan sebagai bagian pasti program.",
    meta: "Mengikuti ketersediaan hotel · tanpa biaya penempatan",
    href: "/program/kapal-pesiar/#peta-jalan",
    cta: "Lihat keterangan OJT",
  },
];

const roadmapNote =
  "Jadwal angkatan Tahap 1 berikutnya dikonfirmasi admin lewat WhatsApp. Tahap 2 dan Tahap 3 dibuka per angkatan, dan jadwalnya diumumkan lebih dulu ke peserta Tahap 1.";

module.exports = { roadmap, roadmapNote };
