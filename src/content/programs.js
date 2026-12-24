// Program data — single source for program pages, cards, schema, footer, and form dropdown.
// Pure data module (no Node APIs) so it can also be used by Pages Functions.

const programs = [
  {
    slug: "kapal-pesiar",
    icon: "ship",
    badge: "Paling diminati",
    title: "Kelas Kapal Pesiar",
    navTitle: "Kapal Pesiar",
    h1: "Kursus Kapal Pesiar di Kampung Inggris Pare",
    eyebrow: "Program unggulan",
    lead: "Pelatihan crew kapal pesiar untuk pemula: bahasa Inggris hospitality, housekeeping, food & beverage, grooming, sampai simulasi interview. Belajar di Kampung Inggris Pare, Kediri.",
    cardDesc: "Pelatihan kesiapan kerja sebagai crew kapal pesiar: hospitality, English for cruise, grooming, CV, dan latihan interview.",
    metaTitle: "Kursus Kapal Pesiar di Pare | Pelatihan Crew Kapal Pesiar",
    metaDescription:
      "Kursus kapal pesiar di Kampung Inggris Pare: pelatihan housekeeping, F&B, English for cruise, grooming, dan latihan interview. Lihat materi, durasi, dan biaya.",
    metaDuration: "1–3 bulan",
    metaMode: "Kampung Inggris, Pare",
    level: "Pemula",
    workload: "PT60H",
    facts: [
      { icon: "clock", label: "Durasi", value: "1–3 bulan (sesuai paket)" },
      { icon: "users", label: "Format", value: "Tatap muka, kelas kecil" },
      { icon: "mapPin", label: "Lokasi", value: "Kampung Inggris, Pare, Kediri" },
      { icon: "file", label: "Sertifikat", value: "Sertifikat pelatihan lembaga" },
      { icon: "target", label: "Cocok untuk", value: "Usia 18+ dan lulusan SMA/SMK" },
    ],
    intro: [
      "Bekerja di kapal pesiar berarti melayani tamu dari berbagai negara selama kontrak 3–9 bulan, dengan standar layanan internasional. Karena itu, perusahaan pelayaran mencari kandidat yang percaya diri berbahasa Inggris, terampil di departemen hotel, dan siap mengikuti seleksi ketat.",
      "Kelas Kapal Pesiar di Sail Academy Pare menyiapkan tiga hal sekaligus: keterampilan operasional (housekeeping, food & beverage, front office), bahasa Inggris praktis untuk tamu, dan kesiapan menghadapi rekrutmen, mulai dari CV, dokumen, sampai simulasi interview.",
    ],
    audience: [
      "Lulusan SMA/SMK yang ingin memulai karier di kapal pesiar dan belum punya pengalaman kerja.",
      "Pekerja hotel, restoran, atau cafe yang ingin pindah jalur ke industri kapal pesiar.",
      "Kamu yang sudah pernah melamar tetapi sering gugur di interview bahasa Inggris atau tes praktik.",
      "Siapa pun yang ingin membangun dasar hospitality dan bahasa Inggris sebelum melamar kerja ke luar negeri.",
    ],
    modules: [
      {
        icon: "globe",
        title: "English for Cruise & Hospitality",
        desc: "Percakapan sehari-hari di atas kapal: menyapa tamu, menerima permintaan, menjelaskan fasilitas, dan instruksi keselamatan dasar.",
      },
      {
        icon: "bed",
        title: "Housekeeping & Cabin Service",
        desc: "Standar kebersihan kabin dan area publik, urutan membersihkan kamar, bed making, amenities, serta penggunaan bahan kimia dengan aman.",
      },
      {
        icon: "utensils",
        title: "Food & Beverage Service",
        desc: "Sequence of service, table setting, tray handling, pengetahuan menu, dan etika melayani tamu di restoran kapal.",
      },
      {
        icon: "sparkles",
        title: "Grooming, Etiquette & Attitude",
        desc: "Standar penampilan crew, postur, senyum, komunikasi, kerja tim, dan disiplin yang dinilai penguji saat seleksi.",
      },
      {
        icon: "message",
        title: "CV & Interview Preparation",
        desc: "Menyusun CV format cruise, menjawab pertanyaan interview yang sering muncul, dan simulasi interview bahasa Inggris.",
      },
      {
        icon: "file",
        title: "Dokumen & Alur Rekrutmen",
        desc: "Mengenal paspor, MCU, seaman book, BST/STCW, dan SKCK: fungsinya, kapan diurus, serta ciri lowongan atau agen yang perlu diwaspadai.",
      },
    ],
    careers: [
      { title: "Cabin Steward / Assistant Steward", desc: "Departemen housekeeping: merawat kabin tamu dan area publik." },
      { title: "Waiter / Assistant Waiter", desc: "Departemen food & beverage: melayani makan malam dan permintaan tamu." },
      { title: "Bartender", desc: "Departemen bar: minuman, percakapan tamu, dan kontrol stok." },
      { title: "Commis / Assistant Cook", desc: "Departemen galley: membantu persiapan dan penyajian makanan." },
      { title: "Housekeeping / Galley Utility", desc: "Posisi entry-level untuk pintu masuk ke industri kapal pesiar." },
      { title: "Guest Services / Receptionist", desc: "Front office kapal: check-in tamu, informasi, dan penanganan keluhan." },
      { title: "Laundry Attendant", desc: "Mengelola linen dan seragam kru sesuai standar operasional." },
      { title: "Cruise Staff", desc: "Aktivitas dan hiburan tamu, biasanya untuk yang sudah berpengalaman." },
    ],
    faq: [
      {
        q: "Apakah lulusan kursus dijamin langsung bekerja di kapal pesiar?",
        a: "Tidak. Tidak ada lembaga pelatihan yang bisa menjamin seseorang diterima bekerja; keputusan seleksi ada di tangan perusahaan pelayaran. Yang kami lakukan adalah membekali keterampilan, bahasa Inggris, CV, dan latihan interview agar peluangmu lebih besar. Waspadai pihak yang menjanjikan 'dijamin kerja' dengan biaya besar.",
      },
      {
        q: "Berapa lama kursus kapal pesiar di Sail Academy Pare?",
        a: "Umumnya 1–3 bulan, tergantung paket dan jadwal yang dipilih. Paket intensif cocok untuk yang ingin cepat siap melamar; paket reguler lebih longgar untuk yang sedang bekerja atau kuliah. Silakan tanyakan jadwal terbaru ke admin.",
      },
      {
        q: "Apakah harus sudah mahir bahasa Inggris?",
        a: "Tidak harus. Kelas dimulai dari bahasa Inggris praktis yang dipakai sehari-hari di kapal. Jika dasarmu masih lemah, kamu bisa mengambil Kelas English for Hospitality terlebih dahulu atau menggabungkannya dengan program ini.",
      },
      {
        q: "Apa syarat usia untuk bekerja di kapal pesiar?",
        a: "Sebagian besar perusahaan pelayaran internasional mensyaratkan usia minimal 21 tahun untuk posisi layanan tamu (karena aturan penyajian alkohol), meskipun ada beberapa posisi yang menerima usia 18+. Syarat lengkap selalu mengikuti kebijakan masing-masing perusahaan.",
      },
      {
        q: "Apakah kursus ini menerbitkan sertifikat STCW atau seaman book?",
        a: "Kursus ini fokus pada pelatihan hospitality dan kesiapan kerja, dan kamu mendapat sertifikat pelatihan lembaga. Dokumen pelaut seperti BST/STCW dan seaman book diterbitkan melalui lembaga atau balai pelatihan pelaut resmi. Kami membantu menjelaskan urutan dan persyaratannya agar kamu tidak salah langkah.",
      },
      {
        q: "Berapa biaya kursus kapal pesiar?",
        a: "Paket 1 bulan Rp2.000.000, 2 bulan Rp3.600.000, 3 bulan Rp5.000.000, ditambah biaya pendaftaran Rp150.000 yang gratis untuk dua angkatan pertama. Modul, sertifikat, praktik, dan latihan interview sudah termasuk. Rincian lengkap ada di halaman Biaya.",
      },
    ],
    related: ["cara-jadi-crew-kapal-pesiar", "syarat-kerja-di-kapal-pesiar", "gaji-crew-kapal-pesiar", "tips-lolos-interview-kapal-pesiar"],
    teaches: [
      "English for cruise and hospitality",
      "Housekeeping and cabin service",
      "Food and beverage service",
      "Grooming and interview preparation",
    ],
    waMsg: "Halo Sail Academy Pare, saya ingin bertanya tentang Kelas Kapal Pesiar.",
  },

  {
    slug: "perhotelan",
    icon: "hotel",
    badge: "Program inti",
    title: "Kelas Perhotelan",
    navTitle: "Perhotelan",
    h1: "Kursus Perhotelan di Kampung Inggris Pare",
    eyebrow: "Program inti",
    lead: "Pelatihan dasar perhotelan untuk siap kerja di hotel: front office, housekeeping, food & beverage, dan bahasa Inggris hospitality, ditambah praktik dan latihan interview.",
    cardDesc: "Pelatihan perhotelan menyeluruh: front office, housekeeping, F&B, English for hospitality, dan kesiapan kerja.",
    metaTitle: "Kursus Perhotelan di Pare | Pelatihan Hotel & Prospek Kerja",
    metaDescription:
      "Kursus perhotelan di Kampung Inggris Pare: front office, housekeeping, F&B, English for hospitality, dan latihan interview. Untuk lulusan SMA/SMK dan pemula.",
    metaDuration: "1–3 bulan",
    metaMode: "Kampung Inggris, Pare",
    level: "Pemula",
    workload: "PT60H",
    facts: [
      { icon: "clock", label: "Durasi", value: "1–3 bulan (sesuai paket)" },
      { icon: "users", label: "Format", value: "Tatap muka, kelas kecil" },
      { icon: "mapPin", label: "Lokasi", value: "Kampung Inggris, Pare, Kediri" },
      { icon: "file", label: "Sertifikat", value: "Sertifikat pelatihan lembaga" },
      { icon: "target", label: "Cocok untuk", value: "Lulusan SMA/SMK dan pemula" },
    ],
    intro: [
      "Hotel dan restoran membutuhkan staf yang paham standar layanan sejak hari pertama: tahu cara menyambut tamu, merapikan kamar, melayani makanan, dan berkomunikasi dalam bahasa Inggris. Keterampilan ini bisa dipelajari siapa saja, termasuk yang belum pernah bekerja di industri hospitality.",
      "Kelas Perhotelan di Sail Academy Pare mengajarkan empat departemen inti hotel (front office, housekeeping, food & beverage, dan dapur) dengan pendekatan praktik. Kamu juga berlatih menulis CV dan menghadapi interview kerja hotel.",
    ],
    audience: [
      "Lulusan SMA/SMK yang ingin bekerja di hotel, restoran, atau industri hospitality.",
      "Kamu yang belum punya pengalaman kerja dan ingin mulai dari posisi entry-level yang punya jalur karier jelas.",
      "Karyawan yang ingin menambah keterampilan untuk naik jabatan atau pindah ke hotel berbintang.",
      "Mereka yang ingin punya bekal sebelum mengambil Kelas Kapal Pesiar.",
    ],
    modules: [
      {
        icon: "bell",
        title: "Front Office Operations",
        desc: "Prosedur check-in dan check-out, reservasi, penanganan telepon, informasi tamu, dan pengenalan sistem hotel.",
      },
      {
        icon: "bed",
        title: "Housekeeping & Laundry",
        desc: "Standar kamar bersih, urutan pembersihan, bed making, linen, amenities, dan keselamatan kerja.",
      },
      {
        icon: "utensils",
        title: "Food & Beverage Service",
        desc: "Table setting, sequence of service, tray handling, pengetahuan menu, dan etika melayani tamu.",
      },
      {
        icon: "book",
        title: "Kitchen & Food Safety",
        desc: "Dasar-dasar dapur profesional, higiene, penyimpanan bahan, dan alur kerja komisi dapur.",
      },
      {
        icon: "globe",
        title: "English for Hospitality",
        desc: "Percakapan tamu, istilah operasional hotel, dan latihan berbicara di lingkungan Kampung Inggris.",
      },
      {
        icon: "message",
        title: "Grooming & Interview",
        desc: "Standar penampilan, komunikasi, CV kerja hotel, dan simulasi interview bahasa Inggris.",
      },
    ],
    careers: [
      { title: "Front Office / Receptionist", desc: "Wajah pertama hotel: check-in, informasi, dan pelayanan tamu." },
      { title: "Housekeeping Attendant", desc: "Menjaga kebersihan dan kenyamanan kamar serta area publik." },
      { title: "Waiter / Waitress", desc: "Melayani tamu di restoran hotel, room service, atau banquet." },
      { title: "Commis / Kitchen Assistant", desc: "Membantu tim dapur dalam persiapan dan penyajian makanan." },
      { title: "Bellboy / Concierge", desc: "Membantu tamu dengan bagasi, informasi, dan kebutuhan selama menginap." },
      { title: "Laundry Attendant", desc: "Mengelola cucian linen, seragam, dan kebutuhan operasional hotel." },
    ],
    faq: [
      {
        q: "Apakah kursus perhotelan bisa diikuti tanpa pengalaman?",
        a: "Bisa. Kelas dirancang untuk pemula. Materi dimulai dari dasar: etika, penampilan, bahasa Inggris praktis, lalu keterampilan teknis tiap departemen.",
      },
      {
        q: "Apakah lulusan dijamin bekerja?",
        a: "Tidak ada jaminan kerja otomatis. Kami membekali keterampilan, CV, dan latihan interview; hasil seleksi bergantung pada kesiapan peserta dan kebutuhan hotel. Kami juga mengajarkan cara melamar yang aman dan menghindari penipuan lowongan.",
      },
      {
        q: "Lebih baik kursus perhotelan atau langsung melamar kerja?",
        a: "Jika belum punya pengalaman dan bahasa Inggris masih terbatas, pelatihan biasanya memperbesar peluang lolos seleksi. Jika sudah berpengalaman di dunia layanan, kamu bisa mengambil kelas spesialisasi seperti housekeeping atau front office.",
      },
      {
        q: "Apakah bisa dilanjutkan ke kapal pesiar?",
        a: "Bisa. Dasar perhotelan adalah fondasi utama pekerjaan di kapal pesiar. Setelah Kelas Perhotelan, kamu bisa lanjut ke Kelas Kapal Pesiar untuk menyesuaikan materi dengan standar industri cruise.",
      },
      {
        q: "Berapa lama durasi pelatihannya?",
        a: "Umumnya 1–3 bulan tergantung paket dan jadwal. Hubungi admin untuk jadwal angkatan terbaru.",
      },
    ],
    related: ["prospek-kerja-perhotelan", "cara-jadi-crew-kapal-pesiar", "biaya-hidup-di-kampung-inggris-pare", "tips-lolos-interview-kapal-pesiar"],
    teaches: [
      "Front office operations",
      "Housekeeping and laundry",
      "Food and beverage service",
      "English for hospitality",
    ],
    waMsg: "Halo Sail Academy Pare, saya ingin bertanya tentang Kelas Perhotelan.",
  },

  {
    slug: "housekeeping",
    icon: "bed",
    badge: "Spesialisasi",
    title: "Housekeeping & Cabin Service",
    navTitle: "Housekeeping",
    h1: "Kursus Housekeeping Hotel & Kapal Pesiar",
    eyebrow: "Spesialisasi",
    lead: "Pelatihan tata graha untuk hotel dan kabin kapal pesiar: standar kebersihan, urutan pembersihan kamar, teknik merapikan tempat tidur, penggunaan chemical, hingga komunikasi tamu dalam bahasa Inggris.",
    cardDesc: "Spesialisasi tata graha: standar kamar hotel dan kabin, bed making, chemical & safety, dan English for housekeeping.",
    metaTitle: "Kursus Housekeeping Hotel & Kapal Pesiar | Sail Academy",
    metaDescription:
      "Pelatihan housekeeping dan cabin service di Kampung Inggris Pare: standar kamar hotel, teknik merapikan kabin, chemical & safety, English for housekeeping.",
    metaDuration: "1–2 bulan",
    metaMode: "Kampung Inggris, Pare",
    level: "Pemula",
    workload: "PT40H",
    facts: [
      { icon: "clock", label: "Durasi", value: "1–2 bulan (sesuai paket)" },
      { icon: "users", label: "Format", value: "Tatap muka, praktik intensif" },
      { icon: "mapPin", label: "Lokasi", value: "Kampung Inggris, Pare, Kediri" },
      { icon: "file", label: "Sertifikat", value: "Sertifikat pelatihan lembaga" },
      { icon: "target", label: "Cocok untuk", value: "Pemula, pelamar hotel & cruise" },
    ],
    intro: [
      "Housekeeping adalah salah satu pintu masuk paling realistis ke industri perhotelan dan kapal pesiar. Posisinya banyak dibutuhkan, tidak selalu mensyaratkan pengalaman, dan punya jalur promosi jelas dari room attendant ke supervisor.",
      "Program ini berfokus pada keterampilan praktis: cara membersihkan kamar secara sistematis dan cepat, standar bed making, mengenali bahan kimia dan risikonya, sampai berkomunikasi dengan tamu saat mereka meminta bantuan.",
    ],
    audience: [
      "Calon pelamar housekeeping hotel atau cabin steward kapal pesiar tanpa pengalaman.",
      "Staf yang sudah bekerja di rumah sakit, apartemen, atau jasa kebersihan dan ingin naik ke standar hotel.",
      "Kamu yang ingin menguasai satu spesialisasi secara mendalam sebelum melamar kerja.",
    ],
    modules: [
      {
        icon: "bed",
        title: "Standar Kamar & Kabin",
        desc: "Urutan pembersihan room occupied, vacant, dan check-out; area prioritas; serta standar inspeksi kamar.",
      },
      {
        icon: "checkCircle",
        title: "Bed Making & Amenities",
        desc: "Teknik merapikan tempat tidur dengan cepat dan rapi, penataan amenities, handuk, dan perlengkapan tamu.",
      },
      {
        icon: "sparkles",
        title: "Cleaning & Chemical Safety",
        desc: "Jenis bahan pembersih, pengenceran, alat pelindung diri, dan cara menghindari kerusakan permukaan.",
      },
      {
        icon: "file",
        title: "Laundry & Linen",
        desc: "Alur linen kotor ke bersih, pemilahan, mesin cuci, setrika, dan kontrol stok.",
      },
      {
        icon: "globe",
        title: "English for Housekeeping",
        desc: "Kalimat yang sering dipakai saat tamu meminta handuk, membersihkan kamar, atau melaporkan kerusakan.",
      },
      {
        icon: "message",
        title: "Grooming & Interview",
        desc: "Penampilan, sikap, dan latihan pertanyaan interview posisi housekeeping.",
      },
    ],
    careers: [
      { title: "Housekeeping Attendant", desc: "Merawat kamar tamu sesuai standar hotel." },
      { title: "Cabin Steward / Assistant Steward", desc: "Posisi housekeeping di kapal pesiar dengan kompensasi lebih tinggi." },
      { title: "Laundry Attendant", desc: "Mengelola linen dan seragam di hotel atau kapal." },
      { title: "Public Area Attendant", desc: "Menjaga kebersihan lobi, koridor, dan fasilitas umum." },
      { title: "Floor Supervisor", desc: "Jenjang setelah punya pengalaman: memeriksa kualitas kerja tim." },
      { title: "Room Attendant (Resort)", desc: "Housekeeping di resort, vila, atau apartemen servis." },
    ],
    faq: [
      {
        q: "Apakah housekeeping cocok untuk laki-laki dan perempuan?",
        a: "Ya, posisi housekeeping terbuka untuk keduanya. Perusahaan menilai keterampilan, ketelitian, kebugaran, dan kemampuan komunikasi.",
      },
      {
        q: "Apakah perlu pengalaman sebelumnya?",
        a: "Tidak. Program dimulai dari dasar dan memberi porsi praktik yang cukup agar kamu terbiasa dengan urutan kerja standar hotel.",
      },
      {
        q: "Apakah kelas ini sekaligus menyiapkan untuk kapal pesiar?",
        a: "Materi dasarnya sama dengan standar kabin kapal pesiar. Untuk jalur cruise, sebaiknya lanjutkan dengan Kelas Kapal Pesiar agar terbiasa dengan bahasa Inggris dan proses seleksinya.",
      },
    ],
    related: ["cara-jadi-crew-kapal-pesiar", "gaji-crew-kapal-pesiar", "prospek-kerja-perhotelan"],
    teaches: ["Housekeeping standards", "Bed making and amenities", "Cleaning and chemical safety", "English for housekeeping"],
    waMsg: "Halo Sail Academy Pare, saya ingin bertanya tentang kelas Housekeeping & Cabin Service.",
  },

  {
    slug: "food-beverage",
    icon: "utensils",
    badge: "Spesialisasi",
    title: "Food & Beverage Service",
    navTitle: "Food & Beverage",
    h1: "Kursus Food & Beverage Service (Waiter) di Pare",
    eyebrow: "Spesialisasi",
    lead: "Pelatihan F&B service untuk restoran, hotel, dan kapal pesiar: sequence of service, table setting, tray handling, pengetahuan menu, dan percakapan bahasa Inggris dengan tamu.",
    cardDesc: "Pelatihan waiter & F&B service: table setting, sequence of service, tray handling, menu knowledge, dan English for restaurant.",
    metaTitle: "Kursus Food & Beverage Service | Pelatihan Waiter di Pare",
    metaDescription:
      "Kursus F&B service di Kampung Inggris Pare: table setting, sequence of service, tray handling, English for restaurant, dan latihan interview kerja hotel.",
    metaDuration: "1–2 bulan",
    metaMode: "Kampung Inggris, Pare",
    level: "Pemula",
    workload: "PT40H",
    facts: [
      { icon: "clock", label: "Durasi", value: "1–2 bulan (sesuai paket)" },
      { icon: "users", label: "Format", value: "Tatap muka, praktik intensif" },
      { icon: "mapPin", label: "Lokasi", value: "Kampung Inggris, Pare, Kediri" },
      { icon: "file", label: "Sertifikat", value: "Sertifikat pelatihan lembaga" },
      { icon: "target", label: "Cocok untuk", value: "Pemula, pelamar hotel & cruise" },
    ],
    intro: [
      "Waiter yang baik tidak hanya membawa pesanan. Ia memahami urutan pelayanan, hafal menu, bisa membaca kebutuhan tamu, dan tetap tenang saat restoran sedang ramai. Keterampilan ini dicari di restoran, hotel, kafe, hingga restoran kapal pesiar.",
      "Kelas ini menekankan praktik: table setting, membawa tray, urutan service dari menyambut tamu sampai penutupan, serta percakapan bahasa Inggris yang paling sering dipakai di lapangan.",
    ],
    audience: [
      "Calon waiter/waitress untuk restoran, hotel, atau kapal pesiar.",
      "Kamu yang sudah bekerja di kafe/rumah makan dan ingin naik ke hotel atau restoran formal.",
      "Pelamar cruise yang ingin memperkuat posisi food & beverage.",
    ],
    modules: [
      {
        icon: "utensils",
        title: "Sequence of Service",
        desc: "Dari greeting, seating, taking order, serving, hingga clearing: urutan yang benar dan alasan di baliknya.",
      },
      {
        icon: "sparkles",
        title: "Table Setting & Napkin Folding",
        desc: "Basic, informal, dan formal cover; lipatan serbet; penempatan cutlery dan glassware.",
      },
      {
        icon: "briefcase",
        title: "Tray Handling & Carrying",
        desc: "Teknik membawa tray, membawa beberapa piring, dan menjaga keseimbangan saat sibuk.",
      },
      {
        icon: "book",
        title: "Menu & Beverage Knowledge",
        desc: "Mengenal jenis menu, bahan, cara menjelaskan ke tamu, serta dasar-dasar minuman dan penyajiannya.",
      },
      {
        icon: "message",
        title: "Guest Handling & Complaint",
        desc: "Menangani permintaan khusus dan keluhan tamu dengan sopan serta sesuai prosedur eskalasi.",
      },
      {
        icon: "globe",
        title: "English for F&B",
        desc: "Kalimat percakapan restoran, istilah menu, dan latihan menghadapi tamu berbahasa Inggris.",
      },
    ],
    careers: [
      { title: "Waiter / Waitress", desc: "Melayani tamu di restoran hotel, kafe, atau restoran kapal pesiar." },
      { title: "Assistant Waiter", desc: "Posisi entry-level di kapal pesiar, jalur cepat menuju waiter." },
      { title: "F&B Host / Hostess", desc: "Menyambut tamu, mengatur tempat duduk, dan mengelola antrean." },
      { title: "Room Service Attendant", desc: "Melayani pesanan makanan dan minuman ke kamar tamu." },
      { title: "Banquet Attendant", desc: "Melayani acara, seminar, dan pernikahan di hotel." },
      { title: "Bartender (dasar)", desc: "Dasar-dasar bar, minuman, dan kebersihan area bar." },
    ],
    faq: [
      {
        q: "Apakah kelas ini mengajarkan bartender secara mendalam?",
        a: "Kelas ini berfokus pada food & beverage service secara umum, termasuk dasar-dasar minuman dan penyajiannya. Untuk menjadi bartender profesional, kamu perlu latihan tambahan di lapangan.",
      },
      {
        q: "Apakah ada praktik langsung atau hanya teori?",
        a: "Porsi praktik besar: table setting, tray handling, simulasi melayani tamu, dan role play percakapan bahasa Inggris.",
      },
      {
        q: "Apakah lulusan bisa langsung melamar ke kapal pesiar?",
        a: "Bisa, terutama untuk posisi assistant waiter atau waiter. Untuk meningkatkan peluang, gabungkan dengan Kelas Kapal Pesiar agar kamu memahami alur rekrutmen dan dokumennya.",
      },
    ],
    related: ["cara-jadi-crew-kapal-pesiar", "gaji-crew-kapal-pesiar", "tips-lolos-interview-kapal-pesiar"],
    teaches: ["Sequence of service", "Table setting", "Tray handling", "English for food and beverage"],
    waMsg: "Halo Sail Academy Pare, saya ingin bertanya tentang kelas Food & Beverage Service.",
  },

  {
    slug: "front-office",
    icon: "bell",
    badge: "Spesialisasi",
    title: "Front Office & Receptionist",
    navTitle: "Front Office",
    h1: "Kursus Front Office / Resepsionis Hotel di Pare",
    eyebrow: "Spesialisasi",
    lead: "Pelatihan front office untuk hotel dan kapal pesiar: prosedur check-in & check-out, reservasi, telepon dan email profesional, serta bahasa Inggris resepsionis.",
    cardDesc: "Pelatihan resepsionis hotel: guest cycle, reservasi, komunikasi tamu, English for front office, dan interview.",
    metaTitle: "Kursus Front Office & Resepsionis di Pare | Sail Academy",
    metaDescription:
      "Kursus front office di Kampung Inggris Pare: check-in/check-out, reservasi, komunikasi tamu, English for receptionist, dan latihan interview hotel.",
    metaDuration: "1–2 bulan",
    metaMode: "Kampung Inggris, Pare",
    level: "Pemula",
    workload: "PT40H",
    facts: [
      { icon: "clock", label: "Durasi", value: "1–2 bulan (sesuai paket)" },
      { icon: "users", label: "Format", value: "Tatap muka, kelas kecil" },
      { icon: "mapPin", label: "Lokasi", value: "Kampung Inggris, Pare, Kediri" },
      { icon: "file", label: "Sertifikat", value: "Sertifikat pelatihan lembaga" },
      { icon: "target", label: "Cocok untuk", value: "Pemula, pelamar hotel & cruise" },
    ],
    intro: [
      "Front office adalah pusat komunikasi hotel: menerima reservasi, menyambut tamu saat check-in, menjawab telepon, menangani keluhan, dan memastikan tamu pulang dengan kesan baik. Posisi ini menuntut bahasa Inggris yang rapi, penampilan profesional, dan ketenangan.",
      "Kelas Front Office di Sail Academy Pare melatih alur kerja resepsionis dari awal sampai akhir, termasuk simulasi percakapan dengan tamu asing dan latihan interview untuk posisi front desk maupun guest services di kapal pesiar.",
    ],
    audience: [
      "Calon resepsionis hotel atau guest service agent.",
      "Kamu yang percaya diri berkomunikasi dan ingin bekerja di bagian depan hotel.",
      "Pelamar kapal pesiar untuk posisi guest services atau receptionist.",
      "Karyawan hotel yang ingin pindah dari back office ke front office.",
    ],
    modules: [
      {
        icon: "bell",
        title: "Guest Cycle & Check-in/out",
        desc: "Tahap kedatangan, menginap, hingga keberangkatan tamu; prosedur identitas, deposit, kunci, dan penutupan tagihan.",
      },
      {
        icon: "phone",
        title: "Reservation & Telephone Handling",
        desc: "Menerima reservasi, mencatat permintaan khusus, etika menjawab telepon, dan menulis email profesional.",
      },
      {
        icon: "globe",
        title: "English for Front Office",
        desc: "Percakapan check-in, memberi informasi fasilitas, menangani keluhan, dan berbicara dengan aksen yang jelas.",
      },
      {
        icon: "sparkles",
        title: "Grooming & Etiquette",
        desc: "Standar penampilan resepsionis, postur, senyum, dan etika komunikasi dengan tamu.",
      },
      {
        icon: "message",
        title: "Handling Complaints & Situations",
        desc: "Menangani tamu kecewa, permintaan di luar standar, dan situasi darurat sesuai prosedur.",
      },
      {
        icon: "file",
        title: "CV & Interview Preparation",
        desc: "CV untuk posisi front office, pertanyaan interview yang umum, dan simulasi interview bahasa Inggris.",
      },
    ],
    careers: [
      { title: "Front Office Agent / Receptionist", desc: "Melayani check-in, check-out, dan informasi tamu." },
      { title: "Guest Service Agent", desc: "Menangani kebutuhan tamu selama menginap." },
      { title: "Reservations Agent", desc: "Mengelola pemesanan kamar melalui telepon, email, dan channel online." },
      { title: "Concierge / Bellboy", desc: "Membantu tamu dengan bagasi, transportasi, dan rekomendasi." },
      { title: "Hotel Telephone Operator", desc: "Menjawab dan menghubungkan panggilan tamu dan antar departemen." },
      { title: "Guest Services (Cruise)", desc: "Front office di kapal pesiar, biasanya dengan kompensasi lebih tinggi daripada hotel darat." },
    ],
    faq: [
      {
        q: "Apakah harus mahir bahasa Inggris untuk ikut kelas front office?",
        a: "Tidak harus mahir sejak awal. Kelas dimulai dari percakapan resepsionis yang praktis dan paling sering dipakai. Jika masih ragu, ambil English for Hospitality lebih dulu.",
      },
      {
        q: "Apakah diajarkan menggunakan software hotel (PMS)?",
        a: "Kelas mengenalkan konsep dan alur kerja sistem front office. Praktik langsung dengan PMS tertentu biasanya didapat saat kerja atau magang di hotel.",
      },
      {
        q: "Posisi mana yang paling cocok setelah kelas ini?",
        a: "Paling langsung adalah receptionist atau guest service agent. Banyak juga yang mulai dari bellboy atau operator lalu naik ke front desk.",
      },
    ],
    related: ["prospek-kerja-perhotelan", "tips-lolos-interview-kapal-pesiar", "cara-jadi-crew-kapal-pesiar"],
    teaches: ["Guest cycle", "Reservations and telephone handling", "English for front office", "Interview preparation"],
    waMsg: "Halo Sail Academy Pare, saya ingin bertanya tentang kelas Front Office.",
  },

  {
    slug: "bahasa-inggris-hospitality",
    icon: "globe",
    badge: "Pendukung",
    title: "English for Hospitality",
    navTitle: "English Hospitality",
    h1: "Kursus English for Hospitality di Kampung Inggris Pare",
    eyebrow: "Kelas pendukung",
    lead: "Kelas bahasa Inggris khusus untuk dunia perhotelan dan kapal pesiar: percakapan tamu, istilah operasional, simulasi interview, dan latihan berbicara intensif di lingkungan Kampung Inggris.",
    cardDesc: "Bahasa Inggris praktis untuk hotel & kapal pesiar: percakapan tamu, istilah operasional, dan simulasi interview.",
    metaTitle: "Kursus English for Hospitality di Pare | Sail Academy",
    metaDescription:
      "Kelas English for Hospitality di Kampung Inggris Pare: percakapan tamu, istilah hotel dan kapal pesiar, simulasi interview bahasa Inggris, speaking intensif.",
    metaDuration: "1–2 bulan",
    metaMode: "Kampung Inggris, Pare",
    level: "Dasar–Menengah",
    workload: "PT40H",
    facts: [
      { icon: "clock", label: "Durasi", value: "1–2 bulan (sesuai paket)" },
      { icon: "users", label: "Format", value: "Kelas kecil, speaking intensif" },
      { icon: "mapPin", label: "Lokasi", value: "Kampung Inggris, Pare, Kediri" },
      { icon: "file", label: "Sertifikat", value: "Sertifikat pelatihan lembaga" },
      { icon: "target", label: "Cocok untuk", value: "Pelamar hotel & cruise" },
    ],
    intro: [
      "Banyak pelamar sebenarnya paham materi teknis, tetapi gugur karena tidak percaya diri berbicara bahasa Inggris. Di industri hospitality, kemampuan menjelaskan, menawarkan bantuan, dan menangani keluhan dengan kalimat yang tepat sering menjadi penentu.",
      "Kelas English for Hospitality di Sail Academy Pare berfokus pada speaking dan listening praktis, dengan topik yang dekat dengan pekerjaan sehari-hari di hotel dan kapal pesiar. Tata bahasa diajarkan sebatas yang dipakai di lapangan.",
    ],
    audience: [
      "Pelamar hotel atau kapal pesiar yang ingin meningkatkan kemampuan interview bahasa Inggris.",
      "Staf hotel/restoran yang ingin lebih percaya diri melayani tamu asing.",
      "Peserta Kelas Kapal Pesiar atau Perhotelan yang ingin memperkuat bahasa Inggrisnya.",
    ],
    modules: [
      {
        icon: "message",
        title: "Speaking & Pronunciation",
        desc: "Latihan berbicara setiap sesi dengan koreksi pengucapan dan intonasi agar mudah dipahami tamu.",
      },
      {
        icon: "book",
        title: "Hotel & Cruise Vocabulary",
        desc: "Istilah departemen, fasilitas, prosedur, dan kosakata menu yang sering muncul di lapangan.",
      },
      {
        icon: "users",
        title: "Guest Conversation Practice",
        desc: "Role play menyambut tamu, menerima permintaan, memberi arah, dan menangani keluhan.",
      },
      {
        icon: "target",
        title: "Interview English",
        desc: "Pertanyaan interview yang paling sering ditanyakan, cara menjawab dengan runtut, dan latihan simulasi.",
      },
      {
        icon: "globe",
        title: "Listening & Accent",
        desc: "Berlatih memahami tamu dengan berbagai logat dan berbicara dengan tempo yang jelas.",
      },
      {
        icon: "mail",
        title: "Email & Telephone English",
        desc: "Menulis balasan email tamu/reservasi dan percakapan telepon profesional.",
      },
    ],
    careers: [
      { title: "Mendukung semua posisi hotel", desc: "Front office, housekeeping, F&B, dan kitchen." },
      { title: "Guest services kapal pesiar", desc: "Komunikasi sehari-hari dengan tamu internasional." },
      { title: "Interview bahasa Inggris", desc: "Persiapan menghadapi seleksi kerja hotel dan cruise." },
      { title: "Kenaikan jenjang karier", desc: "Komunikasi Inggris yang baik membuka promosi ke posisi supervisor." },
    ],
    faq: [
      {
        q: "Apakah kelas ini untuk pemula?",
        a: "Kelas terbuka untuk level dasar hingga menengah. Peserta akan dikelompokkan sesuai kemampuan agar latihan berbicara tetap efektif.",
      },
      {
        q: "Apakah bisa digabung dengan Kelas Kapal Pesiar atau Perhotelan?",
        a: "Bisa. Banyak peserta mengambil English for Hospitality lebih dulu, lalu melanjutkan ke program keahlian. Tanyakan paket kombinasi ke admin.",
      },
      {
        q: "Apakah diajarkan grammar secara detail?",
        a: "Grammar diajarkan secukupnya, sebatas yang dibutuhkan untuk berbicara dan menulis pesan profesional. Fokus utama kelas adalah praktik berbicara.",
      },
    ],
    related: ["tips-lolos-interview-kapal-pesiar", "cara-jadi-crew-kapal-pesiar", "biaya-hidup-di-kampung-inggris-pare"],
    teaches: ["Hospitality English speaking", "Hotel and cruise vocabulary", "Interview English", "Professional email and telephone English"],
    waMsg: "Halo Sail Academy Pare, saya ingin bertanya tentang kelas English for Hospitality.",
  },
];

function bySlug(slug) {
  return programs.find((p) => p.slug === slug);
}

module.exports = { programs, bySlug };
