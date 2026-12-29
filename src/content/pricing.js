// Harga program SAIL Academy Pare — satu sumber untuk /biaya/, halaman program, FAQ, schema.
//
// Posisi: program 12 minggu adalah flagship. Yang bisa didaftarkan sekarang adalah
// Tahap 1 (bahasa Inggris, 4 minggu) — masih dalam cakupan izin LKP English Booster
// ("Kursus dan Pelatihan Bahasa Inggris"). Tahap 2–3 dan OJT menunggu perluasan izin.
function rp(n) {
  return "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const pricing = {
  updated: "30 Desember 2026",

  // Tahap 1 — bisa didaftarkan sekarang.
  tahap1: {
    slug: "bahasa-inggris-kapal-pesiar",
    name: "Tahap 1 — Bahasa Inggris Kru Kapal Pesiar",
    duration: "4 minggu kelas intensif di Pare",
    capacity: "Maksimal 12 peserta per angkatan",
    priceFrom: 1490000,
    priceTo: 1990000,
    stages: [
      { label: "DP (uang muka) setelah lolos konsultasi dan tes speaking", amount: 500000 },
      { label: "Pelunasan sebelum kelas dimulai (tanpa camp)", amount: 990000 },
      { label: "Tambahan bila ikut camp di Pare", amount: 500000 },
    ],
    refund:
      "DP kembali penuh bila kelas dibatalkan lembaga atau jadwal yang dijanjikan tidak tersedia.",
  },

  // Program 12 minggu lengkap. Belum bisa menerima pendaftaran.
  // Biaya dipecah per tahap dan jumlahnya sama persis dengan harga program:
  // Tahap 1 yang dibayar sekarang BUKAN tambahan, tapi cicilan pertama.
  main: {
    name: "Program Kru Kapal Pesiar 12 Minggu",
    duration: "12 minggu kelas intensif di Pare, lalu OJT hotel 3–6 bulan",
    capacity: "Maksimal 12 peserta per angkatan",
    programPrice: 9990000,
    programPriceWithCamp: 10490000,
    status: "waitlist",
    stages: [
      { label: "Tahap 1 — Bahasa Inggris layanan tamu (4 minggu)", amount: 1490000 },
      { label: "Tahap 2 — Praktik departemen, F&B Service atau Housekeeping (6 minggu)", amount: 4500000 },
      { label: "Tahap 3 — Interview, dokumen, dan pendampingan OJT (2 minggu + OJT)", amount: 4000000 },
    ],
    refund:
      "DP kembali bila program dibatalkan atau OJT yang dijanjikan tidak tersedia.",
  },

  supporting: [
    {
      slug: "bahasa-inggris-hospitality",
      name: "Marlins & Interview Sprint",
      duration: "2–4 minggu",
      priceLabel: "Rp999.000–1.490.000",
      priceFrom: 999000,
    },
  ],

  // Rincian Tahap 1 (yang bisa didaftarkan sekarang).
  included: [
    "Kelas 4 minggu di Pare, maksimal 12 peserta",
    "Bahasa Inggris layanan tamu: menyapa tamu, menjelaskan menu, menangani keluhan, dan menjawab telepon",
    "Latihan menjawab pertanyaan interview dalam bahasa Inggris",
    "Simulasi Marlins Test",
    "Perbaikan CV dan panduan menyiapkan dokumen",
    "Camp di Pare selama 4 minggu (tambahan Rp500.000, opsional)",
    "Modul program",
    "Sertifikat fisik setelah menyelesaikan program dan penilaian sesuai ketentuan",
  ],

  notIncluded: [
    "Makan peserta individu selama di Pare; bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis",
    "Dokumen pelaut, medikal, dan visa",
    "Biaya hidup selama menunggu jadwal interview atau keberangkatan",
    "Ongkos kirim sertifikat fisik (hard certificate) bila kelas diikuti online dan peserta meminta versi fisiknya",
  ],

  // Pembanding pasar: diambil dari poster publik lembaga kursus kapal pesiar di
  // Pare (Instagram, Desember 2026). Nama lembaga tidak ditulis di halaman.
  compare: [
    {
      name: "Tahap 1 SAIL — Bahasa Inggris Kru Kapal Pesiar",
      time: "4 minggu",
      costLabel: "Rp1.490.000 (dengan camp Rp1.990.000)",
      note: "Bisa didaftarkan sekarang",
      ours: true,
    },
    {
      name: "Program Kru Kapal Pesiar 12 Minggu (SAIL)",
      time: "12 minggu kelas + OJT 3–6 bulan",
      costLabel: "Rp9.990.000 (dengan camp Rp10.490.000)",
      note: "Tahap 1 dibuka, Tahap 2–3 daftar tunggu",
      ours: true,
    },
    {
      name: "Kursus English for cruise, 2 bulan",
      time: "2 bulan",
      costLabel: "Rp7.000.000 + pendaftaran Rp150.000",
      note: "Syarat: pengalaman hotel minimal 6–12 bulan",
    },
    {
      name: "Diploma 1 tahun perhotelan & kapal pesiar",
      time: "3 bulan kelas + 6 bulan OJT + 2 bulan pendalaman",
      costLabel: "Rp13.500.000–14.500.000 + pendaftaran Rp500.000",
      note: "Usia 17–22 tahun",
    },
    {
      name: "Program Executive 10 bulan",
      time: "3 bulan kelas + 6 bulan OJT + 1 bulan pendalaman",
      costLabel: "Rp12.000.000–12.500.000 + pendaftaran Rp250.000",
      note: "Usia 23–33 tahun",
    },
  ],

  terms: [
    "Biaya Tahap 1 Rp1.490.000 (tanpa camp) sampai Rp1.990.000 (dengan camp).",
    "Pembayaran dua tahap: DP Rp500.000 setelah lolos konsultasi dan tes speaking, sisanya sebelum kelas dimulai.",
    "DP kembali penuh bila kelas dibatalkan lembaga atau jadwal yang dijanjikan tidak tersedia.",
    "Tidak ada biaya penempatan. Kami tidak menjanjikan diterima kerja, kapal tertentu, gaji tertentu, atau tanggal berangkat.",
    "Tahap 2–3 dan OJT pada Program 12 Minggu belum dibuka untuk pendaftaran. Daftar tunggu gratis sampai izin diperluas.",
    "Biaya Tahap 1 dihitung sebagai bagian dari biaya Program 12 Minggu, bukan tambahan. Bila kamu lanjut, sisa yang dibayar adalah Tahap 2 dan Tahap 3.",
  ],
};

// Kompatibilitas dengan pemanggil lama di build.js.
function programPrice(slug) {
  // Hanya Tahap 1 dan Marlins Sprint yang punya harga jual saat ini.
  // Program 12 Minggu (kapal-pesiar), F&B, dan Housekeeping belum dibuka -> tanpa harga.
  if (slug === pricing.tahap1.slug) {
    return [{ duration: "4 minggu", price: pricing.tahap1.priceFrom }];
  }
  const s = pricing.supporting.find((x) => x.slug === slug);
  return s ? [{ duration: s.duration, price: s.priceFrom }] : [];
}
function priceMin(slug) {
  const list = programPrice(slug);
  return list.length ? Math.min(...list.map((x) => x.price)) : 0;
}
function priceSummary() {
  return (
    "Program Kru Kapal Pesiar 12 minggu. Tahap 1 (bahasa Inggris, 4 minggu) bisa didaftarkan sekarang: " +
    rp(pricing.tahap1.priceFrom) +
    "–" +
    rp(pricing.tahap1.priceTo) +
    "."
  );
}

module.exports = { pricing, rp, programPrice, priceSummary, priceMin };
