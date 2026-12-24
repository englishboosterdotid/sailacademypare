// Paket & harga — satu sumber untuk halaman /biaya/, halaman program, FAQ, dan schema.
// Pure data (no Node APIs) so it can be reused by build and Pages Functions.

function rp(n) {
  return "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const pricing = {
  updated: "24 Desember 2026",
  registration: 150000,
  programs: {
    "kapal-pesiar": [
      { duration: "1 bulan", price: 2000000 },
      { duration: "2 bulan", price: 3600000 },
      { duration: "3 bulan", price: 5000000 },
    ],
    perhotelan: [
      { duration: "1 bulan", price: 1750000 },
      { duration: "2 bulan", price: 3200000 },
      { duration: "3 bulan", price: 4500000 },
    ],
    housekeeping: [
      { duration: "1 bulan", price: 1500000 },
      { duration: "2 bulan", price: 2600000 },
    ],
    "food-beverage": [
      { duration: "1 bulan", price: 1500000 },
      { duration: "2 bulan", price: 2600000 },
    ],
    "front-office": [
      { duration: "1 bulan", price: 1500000 },
      { duration: "2 bulan", price: 2600000 },
    ],
    "bahasa-inggris-hospitality": [
      { duration: "1 bulan", price: 1250000 },
      { duration: "2 bulan", price: 2200000 },
    ],
  },
  bundles: [
    {
      name: "Kapal Pesiar + English",
      content: "Kelas Kapal Pesiar 2 bulan + English for Hospitality 1 bulan",
      price: 4500000,
      save: 300000,
    },
    {
      name: "Perhotelan + English",
      content: "Kelas Perhotelan 2 bulan + English for Hospitality 1 bulan",
      price: 4100000,
      save: 300000,
    },
    {
      name: "Spesialisasi + English",
      content: "Satu kelas spesialisasi 1 bulan + English for Hospitality 1 bulan",
      price: 2500000,
      save: 250000,
    },
  ],
  included: [
    "Modul cetak dan file latihan",
    "Sertifikat pelatihan dari lembaga",
    "Praktik langsung: bed making, table setting, tray handling, simulasi resepsionis",
    "Latihan CV format cruise/hotel dan 2–3 sesi simulasi interview bahasa Inggris",
    "Grup WhatsApp peserta untuk info lowongan dan tanya jawab setelah kelas",
    "Akses ruang praktik selama masa belajar",
  ],
  optional: [
    { item: "Seragam (polo + name tag)", price: "Rp175.000", note: "Tidak wajib" },
    { item: "Kos via mitra", price: "Rp500.000–700.000/bulan", note: "Lembaga tidak menyediakan kos sendiri" },
    { item: "Kelas privat tambahan", price: "Rp150.000/sesi (90 menit)", note: "Untuk peserta yang tertinggal" },
    { item: "Uji kompetensi BNSP via LSP", price: "Sesuai biaya LSP", note: "Lembaga hanya mengarahkan" },
  ],
  notIncluded: [
    "Jaminan kerja atau penyaluran langsung ke perusahaan",
    "Tiket, visa, MCU, seaman book, dan BST/STCW",
  ],
  promos: [
    "Lunas di awal: potongan Rp200.000.",
    "Harga perkenalan batch 1–2: potongan 25% dengan syarat bersedia memberi masukan atau testimoni jujur.",
    "Referral: Rp250.000 untuk peserta yang mengajak pendaftar baru sampai lunas.",
    "Alumni: potongan 15% untuk kelas berikutnya.",
  ],
  terms: [
    "Biaya pendaftaran Rp150.000 dibayar sekali di awal dan tidak dapat dikembalikan. Gratis untuk dua angkatan pertama.",
    "DP 30% saat mendaftar untuk mengunci kursi, pelunasan paling lambat hari pertama kelas.",
    "Batal sebelum kelas dimulai: biaya pelatihan dikembalikan penuh. Setelah kelas berjalan, biaya pelatihan tidak dapat dikembalikan.",
  ],
};

function programPrice(slug) {
  return pricing.programs[slug] || [];
}

function priceSummary(slug) {
  return programPrice(slug)
    .map((p) => `${p.duration} ${rp(p.price)}`)
    .join(" · ");
}

function priceMin(slug) {
  const list = programPrice(slug);
  return list.length ? Math.min(...list.map((p) => p.price)) : 0;
}

module.exports = { pricing, rp, programPrice, priceSummary, priceMin };
