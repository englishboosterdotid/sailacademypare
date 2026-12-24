/**
 * ============================================================
 *  KONFIGURASI SITUS - GANTI NILAI DI BAWAH SEBELUM DEPLOY
 * ============================================================
 *  Nilai yang ditandai [GANTI] adalah placeholder.
 *  Setelah diisi, jalankan: npm run build
 */

module.exports = {
  // Domain utama SAIL. Samakan dengan SITE_URL di wrangler.toml dan env production.
  // Bisa juga dioverride saat build: SITE_URL=https://domain.example npm run build
  siteUrl: "https://sail.englishbooster.id",

  name: "SAIL Academy Pare",
  shortName: "SAIL Academy",
  legalName: "LKP English Booster",
  organizerNote: "SAIL Academy Pare adalah unit program LKP English Booster.",
  parentName: "English Booster Pare",
  parentUrl: "https://kampunginggrisbooster.com",
  descriptor: "Sekolah Hospitality & Kapal Pesiar",
  expansion: "School of Accommodation, Interview, and Language",
  tagline: "Siap Interview Kapal Pesiar",
  locale: "id_ID",
  language: "id",
  description:
    "SAIL Academy Pare adalah Sekolah Hospitality & Kapal Pesiar di Kampung Inggris Pare, Kediri. Program 12 minggu jalur F&B Service dan Housekeeping, maksimal 12 peserta, praktik departemen, Marlins, dan mock interview. Siap Interview Kapal Pesiar.",

  contact: {
    // [GANTI] Nomor WhatsApp format internasional tanpa + atau spasi, contoh: 6281234567890
    whatsapp: "6282231050400",
    // [GANTI] Nomor yang ditampilkan
    whatsappDisplay: "+62 822-3105-0400",
    // [GANTI] Email resmi
    email: "", // kosongkan sampai alamat resmi terkonfirmasi aktif
    address: {
      // [GANTI] Alamat lengkap (nama jalan, RT/RW, patokan)
      street: "Jl. Asparaga No. 81 RT 005 RW 015 Tegalsari, Desa Tulungrejo, Kecamatan Pare",
      city: "Kediri",
      region: "Jawa Timur",
      postalCode: "",
      country: "ID",
    },
    mapsQuery: "Jl. Asparaga No. 81 Tulungrejo Pare Kediri",
    // [GANTI] Jam operasional (tampilan)
    hours: "", // kosongkan sampai jam layanan terkonfirmasi
    // [GANTI] Jam operasional (untuk structured data)
    openingHours: null,
  },

  // Isi URL lengkap akun sosial media. Yang kosong tidak ditampilkan.
  // Ikon tersedia untuk: instagram, tiktok, facebook, youtube, linkedin, pinterest.
  social: {
    instagram: "",
    tiktok: "",
    facebook: "",
    youtube: "",
    linkedin: "",
    pinterest: "",
  },

  // ============================================================
  //  IKLAN & PELACAKAN (opsional)
  //  Kosongkan ID yang belum punya akun iklan. Pixel hanya dimuat
  //  untuk platform yang ID-nya terisi, dan hanya setelah pengunjung
  //  menekan "Terima" pada banner cookie.
  // ============================================================
  ads: {
    // Google: GA4 (G-xxxx) dan Google Ads (AW-xxxx). Conversion label dari Google Ads
    // (bagian setelah '/' pada "AW-123456789/AbCdEfGh") untuk konversi form pendaftaran.
    ga4Id: "",
    googleAdsId: "",
    googleAdsConversionLabel: "",
    // Meta (Facebook/Instagram) Pixel ID
    metaPixelId: "",
    // TikTok Pixel ID
    tiktokPixelId: "",
    // Pinterest Tag ID
    pinterestTagId: "",
    // LinkedIn Insight Tag Partner ID + Conversion ID (opsional)
    linkedinPartnerId: "",
    linkedinConversionId: "",
    // Tampilkan banner persetujuan sebelum pixel dimuat (disarankan: true)
    consentRequired: true,
  },

  // [SESUAIKAN] Keunggulan lembaga yang ditampilkan di beranda.
  // Untuk lembaga baru: jangan menulis klaim alumni/penyaluran kerja jika belum ada.
  // Sesuaikan dengan kondisi nyata (fasilitas, metode, siapa pengajarnya).
  highlights: [
    { icon: "users", title: "Maksimal 12 peserta", text: "Satu angkatan kecil agar praktik departemen dan mock interview kebagian umpan balik per peserta." },
    { icon: "target", title: "Dua jalur yang jelas", text: "F&B Service atau Housekeeping. Tidak melebar ke semua departemen sekaligus." },
    { icon: "message", title: "Dinilai seperti seleksi", text: "Praktik departemen, percakapan layanan tanpa membaca teks, simulasi Marlins, dan mock interview." },
    { icon: "wallet", title: "Biaya dibuka di awal", text: "Biaya program Rp9.990.000 bertahap, camp termasuk. Makan individu by request; dokumen, medikal, dan visa di luar paket." },
  ],

  // [OPSIONAL] Nomor izin / NIB lembaga (opsional, ditampilkan di halaman Tentang & footer)
  // Jika sudah ada, isi dan bagian ini akan tampil sebagai bukti legalitas.
  permit: {
    label: "Izin operasional LKP English Booster (Bahasa Inggris; penambahan program hospitality dalam proses pengajuan)",
    number: "421.9/7987/418.20/2024",
  },

  // [GANTI] Testimoni alumni asli. Kosongkan array jika belum ada.
  // Contoh format:
  // { name: "Nama Alumni", program: "Kelas Kapal Pesiar", role: "Cabin Steward, Cruise Line", quote: "..." }
  testimonials: [],

  // [GANTI] Angka faktual lembaga (jumlah alumni, hiring partner, dll).
  // Hanya isi jika benar-benar bisa dipertanggungjawabkan. Yang kosong tidak ditampilkan.
  stats: [
    // { value: "500+", label: "Alumni tersalurkan" },
  ],
};
