/**
 * ============================================================
 *  KONFIGURASI SITUS - GANTI NILAI DI BAWAH SEBELUM DEPLOY
 * ============================================================
 *  Nilai yang ditandai [GANTI] adalah placeholder.
 *  Setelah diisi, jalankan: npm run build
 */

module.exports = {
  // Domain aktif (Cloudflare Pages custom domain). Bisa dioverride saat build:
  //   SITE_URL=https://xxx.pages.dev npm run build
  siteUrl: "https://sail.englishbooster.id",

  name: "Sail Academy Pare",
  shortName: "Sail Academy",
  legalName: "LKP Sail Academy Pare",
  tagline: "Dari Pare, Berlayar ke Dunia",
  locale: "id_ID",
  language: "id",
  description:
    "LKP kapal pesiar dan perhotelan di Kampung Inggris Pare, Kediri. Pelatihan crew kapal pesiar, housekeeping, F&B, front office, dan English for hospitality dengan bimbingan sampai interview.",

  contact: {
    // [GANTI] Nomor WhatsApp format internasional tanpa + atau spasi, contoh: 6281234567890
    whatsapp: "6282231050400",
    // [GANTI] Nomor yang ditampilkan
    whatsappDisplay: "+62 822-3105-0400",
    // [GANTI] Email resmi
    email: "info@sailacademypare.com",
    address: {
      // [GANTI] Alamat lengkap (nama jalan, RT/RW, patokan)
      street: "Kampung Inggris, Desa Tulungrejo, Kec. Pare",
      city: "Kediri",
      region: "Jawa Timur",
      postalCode: "64291",
      country: "ID",
    },
    mapsQuery: "Kampung Inggris Pare Kediri",
    // [GANTI] Jam operasional (tampilan)
    hours: "Senin–Sabtu, 08.00–20.00 WIB",
    // [GANTI] Jam operasional (untuk structured data)
    openingHours: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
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
    label: "Terdaftar resmi sebagai Lembaga Kursus dan Pelatihan (LKP)",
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
