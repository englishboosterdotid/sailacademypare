// Peta jalan Program Kru Kapal Pesiar 12 Minggu — satu sumber untuk beranda,
// halaman program, halaman Tahap 1, dan FAQ.
//
// Aturan yang dipakai di seluruh situs:
//  - tahap 1 (4 minggu, bahasa Inggris) BISA DIDAFTARKAN SEKARANG (masih dalam
//    cakupan izin LKP: "Kursus dan Pelatihan Bahasa Inggris").
//  - tahap 2-3 dan OJT BELUM DIBUKA, menunggu perluasan izin program hospitality.
const roadmap = [
  {
    step: "Tahap 1",
    weeks: "Minggu 1–4",
    title: "Bahasa Inggris layanan tamu",
    desc: "Menyapa tamu, menjelaskan menu dan fasilitas, menangani keluhan, menjawab telepon, dan latihan interview dalam bahasa Inggris. Ditutup dengan simulasi Marlins.",
    status: "open",
    statusLabel: "Bisa didaftarkan sekarang",
    meta: "4 minggu · Rp1.990.000, camp termasuk",
    href: "/program/bahasa-inggris-kapal-pesiar/",
    cta: "Lihat Tahap 1",
  },
  {
    step: "Tahap 2",
    weeks: "Minggu 5–10",
    title: "Praktik departemen",
    desc: "Pilih satu jalur: F&B Service (table setup, sequence of service, menu, keluhan) atau Housekeeping (standar kamar, making bed, linen, privasi tamu).",
    status: "soon",
    statusLabel: "Dibuka setelah izin diperluas",
    meta: "6 minggu · Rp4.500.000, ditagih saat dibuka",
    href: "/program/kapal-pesiar/#peta-jalan",
    cta: "Lihat jalur",
  },
  {
    step: "Tahap 3",
    weeks: "Minggu 11–12",
    title: "Interview dan dokumen",
    desc: "CV bahasa Inggris, jawaban interview posisi dan perilaku, mock interview terekam, penilaian akhir, dan panduan dokumen pelaut.",
    status: "soon",
    statusLabel: "Dibuka setelah izin diperluas",
    meta: "2 minggu · Rp4.000.000, ditagih saat dibuka",
    href: "/program/kapal-pesiar/#peta-jalan",
    cta: "Lihat tahap",
  },
  {
    step: "Tahap 4",
    weeks: "Setelah lulus",
    title: "OJT hotel 3–6 bulan",
    desc: "Bagi yang lulus penilaian akhir: praktik kerja di hotel mitra sesuai kesepakatan tertulis, lalu pendampingan melamar lewat agen resmi.",
    status: "soon",
    statusLabel: "Menunggu kesepakatan hotel mitra",
    meta: "3–6 bulan · tanpa biaya penempatan",
    href: "/program/kapal-pesiar/#peta-jalan",
    cta: "Lihat OJT",
  },
];

const roadmapNote =
  "Tahap 2–3 dan OJT belum dibuka untuk pendaftaran karena izin LKP English Booster saat ini baru mencakup Kursus dan Pelatihan Bahasa Inggris. Perluasan izin sedang diajukan. Daftar tunggu gratis dan belum ada pembayaran untuk tahap yang belum dibuka.";

module.exports = { roadmap, roadmapNote };
