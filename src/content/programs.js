// Program SAIL Academy Pare — satu sumber untuk kartu, halaman detail, schema, footer, dropdown.
//
// Urutan di sini = urutan kartu di beranda & halaman /program/:
//  1. kapal-pesiar            -> flagship 12 minggu (Tahap 1 dibuka, Tahap 2-3 daftar tunggu)
//  2. bahasa-inggris-kapal-pesiar -> Tahap 1, satu-satunya yang bisa didaftarkan sekarang
//  3. food-beverage           -> jalur Tahap 2
//  4. housekeeping            -> jalur Tahap 2
//  5. bahasa-inggris-hospitality -> Marlins & Interview Sprint (pelengkap)
const programs = [
  {
    slug: "kapal-pesiar",
    icon: "ship",
    badge: "Program utama",
    title: "Program Kru Kapal Pesiar 12 Minggu",
    navTitle: "Program 12 Minggu",
    h1: "Program Kru Kapal Pesiar 12 Minggu di Pare",
    eyebrow: "Program utama · 4 + 6 + 2 minggu kelas",
    lead: "Dari bahasa Inggris ke praktik departemen, lalu interview dan dokumen. Program ini dibangun untuk pemula yang belum punya pengalaman hospitality. Kamu masuk lewat Tahap 1 (4 minggu), lalu lanjut ke tahap berikutnya.",
    cardDesc: "Program utama 12 minggu: 4 minggu bahasa Inggris, 6 minggu praktik departemen, 2 minggu interview dan dokumen. Maks. 12 peserta.",
    cardIncludes: "4 + 6 + 2 minggu kelas",
    metaTitle: "Program Kru Kapal Pesiar 12 Minggu | SAIL Academy Pare",
    metaDescription: "Program kru kapal pesiar 12 minggu di Pare: 4 minggu bahasa Inggris, 6 minggu F&B atau Housekeeping, 2 minggu interview dan dokumen.",
    metaDuration: "12 minggu",
    metaMode: "Kampung Inggris, Pare",
    level: "Pemula",
    workload: "PT240H",
    image: "/assets/hero-kapal-pesiar.webp",
    thumb: "/assets/hero-kapal-pesiar-thumb.webp",
    imageAlt: "Peserta pelatihan hospitality Indonesia mengenakan seragam navy dan merah di dek kapal pesiar",
    status: "waitlist",
    roadmap: true,
    compare: true,
    facts: [
      { icon: "clock", label: "Durasi", value: "12 minggu kelas intensif" },
      { icon: "users", label: "Kuota", value: "Maksimal 12 peserta per angkatan" },
      { icon: "mapPin", label: "Lokasi", value: "Kampung Inggris, Pare, Kediri" },
      { icon: "wallet", label: "Biaya", value: "Tahap 1 Rp1.990.000, camp sudah termasuk" },
    ],
    intro: [
      "Banyak orang ingin bekerja di kapal pesiar atau hotel, tetapi berhenti di tengah jalan: bahasa Inggrisnya belum cukup, praktik departemennya belum pernah, dan dokumennya belum tahu urutannya. Program 12 minggu ini menyusun ketiganya dalam satu jalur yang berurutan, bukan tiga kursus terpisah.",
      "Urutannya: 4 minggu bahasa Inggris layanan tamu (Tahap 1), 6 minggu praktik F&B Service atau Housekeeping (Tahap 2), lalu 2 minggu interview dan dokumen (Tahap 3). Setelah lulus, kamu dibantu menyiapkan lamaran OJT hotel dan lamaran kerja; penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, jadi tidak dijanjikan sebagai bagian pasti program. Kamu masuk lewat Tahap 1; tiap tahap dibuka untuk angkatan sendiri.",
    ],
    audience: [
      "Lulusan SMA/SMK yang belum punya pengalaman departemen dan ingin mulai dari bahasa Inggris dulu.",
      "Pekerja hotel, restoran, atau kafe yang ingin memperbaiki bahasa Inggris layanan tamu sebelum masuk tahap praktik.",
      "Kamu yang pernah gagal interview atau Marlins dan ingin memperbaiki bagian yang masih kurang.",
      "Kamu yang siap tinggal di Pare untuk kelas intensif dan menyiapkan lamaran OJT serta lamaran kerja setelah lulus penilaian akhir.",
    ],
    modules: [
      {
        icon: "globe",
        title: "Tahap 1 · Minggu 1–4: Bahasa Inggris layanan tamu",
        desc: "Menyapa tamu, menjelaskan menu dan fasilitas, menangani keluhan, menjawab telepon, dan latihan interview dalam bahasa Inggris. Ditutup dengan simulasi Marlins.",
      },
      {
        icon: "utensils",
        title: "Tahap 2 · Minggu 5–10: Jalur F&B Service",
        desc: "Table setup, table manner, mengambil pesanan, menjelaskan menu dan alergi, tray service, clearing dan resetting, buffet, room service, dan menangani keluhan tamu.",
      },
      {
        icon: "bed",
        title: "Tahap 2 · Minggu 5–10: Jalur Housekeeping",
        desc: "Urutan membersihkan kamar dan kamar mandi, making bed, linen dan amenities, trolley, lost and found, privasi tamu, keselamatan bahan kimia, dan inspeksi kamar.",
      },
      {
        icon: "message",
        title: "Tahap 3 · Minggu 11–12: Interview dan dokumen",
        desc: "CV bahasa Inggris, jawaban interview posisi dan perilaku, mock interview terekam, dan panduan urutan dokumen: paspor, buku pelaut, BST, SAT, CCM, medical, visa.",
      },
      {
        icon: "briefcase",
        title: "Setelah lulus: persiapan OJT dan lamaran kerja",
        desc: "Dibantu menyiapkan lamaran OJT hotel dan lamaran lewat agen resmi. Penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, jadi tidak dijanjikan sebagai bagian pasti program.",
      },
      {
        icon: "target",
        title: "Penilaian akhir",
        desc: "Kehadiran minimal 85%, praktik departemen, percakapan layanan tanpa membaca teks, simulasi Marlins, mock interview, grooming, dan sikap kerja.",
      },
    ],
    careers: [
      { title: "Assistant Waiter / F&B Service", desc: "Posisi awal di departemen restoran hotel dan kapal pesiar." },
      { title: "Housekeeping Attendant", desc: "Membersihkan dan merapikan kamar tamu serta area publik." },
      { title: "Cabin Steward Assistant", desc: "Membantu perawatan kabin tamu di kapal pesiar." },
      { title: "Hotel F&B / Housekeeping Staff", desc: "Posisi awal untuk yang baru mulai bekerja di hotel." },
    ],
    faq: [
      {
        "q": "Apakah lulusan dijamin diterima bekerja di kapal pesiar?",
        "a": "Tidak ada lembaga yang bisa memastikan seseorang diterima kerja sebelum proses seleksi perusahaan. Karena itu, pastikan syarat, tahapan, dan seluruh biaya dijelaskan tertulis sejak awal. Program ini menyiapkan keterampilan, bahasa Inggris, CV, dan latihan interview agar kamu siap dinilai. Tidak ada biaya penempatan."
      },
      {
        q: "Apakah saya bisa langsung mendaftar program 12 minggu?",
        a: "Pendaftarannya dibuka per tahap, mulai dari Tahap 1 (4 minggu bahasa Inggris layanan tamu, Rp1.990.000, camp sudah termasuk). Setelah lulus Tahap 1, kamu lanjut ke Tahap 2 praktik departemen dan Tahap 3 interview. Jadwal angkatan berikutnya diinformasikan lewat WhatsApp.",
      },
      {
        q: "Setelah lulus Tahap 1, bagaimana kelanjutannya?",
        a: "Sertifikat Tahap 1 kamu terima setelah menyelesaikan program dan penilaian. Setelah itu admin menghubungimu soal jadwal Tahap 2. Biaya Tahap 2 dan Tahap 3 hanya ditagih saat tahapnya dimulai dan kamu memutuskan lanjut.",
      },
      {
        q: "Kenapa 12 minggu, bukan 6 bulan atau 1 tahun?",
        a: "Karena 12 minggu kelas intensif cukup untuk membangun bahasa Inggris layanan tamu, praktik satu departemen, dan persiapan interview secara berurutan, tanpa menunggu setahun untuk mulai melamar. Biayanya dipecah per tahap supaya risikonya kecil.",
      },
      {
        q: "Berapa biaya program 12 minggu?",
        a: "Rp9.990.000, camp sudah termasuk, dibayar per tahap: Tahap 1 Rp1.990.000 (DP Rp500.000, sisa Rp1.490.000 sebelum kelas), Tahap 2 Rp4.500.000, Tahap 3 Rp3.500.000. Biaya Tahap 1 yang kamu bayar sekarang sudah termasuk di angka itu, bukan tambahan. Rinciannya ada di halaman Biaya.",
      },
      {
        q: "Apakah OJT hotel dijanjikan?",
        a: "Tidak dijanjikan sebagai bagian pasti program. Setelah lulus 12 minggu, kamu dibantu menyiapkan lamaran OJT hotel dan lamaran kerja. Penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, dan keterangannya disampaikan tertulis sebelum kamu memutuskan lanjut ke tahap berikutnya.",
      },
      {
        q: "Apakah harus sudah mahir bahasa Inggris?",
        a: "Tidak harus mahir. Kamu perlu dasar yang cukup untuk mengikuti latihan layanan tamu. Itu sebabnya ada tes speaking singkat sebelum pendaftaran, agar admin bisa menyarankan jalur yang sesuai.",
      },
    ],
    related: ["cara-jadi-crew-kapal-pesiar", "syarat-kerja-di-kapal-pesiar", "tips-lolos-interview-kapal-pesiar"],
    teaches: [
      "Guest-service English",
      "F&B Service",
      "Housekeeping",
      "Marlins Test preparation",
      "Cruise interview preparation",
    ],
    waMsg: "Halo SAIL Academy Pare, saya ingin tanya Program Kru Kapal Pesiar 12 Minggu.",
  },
  {
    slug: "bahasa-inggris-kapal-pesiar",
    icon: "globe",
    badge: "Tahap 1",
    title: "Tahap 1 — Bahasa Inggris Kru Kapal Pesiar",
    navTitle: "Tahap 1: Bahasa Inggris",
    h1: "Tahap 1: Bahasa Inggris Kru Kapal Pesiar, 4 Minggu",
    eyebrow: "Tahap 1 dari 3 · 4 minggu di Pare",
    lead: "Pintu masuk Program 12 Minggu. Dalam 4 minggu kamu melatih bahasa Inggris yang benar-benar dipakai di kapal: menyapa tamu, menjelaskan menu, menangani keluhan, dan menjawab interview. Maksimal 12 peserta. Kamu bisa mulai dari sini.",
    cardDesc: "Tahap 1 dari program 12 minggu: 4 minggu bahasa Inggris layanan tamu, latihan interview, dan simulasi Marlins. Offline di Pare dengan camp.",
    cardIncludes: "4 minggu di Pare, camp & sertifikat fisik termasuk",
    metaTitle: "Tahap 1: Bahasa Inggris Kru Kapal Pesiar 4 Minggu | SAIL",
    metaDescription: "Tahap 1 Program Kru Kapal Pesiar 12 Minggu: kelas bahasa Inggris layanan tamu 4 minggu di Pare, maks. 12 peserta. Biaya Rp1.990.000, camp sudah termasuk.",
    metaDuration: "4 minggu",
    metaMode: "Kampung Inggris, Pare",
    level: "Pemula–menengah",
    workload: "PT96H",
    image: "/assets/layanan-tamu.webp",
    thumb: "/assets/layanan-tamu-thumb.webp",
    imageAlt: "Staf hospitality Indonesia melayani tamu hotel dalam bahasa Inggris",
    status: "open",
    stage: 1,
    facts: [
      { icon: "clock", label: "Durasi", value: "4 minggu, 96 jam belajar" },
      { icon: "calendar", label: "Jadwal", value: "Senin–Kamis 4 pertemuan, Jumat ujian mingguan" },
      { icon: "users", label: "Kuota", value: "Maksimal 12 peserta" },
      { icon: "mapPin", label: "Lokasi", value: "Kampung Inggris, Pare, Kediri" },
      { icon: "wallet", label: "Biaya", value: "Rp1.990.000, camp sudah termasuk" },
    ],
    schedule: {
      eyebrow: "Jadwal harian",
      title: "Pagi di camp, kelas utama, malam di camp",
      lead: "Pola ini yang berjalan di Kampung Inggris: kelas camp di pagi hari, kelas utama setelahnya, lalu ditutup kelas camp lagi malam hari. Jumat dipakai untuk ujian mingguan.",
      rows: [
        { time: "07.30–08.30", label: "Kelas camp pagi", desc: "Vocabulary, pronunciation drill, dan pemanasan speaking" },
        { time: "08.45–10.15", label: "Kelas utama 1", desc: "Materi baru: kalimat layanan tamu sesuai tema minggu itu" },
        { time: "10.30–12.00", label: "Kelas utama 2", desc: "Latihan berpasangan, role-play, dan koreksi pengucapan" },
        { time: "19.30–21.00", label: "Kelas camp malam", desc: "Speaking practice, simulasi situasi tamu, dan review hari itu" },
        { time: "Jumat 08.00–10.00", label: "Ujian mingguan", desc: "Tes lisan dan tulis materi sepekan, lalu pembahasan" },
      ],
      note: "Senin–Kamis 4 pertemuan, Jumat exam. Total 24 jam per minggu dan 96 jam untuk 4 minggu: 48 jam kelas utama, 40 jam kelas camp, 8 jam exam. Exam minggu ke-4 sekaligus penilaian akhir dan simulasi Marlins.",
    },
    intro: [
      "Tahap 1 adalah kelas bahasa Inggris untuk orang yang targetnya bekerja di kapal pesiar atau hotel. Materinya bukan grammar umum, tetapi kalimat yang dipakai saat melayani tamu: menyapa, menjelaskan menu, memberi arah, menangani keluhan, dan menjawab pertanyaan interview.",
      "Setelah lulus Tahap 1, kamu melanjutkan ke Tahap 2 (praktik F&B Service atau Housekeeping, 6 minggu) dan Tahap 3 (interview dan dokumen, 2 minggu). Setelah lulus 12 minggu, kamu dibantu menyiapkan lamaran OJT hotel dan lamaran kerja. Tiap tahap dibuka untuk angkatan sendiri, dan peserta Tahap 1 dihubungi lebih dulu saat Tahap 2 dibuka.",
    ],
    audience: [
      "Lulusan SMA/SMK yang belum punya pengalaman kerja dan ingin mulai dari bahasa Inggris dulu.",
      "Pekerja hotel, restoran, kafe, atau front office yang ingin memperbaiki bahasa Inggris layanan tamu.",
      "Kamu yang sudah pernah melamar dan ingin memperbaiki bagian interview dan Marlins.",
      "Kamu yang belum yakin mau ambil jalur F&B atau Housekeeping — Tahap 1 tidak menuntutmu memilih dulu.",
    ],
    modules: [
      {
        icon: "bell",
        title: "Minggu 1: Menyapa dan menyambut tamu",
        desc: "Sapaan, perkenalan diri, memberi informasi fasilitas, dan kalimat pembuka layanan. Latihan speaking berpasangan setiap hari.",
      },
      {
        icon: "utensils",
        title: "Minggu 2: Menu, fasilitas, dan permintaan tamu",
        desc: "Menjelaskan menu, bahan, dan pilihan untuk tamu dengan alergi; memberi arah; menerima permintaan khusus; menjawab telepon kerja.",
      },
      {
        icon: "message",
        title: "Minggu 3: Keluhan dan situasi sulit",
        desc: "Menangani keluhan dengan sopan, meminta maaf tanpa berdebat, menawarkan solusi, dan melaporkan ke atasan. Role-play situasi nyata.",
      },
      {
        icon: "target",
        title: "Minggu 4: Interview dan Marlins",
        desc: "Tell me about yourself, jawaban interview posisi dan perilaku, simulasi Marlins, lalu penilaian akhir: percakapan layanan tanpa membaca teks.",
      },
    ],
    careers: [
      { title: "Assistant Waiter / F&B Service", desc: "Posisi awal di departemen restoran hotel dan kapal pesiar." },
      { title: "Housekeeping Attendant", desc: "Membersihkan dan merapikan kamar tamu serta area publik." },
      { title: "Front Office / Guest Service", desc: "Menyambut tamu dan menjawab pertanyaan tamu hotel." },
      { title: "Cabin Steward Assistant", desc: "Membantu perawatan kabin tamu di kapal pesiar." },
    ],
    faq: [
      {
        q: "Sehari berapa kali pertemuan?",
        a: "Senin–Kamis empat pertemuan: kelas camp pagi 60 menit, dua kelas utama masing-masing 90 menit, lalu kelas camp malam 90 menit. Jumat ujian mingguan 2 jam. Totalnya 24 jam per minggu dan 96 jam untuk 4 minggu.",
      },
      {
        q: "Apakah Tahap 1 sama dengan Program 12 Minggu?",
        a: "Bukan. Tahap 1 adalah bagian pertama (4 minggu) dari Program Kru Kapal Pesiar 12 Minggu, lalu lanjut Tahap 2 praktik departemen dan Tahap 3 interview. Kamu mulai dari Tahap 1.",
      },
      {
        q: "Berapa biaya Tahap 1?",
        a: "Rp1.990.000, camp 4 minggu di Pare sudah termasuk. Dibayar dua tahap: DP Rp500.000 setelah lolos konsultasi dan tes speaking, lalu pelunasan Rp1.490.000 sebelum kelas dimulai. Modul dan sertifikat fisik juga sudah termasuk; makan peserta, dokumen pelaut, medikal, dan visa belum termasuk.",
      },
      {
        q: "Apa saja yang didapat dari camp?",
        a: "Kamar diisi 2–4 orang sesuai luas ruangan. Sudah ada kasur, almari, bantal, kipas, listrik, dan wifi, dengan tutor pendamping. Kamu juga ikut kelas camp pagi dan malam, jadi tidak perlu mencari kos sendiri.",
      },
      {
        q: "Setelah lulus Tahap 1, saya bisa langsung kerja?",
        a: "Bisa melamar, karena keterampilan bahasa Inggris dan latihan interviewmu sudah terbentuk. Untuk posisi kapal pesiar biasanya diminta pengalaman departemen; itu yang dilatih di Tahap 2, lalu diperkuat lewat OJT bila penempatannya tersedia. Tidak ada biaya penempatan di program ini.",
      },
      {
        q: "Apakah harus sudah bisa bahasa Inggris?",
        a: "Tidak harus mahir. Kamu perlu dasar yang cukup untuk mengikuti latihan percakapan. Ada tes speaking singkat sebelum pendaftaran agar admin bisa menyarankan jalur yang sesuai.",
      },
      {
        q: "Bagaimana ketentuan DP dan refund?",
        a: "DP Rp500.000 kembali penuh kalau kelas dibatalkan lembaga atau jadwal yang dijanjikan tidak tersedia. Kalau kamu sendiri yang membatalkan, berlaku potongan bertahap: makin dekat ke tanggal kelas, makin besar potongannya. Tabel lengkapnya ada di halaman Syarat & Ketentuan.",
      },
    ],
    related: ["cara-jadi-crew-kapal-pesiar", "syarat-kerja-di-kapal-pesiar", "biaya-hidup-di-kampung-inggris-pare"],
    teaches: ["Guest-service English", "Interview English", "Marlins simulation", "Telephone & complaint handling"],
    waMsg: "Halo SAIL Academy Pare, saya ingin tanya Tahap 1 — Bahasa Inggris Kru Kapal Pesiar (4 minggu).",
    after: {
      eyebrow: "Setelah lulus Tahap 1",
      title: "Langkah berikutnya sudah jelas, tidak menggantung",
      lead: "Lulusan Tahap 1 tidak dilepas tanpa arah. Ini urutan yang kami siapkan, termasuk dokumen yang bisa kamu urus sendiri di sela-sela kelas.",
      items: [
        { title: "Sertifikat Tahap 1", desc: "Diberikan setelah menyelesaikan 4 minggu dan penilaian sesuai ketentuan. Kehadiran minimal 85%." },
        { title: "Jadwal Tahap 2", desc: "Admin menghubungimu lebih dulu saat angkatan Tahap 2 (F&B Service atau Housekeeping) dibuka." },
        { title: "Dokumen yang bisa diurus sekarang", desc: "Paspor, lalu STCW Basic Safety Training (BST), buku pelaut, SAT, CCM, dan medical check-up (PEME) di klinik yang disetujui." },
        { title: "Cek agen sebelum membayar", desc: "Pastikan agen penempatan punya izin SIUKAK. Agen yang sah tidak memungut biaya penempatan dari pencari kerja." },
      ],
    },
  },
  {
    slug: "food-beverage",
    icon: "utensils",
    badge: "Tahap 2",
    title: "Jalur F&B Service",
    navTitle: "F&B Service",
    h1: "Jalur F&B Service — Tahap 2 Program 12 Minggu",
    eyebrow: "Jalur Tahap 2 · Minggu 5–10",
    lead: "Ingin melamar posisi restoran, tetapi belum terbiasa table setup, tray service, dan melayani tamu dalam bahasa Inggris? Jalur ini melatihnya dalam 6 minggu, setelah kamu menyelesaikan Tahap 1.",
    cardDesc: "Jalur restoran di Tahap 2: table setup, table manner, tray service, menu knowledge, dan English for guest service.",
    cardIncludes: "Praktik departemen, 6 minggu",
    metaTitle: "Jalur F&B Service | Tahap 2 Program 12 Minggu SAIL",
    metaDescription: "Jalur F&B Service di Tahap 2 Program Kru Kapal Pesiar 12 Minggu: table setup, table manner, tray service, menu knowledge, dan guest-service English.",
    metaDuration: "6 minggu",
    metaMode: "Kampung Inggris, Pare",
    level: "Pemula",
    workload: "PT120H",
    image: "/assets/fb-service.webp",
    thumb: "/assets/fb-service-thumb.webp",
    imageAlt: "Peserta pelatihan Indonesia mempraktikkan table setup dan tray service di restoran hotel",
    status: "soon",
    stage: 2,
    facts: [
      { icon: "clock", label: "Durasi", value: "6 minggu (Minggu 5–10)" },
      { icon: "users", label: "Kuota", value: "Maksimal 12 peserta" },
      { icon: "wallet", label: "Biaya", value: "Masuk biaya program 12 minggu" },
    ],
    intro: [
      "F&B Service dinilai dari hal yang terlihat sederhana: cara menyiapkan meja, membawa tray, menjelaskan menu, dan menjawab permintaan tamu tanpa panik. Di kelas, peserta berlatih berulang lewat praktik langsung.",
      "Jalur ini adalah Tahap 2 dari Program 12 Minggu (Minggu 5–10) dan diambil setelah Tahap 1. Peserta Tahap 1 dihubungi lebih dulu saat angkatan Tahap 2 dibuka.",
    ],
    audience: [
      "Lulusan SMA/SMK, terutama Kuliner dan Perhotelan, yang sudah menyelesaikan Tahap 1.",
      "Pekerja restoran atau kafe yang ingin belajar standar layanan hotel.",
      "Kamu yang ingin melamar posisi assistant waiter atau F&B service.",
    ],
    modules: [
      { icon: "utensils", title: "Table setup & table manner", desc: "Menyiapkan meja, urutan alat makan, dan etiket makan formal." },
      { icon: "bell", title: "Sequence of service", desc: "Menyambut tamu, mengambil pesanan, menyajikan, clearing, dan resetting." },
      { icon: "book", title: "Menu & alergi", desc: "Menjelaskan menu, bahan, dan pilihan untuk tamu dengan alergi." },
      { icon: "globe", title: "English for guest service", desc: "Percakapan tamu, keluhan, dan permintaan khusus dalam bahasa Inggris." },
      { icon: "message", title: "Mock interview", desc: "Latihan menjawab pertanyaan interview posisi F&B." },
    ],
    careers: [
      { title: "Assistant Waiter", desc: "Mendukung waiter dan menyiapkan area meja." },
      { title: "F&B Service Staff", desc: "Layanan restoran hotel dan banquet." },
      { title: "Room Service Attendant", desc: "Mengantar pesanan dan melayani tamu di kamar." },
    ],
    faq: [
      {
        "q": "Apakah lulusan dijamin diterima bekerja di kapal pesiar?",
        "a": "Tidak ada lembaga yang bisa memastikan seseorang diterima kerja sebelum proses seleksi perusahaan. Karena itu, pastikan syarat, tahapan, dan seluruh biaya dijelaskan tertulis sejak awal. Program ini menyiapkan keterampilan, bahasa Inggris, CV, dan latihan interview agar kamu siap dinilai. Tidak ada biaya penempatan."
      },
      {
        q: "Bagaimana cara masuk jalur F&B Service?",
        a: "Mulai dari Tahap 1 (4 minggu). Setelah lulus, admin menghubungimu untuk jadwal Tahap 2 dan kamu bisa memilih F&B Service atau Housekeeping.",
      },
      {
        q: "Apakah harus lulus Tahap 1 dulu?",
        a: "Ya. Tahap 2 dirancang untuk peserta yang sudah bisa percakapan layanan dasar, dan itu dilatih di Tahap 1. Kelas Tahap 2 langsung masuk praktik departemen tanpa mengulang dasar.",
      },
    ],
    "related": [
      "fb-service-kapal-pesiar",
      "posisi-di-kapal-pesiar",
      "tips-lolos-interview-kapal-pesiar"
    ],
    "teaches": [
      "Table setup",
      "Table manner",
      "Tray service",
      "Menu knowledge",
      "Guest-service English"
    ],
    waMsg: "Halo SAIL Academy Pare, saya ingin tanya jalur F&B Service (Tahap 2)."
  },
  {
    slug: "housekeeping",
    icon: "bed",
    badge: "Tahap 2",
    title: "Jalur Housekeeping",
    navTitle: "Housekeeping",
    h1: "Jalur Housekeeping — Tahap 2 Program 12 Minggu",
    eyebrow: "Jalur Tahap 2 · Minggu 5–10",
    lead: "Ingin melamar housekeeping, tetapi belum tahu urutan membersihkan kamar standar hotel? Jalur ini melatih making bed, amenities, privasi tamu, dan bahasa Inggris layanan dalam 6 minggu, setelah Tahap 1.",
    cardDesc: "Jalur tata graha di Tahap 2: standar kamar, making bed, trolley, dan English for housekeeping.",
    cardIncludes: "Praktik departemen, 6 minggu",
    metaTitle: "Jalur Housekeeping | Tahap 2 Program 12 Minggu SAIL",
    metaDescription: "Jalur Housekeeping di Tahap 2 Program Kru Kapal Pesiar 12 Minggu: standar kamar hotel, making bed, amenities, privasi tamu, dan housekeeping English.",
    metaDuration: "6 minggu",
    metaMode: "Kampung Inggris, Pare",
    level: "Pemula",
    workload: "PT120H",
    image: "/assets/housekeeping.webp",
    thumb: "/assets/housekeeping-thumb.webp",
    imageAlt: "Peserta pelatihan Indonesia merapikan tempat tidur dan memeriksa kamar hotel",
    status: "soon",
    stage: 2,
    facts: [
      { icon: "clock", label: "Durasi", value: "6 minggu (Minggu 5–10)" },
      { icon: "users", label: "Kuota", value: "Maksimal 12 peserta" },
      { icon: "wallet", label: "Biaya", value: "Masuk biaya program 12 minggu" },
    ],
    intro: [
      "Housekeeping adalah salah satu jalur masuk ke hotel dan kapal pesiar. Standar kerjanya ketat: urutan membersihkan kamar, detail hasil kerja, kecepatan, dan privasi tamu.",
      "Jalur ini adalah Tahap 2 dari Program 12 Minggu (Minggu 5–10) dan diambil setelah Tahap 1. Peserta Tahap 1 dihubungi lebih dulu saat angkatan Tahap 2 dibuka.",
    ],
    audience: [
      "Lulusan SMA/SMK yang ingin mulai dari departemen tata graha setelah menyelesaikan Tahap 1.",
      "Pekerja cleaning service atau hotel yang ingin memperbaiki standar kerjanya.",
      "Kamu yang ingin melamar housekeeping attendant atau cabin steward assistant.",
    ],
    modules: [
      { icon: "bed", title: "Standar kamar", desc: "Urutan membersihkan kamar dan kamar mandi, making bed, linen, dan amenities." },
      { icon: "shield", title: "Keselamatan & bahan kimia", desc: "Penggunaan chemical, alat pelindung, dan pelaporan kerusakan." },
      { icon: "users", title: "Privasi tamu", desc: "Prosedur mengetuk pintu, lost and found, dan etika masuk kamar." },
      { icon: "globe", title: "English for housekeeping", desc: "Menjawab permintaan tamu dan melaporkan status kamar." },
      { icon: "message", title: "Mock interview", desc: "Latihan menjawab pertanyaan interview posisi housekeeping." },
    ],
    careers: [
      { title: "Housekeeping Attendant", desc: "Membersihkan dan merapikan kamar tamu serta area publik hotel." },
      { title: "Cabin Steward Assistant", desc: "Membantu perawatan kabin tamu kapal pesiar." },
      { title: "Laundry Attendant", desc: "Mengelola linen dan seragam sesuai prosedur." },
    ],
    faq: [
      {
        "q": "Apakah lulusan dijamin diterima bekerja di kapal pesiar?",
        "a": "Tidak ada lembaga yang bisa memastikan seseorang diterima kerja sebelum proses seleksi perusahaan. Karena itu, pastikan syarat, tahapan, dan seluruh biaya dijelaskan tertulis sejak awal. Program ini menyiapkan keterampilan, bahasa Inggris, CV, dan latihan interview agar kamu siap dinilai. Tidak ada biaya penempatan."
      },
      {
        q: "Bagaimana cara masuk jalur Housekeeping?",
        a: "Mulai dari Tahap 1 (4 minggu). Setelah lulus, admin menghubungimu untuk jadwal Tahap 2 dan kamu bisa memilih F&B Service atau Housekeeping.",
      },
      {
        q: "Apakah harus lulus Tahap 1 dulu?",
        a: "Ya. Tahap 2 dirancang untuk peserta yang sudah bisa percakapan layanan dasar, dan itu dilatih di Tahap 1. Kelas Tahap 2 langsung masuk praktik departemen tanpa mengulang dasar.",
      },
    ],
    "related": [
      "housekeeping-kapal-pesiar",
      "posisi-di-kapal-pesiar",
      "tips-lolos-interview-kapal-pesiar"
    ],
    "teaches": [
      "Room cleaning sequence",
      "Making bed",
      "Amenities",
      "Guest privacy",
      "Housekeeping English"
    ],
    waMsg: "Halo SAIL Academy Pare, saya ingin tanya jalur Housekeeping (Tahap 2)."
  },
  {
    slug: "bahasa-inggris-hospitality",
    icon: "file",
    badge: "Kelas singkat",
    title: "Marlins & Interview Sprint",
    navTitle: "Marlins & Interview",
    h1: "Marlins & Interview Sprint, 2–4 Minggu",
    eyebrow: "Kelas singkat · 2–4 minggu",
    lead: "Sudah punya pengalaman hotel, tetapi pernah gagal Marlins atau interview? Kelas singkat ini fokus memperbaiki bagian yang masih kurang, tanpa mengulang materi dasar.",
    cardDesc: "Kelas singkat 2–4 minggu: simulasi Marlins, jawaban interview, CV, dan mock interview terekam.",
    cardIncludes: "Offline di Pare: modul & sertifikat fisik termasuk",
    metaTitle: "Marlins & Interview Sprint | SAIL Academy Pare",
    metaDescription: "Kelas Marlins dan interview 2–4 minggu di Pare untuk yang berpengalaman hotel atau pernah gagal seleksi. Biaya Rp999.000–1.490.000.",
    metaDuration: "2–4 minggu",
    metaMode: "Pare / hybrid sesuai jadwal",
    level: "Berpengalaman",
    workload: "PT30H",
    image: "/assets/simulasi-interview.webp",
    thumb: "/assets/simulasi-interview-thumb.webp",
    imageAlt: "Peserta Indonesia mengikuti simulasi interview hospitality dalam bahasa Inggris",
    status: "open",
    facts: [
      { icon: "clock", label: "Durasi", value: "2–4 minggu" },
      { icon: "wallet", label: "Biaya", value: "Rp999.000–1.490.000" },
      { icon: "target", label: "Cocok untuk", value: "Berpengalaman hotel / pernah gagal seleksi" },
    ],
    intro: [
      "Kalau pengalaman kerja sudah ada, kendala yang sering muncul adalah Marlins Test dan cara menjawab interview. Kelas ini fokus pada dua hal itu, jadi kamu tidak perlu mengulang materi dasar yang sudah dikuasai.",
      "Ini kelas pelengkap, bukan pengganti Program 12 Minggu. Untuk pemula tanpa pengalaman departemen, mulailah dari Tahap 1 (4 minggu bahasa Inggris layanan tamu).",
    ],
    audience: [
      "Pekerja hotel/restoran yang ingin melamar ke kapal pesiar.",
      "Kamu yang pernah gagal Marlins Test atau interview agen.",
      "Peserta pelatihan lain yang perlu latihan tambahan sebelum melamar.",
    ],
    modules: [
      { icon: "file", title: "Simulasi Marlins", desc: "Latihan soal, mengatur waktu pengerjaan, lalu membahas bagian yang masih salah." },
      { icon: "message", title: "Jawaban interview", desc: "Pertanyaan posisi dan perilaku, dijawab dengan pengalamanmu sendiri." },
      { icon: "book", title: "CV bahasa Inggris", desc: "Merapikan CV agar pengalaman departemenmu terbaca jelas." },
      { icon: "target", title: "Mock interview terekam", desc: "Simulasi penuh dan umpan balik yang bisa kamu tonton ulang." },
    ],
    careers: [
      { title: "F&B Service", desc: "Menyiapkan CV dan jawaban interview untuk posisi F&B Service." },
      { title: "Housekeeping", desc: "Menuliskan pengalaman membersihkan kamar dan standar kerja di CV." },
    ],
    faq: [
      {
        q: "Apakah sprint ini menjamin lulus Marlins atau interview?",
        a: "Tidak. Hasil seleksi tetap keputusan penguji dan agen resmi. Sprint ini melatih soal, jawaban, dan cara menyampaikan pengalamanmu.",
      },
      {
        q: "Berapa biayanya?",
        a: "Rp999.000–1.490.000 untuk 2–4 minggu, mengikuti kebutuhan remedial. Kelasnya offline di Pare; modul dan sertifikat fisik sudah termasuk setelah menyelesaikan program dan penilaian, camp dihitung terpisah dan dikonfirmasi admin sebelum pendaftaran.",
      },
    ],
    related: ["tips-lolos-interview-kapal-pesiar", "syarat-kerja-di-kapal-pesiar"],
    teaches: ["Marlins Test simulation", "Interview answers", "English CV", "Mock interview"],
    waMsg: "Halo SAIL Academy Pare, saya ingin tanya Marlins & Interview Sprint.",
  },
];

function bySlug(slug) {
  return programs.find((p) => p.slug === slug);
}
module.exports = { programs, bySlug };
