/**
 * ============================================================
 *  KONFIGURASI SITUS - GANTI NILAI DI BAWAH SEBELUM DEPLOY
 * ============================================================
 *  Nilai yang ditandai [GANTI] adalah placeholder.
 *  Setelah diisi, jalankan: npm run build
 */

module.exports = {
  // Domain ujicoba aktif. Saat domain resmi siap, ganti nilai ini dan SITE_URL
  // di wrangler.toml ke domain resmi yang sama, lalu build/deploy ulang.
  // Bisa juga dioverride saat build: SITE_URL=https://domain-resmi.example npm run build
  siteUrl: "https://sail-academy-pare.pages.dev",

  name: "SAIL Academy Pare",
  shortName: "SAIL Academy",
  legalName: "SAIL Academy Pare",
  tagline: "Dari Pare, Berlayar ke Dunia",
  locale: "id_ID",
  language: "id",
  description:
    "Program persiapan hospitality dan kapal pesiar di Kampung Inggris, Pare, Kediri: F&B Service, Housekeeping, English for hospitality, latihan interview, dan paket kegiatan untuk sekolah.",

  contact: {
    // [GANTI] Nomor WhatsApp format internasional tanpa + atau spasi, contoh: 6281234567890
    whatsapp: "6282231050400",
    // [GANTI] Nomor yang ditampilkan
    whatsappDisplay: "+62 822-3105-0400",
    // [GANTI] Email resmi
    email: "", // kosongkan sampai alamat resmi terkonfirmasi aktif
    address: {
      // [GANTI] Alamat lengkap (nama jalan, RT/RW, patokan)
      street: "Kampung Inggris, Pare",
      city: "Kediri",
      region: "Jawa Timur",
      postalCode: "",
      country: "ID",
    },
    mapsQuery: "Kampung Inggris Pare Kediri",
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
    {
      icon: "target",
      title: "Kurikulum berbasis kebutuhan industri",
      text: "Materi disusun mengikuti kebutuhan nyata departemen hotel dan kapal pesiar: housekeeping, food & beverage, front office, dan bahasa Inggris.",
    },
    {
      icon: "users",
      title: "Kelas kecil, banyak praktik",
      text: "Belajar dalam kelompok kecil dengan porsi praktik langsung, bukan hanya teori di kelas.",
    },
    {
      icon: "message",
      title: "Latihan interview & perbaikan CV",
      text: "Simulasi interview bahasa Inggris, perapian CV format cruise dan hotel, serta panduan menyiapkan dokumen.",
    },
    {
      icon: "mapPin",
      title: "Belajar di Kampung Inggris Pare",
      text: "Lingkungan kursus di Pare, Kediri, dengan suasana berbahasa Inggris yang mendukung latihan setiap hari.",
    },
  ],

  // [OPSIONAL] Nomor izin / NIB lembaga (opsional, ditampilkan di halaman Tentang & footer)
  // Jika sudah ada, isi dan bagian ini akan tampil sebagai bukti legalitas.
  permit: {
    label: "Nomor izin lembaga",
    number: "",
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
