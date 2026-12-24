// Harga program SAIL Academy Pare — satu sumber untuk /biaya/, halaman program, FAQ, schema.
// Program utama 12 minggu, maks. 12 peserta, biaya program Rp9.990.000.
function rp(n) {
  return "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const pricing = {
  updated: "24 Desember 2026",
  main: {
    name: "Program Utama Hospitality & Kapal Pesiar",
    duration: "12 minggu kelas intensif di Pare",
    capacity: "Maksimal 12 peserta per angkatan",
    programPrice: 9990000,
    stages: [
      { label: "Deposit setelah lolos konsultasi dan tes speaking", amount: 1000000 },
      { label: "Sebelum kelas dimulai", amount: 4500000 },
      { label: "Sebelum OJT", amount: 4490000 },
    ],
    refund:
      "Deposit kembali bila program dibatalkan atau OJT yang dijanjikan tidak tersedia.",
  },
  supporting: [
    {
      slug: "perhotelan",
      name: "Speaking for Hospitality Work",
      duration: "4 minggu",
      priceLabel: "Rp1.490.000–1.990.000",
      priceFrom: 1490000,
    },
    {
      slug: "bahasa-inggris-hospitality",
      name: "Marlins & Interview Sprint",
      duration: "2–4 minggu",
      priceLabel: "Rp999.000–1.490.000",
      priceFrom: 999000,
    },
  ],
  included: [
    "Kelas intensif 12 minggu di Pare, maksimal 12 peserta",
    "Praktik F&B Service atau Housekeeping sesuai jalur",
    "Latihan guest-service English, grooming, dan etiket layanan",
    "Simulasi Marlins Test dan mock interview",
    "Perbaikan CV dan panduan menyiapkan dokumen",
    "Camp selama program offline di Pare",
    "Modul program",
    "Pendampingan interview setelah kelas dan OJT",
    "Sertifikat fisik setelah menyelesaikan program offline dan penilaian sesuai ketentuan",
  ],
  notIncluded: [
    "Makan peserta individu selama di Pare; bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis",
    "Dokumen pelaut, medikal, dan visa",
    "Kebutuhan pribadi dan transport selama OJT",
    "Biaya hidup selama menunggu jadwal interview atau keberangkatan",
    "Ongkos kirim sertifikat fisik (hard certificate) bila kelas diikuti online dan peserta meminta versi fisiknya",
  ],
  terms: [
    "Biaya program Rp9.990.000 dibayar bertahap: deposit Rp1.000.000 setelah lolos konsultasi dan tes speaking, Rp4.500.000 sebelum kelas, Rp4.490.000 sebelum OJT.",
    "Deposit kembali bila program dibatalkan atau OJT yang dijanjikan tidak tersedia.",
    "Tidak ada biaya penempatan.",
    "Program offline di Pare sudah termasuk camp, modul, dan sertifikat fisik setelah peserta menyelesaikan program dan penilaian sesuai ketentuan.",
    "Bila kelas pelengkap dibuka online, biayanya termasuk modul dan e-sertifikat setelah peserta menyelesaikan program dan penilaian sesuai ketentuan. Sertifikat fisik (hard certificate) bisa diminta dengan ongkos kirim ditanggung peserta; camp tidak termasuk untuk peserta online.",
    "Makan rombongan mengikuti paketnya, sedangkan makan peserta individu hanya tersedia bila diminta dengan biaya dan ketentuan yang dikonfirmasi tertulis.",
    "OJT hotel 3–6 bulan mengikuti ketersediaan, hasil penilaian akhir kelas, dan kesepakatan tertulis dengan hotel.",
  ],
};

// Kompatibilitas dengan pemanggil lama di build.js.
function programPrice(slug) {
  if (slug === "kapal-pesiar" || slug === "food-beverage" || slug === "housekeeping") {
    return [{ duration: "12 minggu", price: pricing.main.programPrice }];
  }
  const s = pricing.supporting.find((x) => x.slug === slug);
  return s ? [{ duration: s.duration, price: s.priceFrom }] : [];
}
function priceMin(slug) {
  const list = programPrice(slug);
  return list.length ? Math.min(...list.map((x) => x.price)) : 0;
}
function priceSummary() {
  return "Program utama 12 minggu: biaya program " + rp(pricing.main.programPrice) + ", dibayar bertahap.";
}

module.exports = { pricing, rp, programPrice, priceSummary, priceMin };
