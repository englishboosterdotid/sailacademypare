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
  descriptor: "Pelatihan Hospitality & Kapal Pesiar",
  expansion: "School of Accommodation, Interview, and Language",
  tagline: "12 Minggu, Bukan 12 Bulan",
  locale: "id_ID",
  language: "id",
  // Kunci IndexNow (Bing, Yandex, Seznam, Naver). Build menulis file
  // /<kunci>.txt berisi kunci ini; dipakai saat mengirim URL ke IndexNow.
  indexNowKey: "b6dae09c3cbfd2b7c32d4659d01c181b",
  description:
    "SAIL Academy Pare, Pelatihan Hospitality & Kapal Pesiar di Kampung Inggris Pare. Program Kru Kapal Pesiar 12 minggu: 4 minggu bahasa Inggris, 6 minggu praktik departemen, 2 minggu interview dan dokumen. Tahap 1 berjalan 4 minggu di Pare dengan camp.",

  contact: {
    // [GANTI] Nomor WhatsApp format internasional tanpa + atau spasi, contoh: 6281234567890
    whatsapp: "6282231050400",
    // [GANTI] Nomor yang ditampilkan
    whatsappDisplay: "+62 822-3105-0400",
    // Email resmi SAIL (dibuat Sifa, 25 Des 2026)
    email: "sailacademypare@gmail.com",
    address: {
      // [GANTI] Alamat lengkap (nama jalan, RT/RW, patokan)
      street: "Jl. Asparaga No. 81 RT 005 RW 015 Tegalsari, Desa Tulungrejo, Kecamatan Pare",
      city: "Kediri",
      region: "Jawa Timur",
      postalCode: "",
      country: "ID",
    },
    mapsQuery: "Jl. Asparaga No. 81 Tulungrejo Pare Kediri",
    mapsUrl: "https://www.google.com/maps/place/SAIL+Academy+Pare/data=!4m2!3m1!1s0x0:0xb1e40bb7176a6ded?sa=X&ved=1t:2428&hl=id&ictx=111",
    // [GANTI] Jam operasional (tampilan)
    hours: "Setiap hari 08.00–20.00 WIB",
    // Jam operasional (untuk structured data)
    openingHours: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "20:00",
    },
  },

  // URL resmi SAIL Academy Pare (diberikan Sifa, 25 Des 2026). Urutan tampil di footer Kontak.
  social: {
    instagram: "https://www.instagram.com/sailacademypare/",
    tiktok: "https://www.tiktok.com/@sailacademypare",
    facebook: "https://www.facebook.com/sailacademypare/",
    youtube: "https://www.youtube.com/@sailacademypare",
    threads: "https://www.threads.com/@sailacademypare",
    pinterest: "https://id.pinterest.com/sailacademypare/",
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
    { icon: "users", title: "Maksimal 12 peserta", text: "Kelas kecil agar setiap peserta dapat giliran praktik dan umpan balik saat mock interview." },
    { icon: "target", title: "Tiga tahap kelas yang berurutan", text: "Bahasa Inggris dulu, lalu praktik F&B Service atau Housekeeping, lalu interview dan dokumen. Setelah lulus dibantu menyiapkan lamaran OJT dan lamaran kerja." },
    { icon: "message", title: "Latihan dan penilaian", text: "Praktik departemen, percakapan layanan tanpa membaca teks, simulasi Marlins, dan mock interview." },
    { icon: "wallet", title: "Biaya dirinci di awal", text: "Tahap 1 Rp1.990.000, camp 4 minggu sudah termasuk, dibayar dua tahap. Modul dan sertifikat fisik juga sudah termasuk. Total program 12 minggu Rp9.990.000, dibayar per tahap: Tahap 1 Rp1.990.000, Tahap 2 Rp4.500.000, Tahap 3 Rp3.500.000." },
  ],

  // [OPSIONAL] Nomor izin / NIB lembaga (opsional, ditampilkan di halaman Tentang & footer)
  // Jika sudah ada, isi dan bagian ini akan tampil sebagai bukti legalitas.
  permit: {
    label: "Izin operasional LKP English Booster — Kursus dan Pelatihan Bahasa Inggris",
    number: "421.9/7987/418.20/2024",
    issued: "30 Desember 2024",
    validUntil: "29 Desember 2027",
    // Ditulis apa adanya: izin yang ada hanya untuk Bahasa Inggris.
    scopeNote:
      "Cakupan izin saat ini adalah Kursus dan Pelatihan Bahasa Inggris. Program hospitality dan kapal pesiar belum tercakup dalam izin ini.",
  },

  // [GANTI] Testimoni alumni asli. Kosongkan array jika belum ada.
  // Tulis apa adanya: program yang diikuti harus sesuai kenyataan.
  // Field opsional: images (array, tampil berdampingan sebagai sebelum/sesudah).
  testimonials: [
    {
      name: "Rian",
      role: "Kru kapal pesiar",
      program: "Kelas Bahasa Inggris English Booster",
      caption:
        "Belajar bahasa Inggris di English Booster, sekarang sudah diterima kerja di kapal pesiar dan melanglang buana ke luar negeri. (Alumni English Booster, bukan program 12 minggu SAIL.)",
      images: ["/assets/testimoni-rian-sebelum.webp", "/assets/testimoni-rian-sesudah.webp"],
    },
  ],

  // [GANTI] Angka faktual lembaga (jumlah alumni, hiring partner, dll).
  // Hanya isi jika benar-benar bisa dipertanggungjawabkan. Yang kosong tidak ditampilkan.
  stats: [
    // { value: "500+", label: "Alumni tersalurkan" },
  ],
};
