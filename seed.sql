-- Seed artikel ke tabel posts. Aman dijalankan berulang (INSERT OR IGNORE).
-- Berisi 11 artikel terbit dan 12 artikel terjadwal (published_at di masa depan).
-- Artikel terjadwal otomatis tampil saat tanggalnya tiba — lihat functions/_lib/schedule.js.
-- Jalankan: wrangler d1 execute sail-academy-db --remote --file=./seed.sql
-- 2026-12-30: Housekeeping di Kapal Pesiar: Tugas Cabin Steward dan Cara Menyiapkan Diri
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('housekeeping-kapal-pesiar', 'Housekeeping di Kapal Pesiar: Tugas Cabin Steward dan Cara Menyiapkan Diri', 'Panduan housekeeping kapal pesiar: beda cabin steward, assistant steward, dan utility, urutan kerja membersihkan kabin, frasa layanan tamu, dan checklist persiapan dari nol.', 'Housekeeping sering dianggap jalur paling mudah masuk kapal pesiar karena pekerjaannya terlihat familiar: membersihkan kamar dan merapikan tempat tidur. Kenyataannya, standar kabin kapal pesiar jauh lebih rinci daripada bersih-bersih biasa. Ada urutan kerja yang tetap, waktu yang terukur, aturan privasi tamu, dan bahasa Inggris layanan yang dipakai setiap hari.

Artikel ini menjelaskan tugas housekeeping di kapal pesiar, perbedaan cabin steward, assistant steward, dan utility, istilah yang dipakai, dan checklist persiapan yang bisa kamu mulai sekarang.

## Apa itu housekeeping di kapal pesiar?

Housekeeping adalah departemen yang mengurus kebersihan dan kerapian kabin tamu, koridor, area publik, dan sebagian laundry. Di kapal, kabin bukan sekadar kamar tidur: itu rumah tamu selama pelayaran, jadi standar hasil kerjanya diperiksa supervisor dan dinilai dari komentar tamu.

Posisi yang paling sering dilamar dari Indonesia antara lain housekeeping utility, assistant steward, dan cabin steward. Gambaran posisi lain di kapal bisa kamu baca di artikel [daftar posisi di kapal pesiar dan tugasnya](/blog/posisi-di-kapal-pesiar/).

## Beda cabin steward, assistant steward, dan utility

**Cabin steward** bertanggung jawab atas satu section, yaitu sejumlah kabin yang menjadi wilayahnya. Tugasnya membersihkan dan merapikan kabin, mengganti linen dan handuk, menata amenities, melayani permintaan tamu, dan melaporkan kerusakan. Cabin steward juga yang paling sering bertemu tamu di koridor, jadi sikap dan bahasa Inggrisnya ikut dinilai.

**Assistant steward** mendukung cabin steward di section yang sama: membantu membersihkan kamar mandi, mengantar linen dan amenities, membuang sampah kabin, dan menyiapkan perlengkapan. Ini jalur masuk yang lebih realistis untuk pemula yang sudah punya dasar standar kamar.

**Housekeeping utility** bekerja di area publik dan belakang: koridor, pantry, gudang linen, dan area umum. Posisi ini melatih ketelitian dan stamina sebelum naik ke kabin tamu.

Sebagai gambaran syarat, deskripsi posisi assistant cabin steward resmi dari mitra rekrutmen perusahaan pelayaran meminta pengalaman atau pelatihan hospitality/room division, bahasa Inggris lisan dan tulisan yang lancar, dan kesiapan fisik mengangkat beban. Contohnya bisa dilihat pada [deskripsi assistant cabin steward dari CTI USA](https://cti-usa.com/job/assistant-cabin-steward-stewardess-2/). Artinya, pengalaman housekeeping hotel tetap modal utama; pelatihan membantumu mencapai standar itu, bukan menggantikannya.

## Urutan membersihkan kabin

Inti pekerjaan housekeeping adalah urutan kerja yang sama setiap kali, agar tidak ada detail yang terlewat saat kabin yang ditangani banyak:

1. **Siapkan trolley.** Linen, handuk, amenities, dan bahan kimia ditata sesuai kebutuhan section, agar tidak bolak-balik ke pantry.
2. **Ketuk dan umumkan diri.** Pintu diketuk, sebutkan housekeeping, dan tunggu jawaban sebelum masuk. Privasi tamu tidak bisa ditawar, termasuk saat tamu memasang tanda do not disturb.
3. **Buka tirai dan periksa kamar.** Lampu dinyalakan, kerusakan atau barang tertinggal dicatat, dan sampah dibuang lebih dulu.
4. **Kamar mandi.** Cermin, wastafel, shower, dan toilet dibersihkan dengan bahan kimia dan kain sesuai kode warna, lalu handuk dan amenities diganti.
5. **Making bed dan debu.** Tempat tidur dirapikan sesuai standar, permukaan dilap dari atas ke bawah, dan lantai divakum terakhir.
6. **Sentuhan akhir dan inspeksi sendiri.** Amenities ditata, remote dan telepon dicek, lalu pandang kamar dari pintu seperti tamu yang baru masuk.
7. **Turndown service.** Di malam hari kabin dirapikan lagi: tempat tidur disiapkan untuk tidur, handuk basah diganti, dan sampah dibuang.

Di kapal, urutan ini dijalankan dua kali sehari untuk banyak kabin, sering kali saat tamu turun ke pelabuhan dan waktu putar kabin sangat singkat. Ketelitian dan stamina sama pentingnya dengan keramahan.

## Istilah dan frasa bahasa Inggris yang dipakai

Bahasa Inggris housekeeping bersifat praktis. Beberapa istilah yang wajib dikenal antara lain:

| Istilah | Artinya |
| --- | --- |
| Section | Wilayah kabin yang menjadi tanggung jawab satu steward |
| Trolley | Kereta dorong berisi linen, handuk, dan amenities |
| Amenities | Perlengkapan tamu di kamar, misalnya sabun dan sampo |
| Linen | Sprei, sarung bantal, dan handuk |
| Turndown service | Layanan merapikan kabin di malam hari |
| Pantry / locker | Ruang simpan perlengkapan housekeeping di tiap dek |
| Do not disturb | Tanda tamu tidak ingin diganggu |
| Lost and found | Prosedur barang tamu yang tertinggal atau ditemukan |

Frasa yang dipakai ke tamu juga berpola tetap, misalnya:

- "Good morning. Housekeeping, may I clean your cabin now?"
- "Would you like extra towels or pillows?"
- "I will come back later. Please let me know when it is convenient."
- "I found this item in your cabin. Is it yours?"
- "I apologize for the inconvenience. I will report it to my supervisor right away."

Yang dinilai saat interview bukan hafalan frasa, melainkan kemampuan menjawab pertanyaan lanjutan dan menjelaskan urutan kerjamu. Cara melatihnya dibahas di artikel [tips lolos interview kapal pesiar](/blog/tips-lolos-interview-kapal-pesiar/). Kalau kamu lebih suka berinteraksi dengan tamu di restoran, bandingkan dengan jalur [F&B Service di kapal pesiar](/blog/fb-service-kapal-pesiar/).

{{cta}}

## Checklist persiapan housekeeping

Gunakan daftar ini untuk menilai kesiapanmu sebelum melamar:

- [ ] Bisa membersihkan kamar dan kamar mandi mengikuti urutan standar tanpa melihat contoh
- [ ] Bisa making bed rapi dan kencang dalam waktu yang terukur
- [ ] Paham kode warna kain dan bahan kimia dasar, termasuk keselamatannya
- [ ] Paham prosedur mengetuk pintu, do not disturb, dan lost and found
- [ ] Bisa menjawab permintaan tamu sederhana dalam bahasa Inggris
- [ ] Bisa melaporkan status kamar dan kerusakan ke supervisor dalam bahasa Inggris
- [ ] Punya pengalaman housekeeping atau cleaning yang bisa diceritakan jelas saat interview
- [ ] Dokumen dasar siap: paspor, ijazah, dan dokumen lain sesuai artikel [syarat kerja di kapal pesiar](/blog/syarat-kerja-di-kapal-pesiar/)
- [ ] Siap bekerja fisik: berdiri, berjalan, membungkuk, dan mengangkat linen setiap hari

Kalau sebagian besar belum tercentang, itu wajar untuk pemula. Urutan latihannya: standar kamar dulu, bahasa Inggris layanan sambil praktik, baru kemudian interview dan dokumen.

## Cara menyiapkan diri di SAIL Academy Pare

Di [SAIL Academy Pare — Pelatihan Hospitality & Kapal Pesiar](/tentang/), Housekeeping adalah salah satu dari dua jalur [program utama 12 minggu](/program/housekeeping/), maksimal 12 peserta. Peserta berlatih urutan membersihkan kamar dan kamar mandi, making bed, linen dan amenities, trolley, lost and found, privasi tamu, keselamatan bahan kimia, inspeksi kamar, serta percakapan layanan tamu dalam bahasa Inggris, ditutup simulasi Marlins dan mock interview. Setelah lulus penilaian akhir kelas, peserta dibantu menyiapkan lamaran OJT hotel dan lamaran kerja. Penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, jadi tidak dijanjikan sebagai bagian pasti program.

Biaya program Rp9.990.000 dibayar bertahap dan untuk program offline di Pare sudah termasuk camp, modul, dan sertifikat fisik; makan peserta individu bisa ditambah bila diminta, sedangkan dokumen pelaut, medikal, dan visa belum termasuk. Rinciannya ada di halaman [biaya program](/biaya/). Keputusan diterima kerja tetap mengikuti seleksi perusahaan, dan tidak ada biaya penempatan.

Kalau kamu belum yakin jalur Housekeeping cocok untukmu, mulai dari [cek kelayakan 1 menit](/pendaftaran/) atau tanya admin lewat WhatsApp. Ceritakan pendidikan dan pengalamanmu, nanti dibantu pilihkan jalurnya.
', 'Housekeeping', 'bed', '/assets/housekeeping-kabin-kapal-pesiar.webp', '[{"q":"Apakah pemula bisa langsung melamar cabin steward di kapal pesiar?","a":"Umumnya tidak langsung. Cabin steward bertanggung jawab atas satu section kabin dan biasanya diminta pengalaman housekeeping hotel. Jalur masuk yang lebih realistis adalah housekeeping utility atau assistant steward, dan sebagian perusahaan tetap meminta pengalaman hotel satu sampai tiga tahun untuk posisi assistant. Syarat pastinya berbeda tiap perusahaan dan lowongan, jadi selalu baca deskripsi lowongan resminya."},{"q":"Apakah pengalaman cleaning service dihitung untuk housekeeping kapal pesiar?","a":"Pengalaman cleaning service berguna sebagai dasar kecepatan dan ketelitian, tetapi standar kabin kapal pesiar lebih rinci: urutan membersihkan kamar dan kamar mandi, making bed, amenities, privasi tamu, dan pelaporan kerusakan. Pengalaman itu perlu dilengkapi latihan standar kamar hotel agar siap dinilai saat seleksi."},{"q":"Bahasa Inggris seperti apa yang dibutuhkan housekeeping?","a":"Percakapan layanan yang praktis: menyapa tamu di koridor, menjawab permintaan handuk atau amenities tambahan, menjelaskan jam layanan kamar, dan melaporkan status kamar atau kerusakan ke supervisor. Kamu tidak harus fasih seperti front office, tetapi harus bisa menjawab tanpa membaca teks."},{"q":"Berapa kabin yang dibersihkan cabin steward dalam sehari?","a":"Jumlahnya berbeda tiap perusahaan dan ukuran kapal, dan kabin umumnya dibersihkan dua kali sehari: pagi dan turndown service di malam hari. Karena itu kecepatan yang tetap rapi, bukan sekadar cepat, adalah keterampilan utama yang dilatih."}]', 'published', 'Housekeeping Kapal Pesiar: Tugas Cabin Steward', 'Apa tugas housekeeping dan cabin steward di kapal pesiar? Kenali urutan membersihkan kabin, istilah bahasa Inggrisnya, syarat pengalaman, dan checklist persiapannya.', '2026-12-30T08:00:00.000Z', '2026-12-30T08:00:00.000Z', '2026-12-30T08:00:00.000Z');
-- 2026-12-29: Berapa Biaya Asli Jadi Kru Kapal Pesiar? Rincian per Dokumen
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('biaya-asli-jadi-kru-kapal-pesiar', 'Berapa Biaya Asli Jadi Kru Kapal Pesiar? Rincian per Dokumen', 'Rincian biaya dokumen kru kapal pesiar 2026: paspor, buku pelaut, BST/STCW, SAT, CCM, medical, visa C1/D — total Rp9–15 juta di luar kursus.', 'Kalau kamu bertanya "berapa total biaya jadi kru kapal pesiar", jawaban yang paling sering keluar dari mulut orang adalah angka kursus. Padahal kursus hanya satu bagian. Ada biaya dokumen yang wajib dibayar sendiri, dan jumlahnya sering lebih besar daripada yang kamu bayangkan.

Artikel ini merinci komponennya satu per satu, berdasarkan kisaran harga pasar 2026. Angka bisa berbeda menurut kota dan penyedia, jadi pakai sebagai patokan awal, bukan harga mati. Daftar dokumen yang perlu disiapkan ada di [Checklist Dokumen Pelaut](/checklist-dokumen-pelaut/), dan totalnya bisa dihitung di [kalkulator biaya](/kalkulator-biaya/).

## Ringkasan cepat

| Komponen | Kisaran biaya | Keterangan |
| --- | --- | --- |
| Paspor | Rp650.000–950.000 | Wajib, sisa masa berlaku minimal 6–12 bulan |
| Buku pelaut | Rp100.000–300.000 | Butuh BST dan ijazah |
| STCW Basic Safety Training (BST) | Rp1.800.000–3.500.000 | Wajib semua kru, berlaku 5 tahun |
| Security Awareness (SAT/SDSD) | Rp600.000–1.200.000 | Sesuai ISPS Code |
| Crowd & Crisis Management (CCM) | Rp750.000–1.500.000 | Untuk posisi yang berhubungan dengan penumpang |
| Medical check-up (PEME) | Rp2.500.000–4.800.000 | Di klinik yang disetujui perusahaan |
| Visa C1/D (AS) | ± Rp3.000.000 (USD 185) | Sering diganti perusahaan setelah on board |
| Visa MCV Australia | Gratis | Biaya pemerintah AUD 0 |

Total di luar kursus: **sekitar Rp9–15 juta**. Belum termasuk biaya hidup selama menunggu, transport ke klinik, dan penginapan saat tes.

## Kenapa angka ini jarang disebut

Karena pertanyaannya jarang dijawab dengan tabel. Lembaga pelatihan menjual program, bukan tagihan lengkap. Padahal calon kru butuh tahu total uang yang harus keluar sebelum memutuskan, bukan hanya biaya kelas.

Kalau kamu sedang membandingkan beberapa lembaga, tanyakan tiga hal: apakah dokumen termasuk, apakah ada biaya penempatan, dan berapa perkiraan total sampai on board. Lembaga yang jujur akan menjawab dengan angka, bukan dengan janji.

## Komponen satu per satu

### Paspor

Ini pintu pertama. Tanpa paspor, kamu tidak bisa lanjut ke tahap visa. Urus di kantor imigrasi setempat; biaya tergantung jenis dan lokasi. Pastikan masa berlakunya masih minimal 6–12 bulan saat kamu berangkat.

### Buku pelaut

Dokumen identitas pelaut yang dikeluarkan Direktorat Jenderal Perhubungan Laut. Pengajuannya bisa online, tetapi butuh BST dan ijazah sebagai syarat. Biayanya relatif kecil, tetapi prosesnya menunggu.

### STCW Basic Safety Training (BST)

Ini sertifikat keselamatan dasar yang wajib untuk semua kru, bukan hanya pelaut. Isinya antara lain personal survival techniques, fire prevention and fire fighting, elementary first aid, dan personal safety and social responsibility. Masa berlakunya 5 tahun dan harus diperpanjang.

### SAT dan CCM

SAT (Security Awareness Training) dan CCM (Crowd and Crisis Management) adalah sertifikat tambahan yang diminta untuk posisi tertentu, terutama yang berhubungan langsung dengan penumpang. Tidak semua posisi membutuhkannya sejak awal, tetapi banyak agen meminta keduanya sebagai nilai tambah.

### Medical check-up

Disebut juga PEME (Pre-Employment Medical Examination). Harus dilakukan di klinik yang disetujui perusahaan atau agen. Jangan melakukan medical di klinik sembarangan karena hasilnya bisa ditolak dan kamu harus mengulang.

### Visa

Untuk kapal yang berlayar ke Amerika, kamu butuh visa C1/D. Biayanya sekitar USD 185. Banyak perusahaan mengganti biaya ini setelah on board, jadi simpan kuitansi asli. Untuk Australia, visa MCV (Maritime Crew Visa) tidak dipungut biaya pemerintah.

## Yang sering dilupakan

- Transportasi ke klinik medical dan pusat pelatihan BST, yang bisa di luar kota.
- Penginapan selama beberapa hari saat mengurus dokumen.
- Cetak, fotokopi, dan legalisasi berkas.
- Penerjemah tersumpah untuk dokumen tertentu.
- Biaya hidup selama masa tunggu antara lolos interview dan jadwal kapal.

Pos-pos ini bisa menambah Rp1–3 juta. Karena itu sebaiknya kamu menyiapkan dana cadangan, bukan hanya dana pas-pasan.

## Cara menekan biaya tanpa mengorbankan keamanan

- Urus sendiri dokumen yang bisa diurus sendiri, seperti paspor dan buku pelaut.
- Bandingkan harga pusat pelatihan BST di kota terdekat; selisihnya bisa jutaan rupiah.
- Ikut kelas pelatihan yang menyediakan simulasi interview, supaya tidak perlu bayar kelas terpisah.
- Simpan semua kuitansi, terutama untuk visa dan medical yang mungkin diganti perusahaan.

## Yang tidak boleh kamu bayar

- **Biaya penempatan.** Agen yang sah tidak memungut biaya rekrutmen dari pelaut.
- **Jaminan lowongan.** Tidak ada jaminan resmi yang dijual. Semua seleksi melalui wawancara.
- **Kursus wajib dari pihak yang tidak jelas.** Pastikan lembaganya berizin.

Baca juga [cara memilih lembaga kursus kapal pesiar](/blog/memilih-lembaga-kursus-kapal-pesiar/) dan [biaya hidup di Kampung Inggris Pare](/blog/biaya-hidup-di-kampung-inggris-pare/).

{{cta}}

## Langkah berikutnya

Hitung total biayamu dengan [kalkulator biaya total](/kalkulator-biaya/), lalu bandingkan dengan program pelatihan yang menyiapkan kamu untuk wawancara. Di [program 12 minggu SAIL Academy Pare](/program/kapal-pesiar/), praktik departemen, bahasa Inggris layanan tamu, dan simulasi interview disiapkan sebelum kamu melamar.
', 'Biaya & Dokumen', 'wallet', '/assets/kelas-english.webp', '[{"q":"Apakah biaya dokumen sudah termasuk biaya kursus?","a":"Umumnya belum. Biaya kursus atau pelatihan hanya mencakup kelas dan praktik. Paspor, buku pelaut, BST, SAT, CCM, medical check-up, dan visa dibayar terpisah oleh calon kru. Karena itu tanyakan rinciannya sebelum membayar kursus."},{"q":"Berapa total biaya yang perlu disiapkan dari nol?","a":"Kisaran umum Rp9–15 juta di luar biaya kursus, tergantung kota, penyedia pelatihan, dan apakah visa serta medical sudah termasuk. Angka ini belum menghitung biaya hidup selama menunggu jadwal."},{"q":"Apakah biaya visa bisa diganti perusahaan?","a":"Untuk visa C1/D Amerika, banyak perusahaan kapal pesiar mengganti biaya visa setelah kamu on board, asalkan kuitansi asli disimpan. Kebijakan tiap perusahaan berbeda, jadi konfirmasi tertulis."},{"q":"Apakah ada biaya penempatan yang harus dibayar?","a":"Tidak. Agen rekrutmen yang sah tidak memungut biaya penempatan dari pelaut. Jika ada pihak yang meminta jutaan rupiah untuk ''jaminan lowongan'', itu tanda bahaya."}]', 'published', 'Biaya Asli Jadi Kru Kapal Pesiar: Rincian per Dokumen', 'Rincian biaya jadi kru kapal pesiar: paspor, buku pelaut, BST, SAT, CCM, medical, dan visa. Total Rp9–15 juta di luar biaya kursus.', '2026-12-29T08:00:00.000Z', '2026-12-29T08:00:00.000Z', '2026-12-29T08:00:00.000Z');
-- 2026-12-26: F&B Service di Kapal Pesiar: Tugas Waiter dan Cara Menyiapkan Diri
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('fb-service-kapal-pesiar', 'F&B Service di Kapal Pesiar: Tugas Waiter dan Cara Menyiapkan Diri', 'Panduan F&B Service di kapal pesiar: beda waiter dan assistant waiter, urutan melayani tamu, frasa bahasa Inggris yang dipakai, dan cara menyiapkan diri dari nol.', 'Kalau kamu membayangkan kerja di kapal pesiar sebagai waiter, bayangan itu tidak salah — tetapi urutannya sering terbalik. Waiter adalah posisi yang sudah berpengalaman. Jalur masuknya biasanya assistant waiter, dan yang membuat seseorang lolos seleksi bukan sekadar bisa membawa piring, melainkan menguasai urutan layanan dan bisa melayani tamu dalam bahasa Inggris tanpa gugup.

Artikel ini menjelaskan tugas F&B Service di kapal pesiar, perbedaan waiter dan assistant waiter, istilah yang dipakai setiap hari, dan checklist persiapan yang bisa kamu mulai sekarang.

## Apa itu F&B Service?

F&B adalah singkatan dari Food & Beverage. Departemen ini mengurus semua layanan makanan dan minuman: restoran utama, restoran spesialisasi, kafe, bar, room service, dan area buffet. Di kapal pesiar, F&B termasuk departemen terbesar karena tamu makan tiga kali sehari selama pelayaran.

Posisi yang paling sering dilamar dari Indonesia antara lain assistant waiter, waiter, bar server, dan bartender. Gambaran posisi lain di kapal bisa kamu baca di artikel [daftar posisi di kapal pesiar dan tugasnya](/blog/posisi-di-kapal-pesiar/).

## Beda waiter dan assistant waiter

**Waiter** bertanggung jawab atas satu area meja (station). Tugasnya menyambut tamu, menjelaskan menu, mengambil pesanan, memastikan makanan datang sesuai urutan, menangani permintaan khusus dan keluhan, sampai tamu selesai makan. Waiter juga diharapkan paham menu, bahan, dan pilihan minuman agar bisa memberi rekomendasi.

**Assistant waiter** mendukung waiter di station yang sama: menyiapkan meja, mengisi air minum, mengantar roti dan hidangan, membersihkan piring yang sudah selesai (clearing), dan menyiapkan meja untuk tamu berikutnya (resetting). Kedengarannya sederhana, tetapi assistant waiter yang sigap membuat layanan waiter terlihat mulus.

Sebagai gambaran syarat, lowongan waiter resmi di perusahaan pelayaran besar biasanya meminta pengalaman fine dining beberapa tahun di hotel atau restoran besar, ditambah pengalaman di kapal. Contohnya bisa dilihat pada [lowongan waiter Princess Cruises](https://princesscruises.pinpointhq.com/en/postings/a622617b-fe97-45d1-8979-fa911cf776c3). Karena itu, target yang masuk akal untuk pemula adalah assistant waiter dulu, lalu naik setelah punya catatan kerja yang baik.

## Sequence of service: urutan melayani tamu

Inti pekerjaan F&B Service adalah sequence of service, yaitu urutan layanan yang sama setiap kali, agar tidak ada langkah yang terlewat saat restoran penuh:

1. **Persiapan (mise en place).** Meja ditata sesuai standar: taplak, alat makan sesuai menu, gelas, dan napkin. Station dan side stand diisi perlengkapan cadangan.
2. **Menyambut tamu.** Tamu disapa, diarahkan ke meja, dibantu duduk, dan napkin dibukakan.
3. **Menu dan pesanan.** Menu diberikan, hidangan spesial dijelaskan, alergi atau pantangan ditanyakan, lalu pesanan dicatat dan dimasukkan ke sistem POS.
4. **Penyajian.** Hidangan disajikan sesuai urutan course, dari sisi yang benar, dan minuman diisi ulang tanpa menunggu diminta.
5. **Memantau meja.** Selama tamu makan, kamu memperhatikan gelas kosong, alat makan yang jatuh, atau tamu yang mencari perhatian.
6. **Clearing dan resetting.** Piring kosong diangkat setelah semua tamu di meja selesai, meja dibersihkan, lalu ditata ulang untuk tamu berikutnya.

Di kapal, urutan ini dijalankan dalam ritme yang cepat dan berulang setiap hari, sering kali untuk ratusan tamu dalam satu waktu makan. Ketelitian dan stamina sama pentingnya dengan keramahan.

## Istilah dan frasa bahasa Inggris yang dipakai

Bahasa Inggris F&B Service bersifat praktis. Beberapa istilah yang wajib dikenal antara lain:

| Istilah | Artinya |
| --- | --- |
| Station | Area meja yang menjadi tanggung jawab satu tim layanan |
| Mise en place | Persiapan perlengkapan sebelum layanan dimulai |
| Cover | Satu set perlengkapan makan untuk satu tamu |
| Clearing | Mengangkat piring dan gelas yang sudah selesai dipakai |
| Resetting | Menata ulang meja untuk tamu berikutnya |
| Side stand | Meja kecil tempat menyimpan perlengkapan cadangan |
| POS | Sistem kasir/pencatatan pesanan |
| Dietary requirement | Kebutuhan khusus makanan, misalnya alergi atau vegetarian |

Frasa yang dipakai ke tamu juga berpola tetap, misalnya:

- "Good evening, welcome aboard. May I show you to your table?"
- "Are there any allergies or dietary requirements I should know about?"
- "Tonight''s special is grilled salmon with lemon butter sauce."
- "How would you like your steak cooked: rare, medium, or well done?"
- "I apologize for the wait. Let me check with the kitchen right away."

Yang dinilai saat interview bukan hafalan frasa, melainkan kemampuan menjawab pertanyaan lanjutan tanpa berhenti lama. Cara melatihnya dibahas di artikel [tips lolos interview kapal pesiar](/blog/tips-lolos-interview-kapal-pesiar/).

{{cta}}

## Checklist persiapan F&B Service

Gunakan daftar ini untuk menilai kesiapanmu sebelum melamar:

- [ ] Bisa menata meja (table setup) sesuai urutan alat makan tanpa melihat contoh
- [ ] Bisa membawa tray berisi gelas dan piring dengan stabil sambil berjalan cepat
- [ ] Hafal urutan sequence of service dari menyambut sampai resetting
- [ ] Bisa menjelaskan menu sederhana dalam bahasa Inggris, termasuk bahan dan cara masaknya
- [ ] Bisa menanyakan alergi dan menangani keluhan tamu dalam bahasa Inggris
- [ ] Punya pengalaman layanan yang bisa diceritakan dengan jelas saat interview
- [ ] Dokumen dasar siap: paspor, ijazah, dan dokumen lain sesuai artikel [syarat kerja di kapal pesiar](/blog/syarat-kerja-di-kapal-pesiar/)
- [ ] Siap bekerja berdiri dan berjalan lama, termasuk jadwal kerja yang padat

Kalau sebagian besar belum tercentang, itu wajar untuk pemula. Yang penting adalah tahu urutan latihannya: standar layanan dulu, bahasa Inggris percakapan layanan menyusul sambil praktik, baru kemudian interview dan dokumen.

## Cara menyiapkan diri di SAIL Academy Pare

Di [SAIL Academy Pare — Pelatihan Hospitality & Kapal Pesiar](/tentang/), F&B Service adalah salah satu dari dua jalur [program utama 12 minggu](/program/food-beverage/), maksimal 12 peserta. Peserta berlatih table setup, table manner, tray service, sequence of service, menjelaskan menu dan alergi, serta percakapan layanan tamu dalam bahasa Inggris, ditutup simulasi Marlins dan mock interview. Setelah lulus penilaian akhir kelas, peserta dibantu menyiapkan lamaran OJT hotel dan lamaran kerja. Penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, jadi tidak dijanjikan sebagai bagian pasti program.

Biaya program Rp9.990.000 dibayar bertahap dan untuk program offline di Pare sudah termasuk camp, modul, dan sertifikat fisik; makan peserta individu bisa ditambah bila diminta, sedangkan dokumen pelaut, medikal, dan visa belum termasuk. Rinciannya ada di halaman [biaya program](/biaya/). Keputusan diterima kerja tetap mengikuti seleksi perusahaan, dan tidak ada biaya penempatan.

Kalau kamu belum yakin jalur F&B cocok untukmu, mulai dari [cek kelayakan 1 menit](/pendaftaran/) atau tanya admin lewat WhatsApp. Ceritakan pendidikan dan pengalamanmu, nanti dibantu pilihkan jalurnya.
', 'F&B Service', 'utensils', '/assets/fb-service.webp', '[{"q":"Apakah pemula bisa langsung melamar waiter di kapal pesiar?","a":"Umumnya tidak langsung. Posisi waiter biasanya meminta pengalaman restoran atau hotel beberapa tahun, sedangkan assistant waiter adalah jalur masuk yang lebih realistis untuk pemula yang sudah punya dasar layanan dan bahasa Inggris. Syarat pastinya berbeda tiap perusahaan dan lowongan, jadi selalu baca deskripsi lowongan resminya."},{"q":"Bahasa Inggris seperti apa yang dibutuhkan F&B Service?","a":"Bukan bahasa Inggris akademik, melainkan percakapan layanan: menyambut tamu, menjelaskan menu dan bahan makanan, menanyakan alergi, menangani keluhan, dan berkomunikasi dengan rekan satu tim. Kamu harus bisa melakukannya tanpa membaca teks, karena tamu menunggu di depanmu."},{"q":"Apakah pengalaman di kafe atau warung makan dihitung?","a":"Pengalaman melayani pelanggan tetap berguna sebagai dasar, terutama soal kecepatan dan sikap. Tetapi standar restoran hotel dan kapal pesiar lebih rinci: table setup, urutan penyajian, dan pengetahuan menu. Pengalaman kafe perlu dilengkapi latihan standar tersebut agar siap dinilai saat seleksi."},{"q":"Berapa lama persiapan sebelum melamar posisi F&B?","a":"Tergantung titik awalmu. Yang dinilai perusahaan adalah pengalaman layanan yang bisa dibuktikan, bahasa Inggris percakapan, dan kesiapan dokumen. Di SAIL Academy Pare, jalur F&B Service dilatih dalam program 12 minggu; setelah lulus penilaian, peserta dibantu menyiapkan lamaran OJT hotel, yang penempatannya mengikuti ketersediaan dan kesepakatan tertulis dengan hotel."}]', 'published', 'F&B Service Kapal Pesiar: Tugas Waiter & Persiapannya', 'Apa tugas waiter dan assistant waiter di kapal pesiar? Kenali sequence of service, istilah bahasa Inggris restoran, syarat pengalaman, dan checklist persiapannya.', '2026-12-26T08:00:00.000Z', '2026-12-26T08:00:00.000Z', '2026-12-26T08:00:00.000Z');
-- 2026-12-16: Cara Memilih Lembaga Kursus Kapal Pesiar yang Terpercaya
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('memilih-lembaga-kursus-kapal-pesiar', 'Cara Memilih Lembaga Kursus Kapal Pesiar yang Terpercaya', 'Panduan memilih lembaga kursus kapal pesiar: dokumen legalitas yang dicek, pertanyaan yang wajib diajukan, dan ciri-ciri lembaga yang perlu diwaspadai.', 'Mencari lembaga kursus kapal pesiar di internet bisa membingungkan. Banyak iklan menjanjikan "dijamin berangkat", "langsung kerja", atau "biaya murah". Di bidang ini juga ada penipuan yang memanfaatkan keinginan orang bekerja di luar negeri.

Sebelum mendaftar dan membayar, cek hal-hal berikut ini.

## 1. Cek legalitas lembaga

Lembaga kursus dan pelatihan (LKP) yang resmi memiliki:

- **NIB (Nomor Induk Berusaha)** dari sistem OSS.
- **Izin operasional** dari Dinas Pendidikan atau dinas penanaman modal setempat.
- Alamat kantor yang jelas dan bisa dikunjungi.

Jangan ragu meminta nomor izin atau datang langsung ke lokasi. Lembaga yang beroperasi resmi akan menunjukkan legalitasnya.

## 2. Pastikan kurikulumnya jelas

Tanyakan materi apa yang dipelajari, berapa durasinya, dan bagaimana porsi teori versus praktik. Kurikulum kelas kapal pesiar biasanya mencakup:

- Bahasa Inggris hospitality dan simulasi percakapan tamu.
- Keterampilan teknis: housekeeping, food & beverage, atau front office.
- Grooming dan etika.
- Penyusunan CV dan latihan interview.
- Penjelasan alur dokumen dan rekrutmen.

## 3. Cek siapa pengajarnya

Cari tahu siapa yang mengajar dan apa pengalaman mereka di industri perhotelan atau kapal pesiar. Lembaga yang terbuka biasanya mencantumkan profil pengajar atau setidaknya menjelaskan pengalaman timnya saat kamu bertanya.

## 4. Minta rincian biaya secara tertulis

Minta rincian tertulis tentang yang sudah termasuk dan yang belum. Untuk kelas offline, tanyakan apakah camp/asrama, modul, dan sertifikat fisik sudah termasuk. Untuk kelas online, tanyakan apakah yang diberikan e-sertifikat saja atau sertifikat fisik (hard certificate) juga bisa diminta, dan siapa yang menanggung ongkos kirimnya. Waspadai biaya yang tiba-tiba bertambah setelah kamu membayar pendaftaran.

## 5. Waspadai janji "dijamin kerja"

Dijanjikan jaminan kerja? Tanyakan syarat dan proses seleksinya secara tertulis.

Ini tanda bahaya yang paling jelas. Keputusan merekrut ada di tangan perusahaan pelayaran. Lembaga pelatihan hanya bisa melatih dan membimbing seleksi; mereka tidak bisa menjamin kamu diterima. Jika ada lembaga yang menjanjikan "dijamin berangkat" dengan biaya puluhan juta rupiah, sebaiknya hindari.

## 6. Cek apakah lembaga adalah agen penempatan resmi

Perhatikan perannya. LKP berfokus pada pelatihan. Penempatan kerja ke luar negeri dilakukan oleh agen penempatan atau agen crewing yang memiliki izin resmi. Jangan mencampuradukkan keduanya, dan pastikan pihak yang menjanjikan penempatan memang punya izin.

## 7. Tanyakan rekam jejak dengan jujur

Untuk lembaga baru, wajar jika belum ada alumni. Cek apakah klaimnya sesuai kenyataan dan apakah status programnya dijelaskan terbuka. Lembaga baru tetap bisa dipilih selama kurikulum, pengajar, dan biayanya jelas.

## 8. Kunjungi lokasinya

Kalau bisa, datang ke lokasi. Lihat ruang kelas dan fasilitas praktiknya, lalu tanya langsung ke instruktur dan staf. Itu lebih jelas daripada hanya membaca brosur.

{{cta}}

## Ciri lembaga yang perlu diwaspadai

- Menjanjikan "dijamin kerja" atau "langsung berangkat" tanpa proses seleksi yang jelas.
- Meminta pembayaran besar di muka tanpa rincian tertulis.
- Tidak bisa menunjukkan izin atau alamat kantor yang jelas.
- Testimoni hanya berupa tangkapan layar tanpa identitas yang bisa diverifikasi.
- Menekan kamu untuk segera membayar dengan alasan kuota terbatas.

## Pertanyaan yang wajib diajukan saat survei

1. Apakah lembaga punya NIB dan izin operasional? Boleh lihat salinannya?
2. Berapa lama durasi pelatihan dan apa saja materi yang dipelajari?
3. Siapa yang mengajar dan bagaimana pengalaman industri mereka?
4. Apa saja yang tercakup dalam biaya kursus? Sertifikatnya fisik atau e-sertifikat, dan siapa yang menanggung ongkos kirimnya bila kelasnya online?
5. Apakah ada bimbingan interview dan perbaikan CV?
6. Bagaimana lembaga membantu peserta memahami dokumen pelaut?
7. Apakah lembaga menyediakan paket akomodasi?

Jika sebuah lembaga mengklaim bisa menerbitkan sertifikat kompetensi resmi, verifikasi skema dan lembaga sertifikasinya di [BNSP](https://bnsp.go.id/). Untuk informasi pembinaan kursus dan pelatihan kerja, rujukannya ada di [Kemnaker](https://kemnaker.go.id/).

## Penutup

Harga murah dan janji manis tidak cukup. Pilih lembaga yang informasinya jelas, tertulis, dan bisa kamu cek sendiri.

Di [SAIL Academy Pare](/tentang/), program, biaya, dan lokasi kami tulis di situs ini. Kalau masih ada yang belum jelas, [hubungi admin](/kontak/) lewat WhatsApp dan tanya dulu sebelum mendaftar.
', 'Info Kursus', 'shield', '/assets/housekeeping.webp', '[{"q":"Apa yang harus dicek sebelum mendaftar lembaga kursus kapal pesiar?","a":"Cek lima hal ini: legalitas lembaga (NIB dan izin operasional LKP), kurikulum dan durasi, siapa pengajarnya, rincian biaya tertulis, dan apakah klaim penyaluran kerjanya jelas dasarnya. Kunjungi lokasinya kalau bisa."},{"q":"Apakah lembaga kursus boleh menjanjikan ''dijamin kerja''?","a":"Sebaiknya berhati-hati. Keputusan penerimaan kerja ada di tangan perusahaan pelayaran. Lembaga pelatihan hanya bisa melatih keterampilan dan membimbing proses seleksi; mereka tidak bisa menjamin kamu diterima bekerja."},{"q":"Apakah LKP wajib punya izin?","a":"Ya. Lembaga kursus dan pelatihan yang beroperasi resmi memiliki NIB dan izin operasional dari dinas terkait. Kamu bisa meminta salinan dokumen atau menanyakan nomornya langsung saat berkunjung."}]', 'published', 'Cara Memilih Lembaga Kursus Kapal Pesiar yang Terpercaya', 'Bingung memilih lembaga kursus kapal pesiar? Cek legalitas, kurikulum, biaya, dan klaim penyaluran kerja. Panduan lengkap plus daftar ciri lembaga bermasalah.', '2026-12-16T08:00:00.000Z', '2026-12-16T08:00:00.000Z', '2026-12-26T08:00:00.000Z');
-- 2026-12-10: Biaya Hidup di Kampung Inggris Pare: Estimasi & Tips Hemat
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('biaya-hidup-di-kampung-inggris-pare', 'Biaya Hidup di Kampung Inggris Pare: Estimasi & Tips Hemat', 'Berapa biaya hidup di Kampung Inggris Pare per bulan? Rincian kost, makan, transport, laundry, dan tips hemat sebelum memutuskan kursus di Pare.', 'Di Kampung Inggris Pare, Kabupaten Kediri, ada banyak kursus bahasa Inggris dengan biaya lebih rendah dibanding kota besar. Pelajar dan pekerja dari berbagai daerah datang untuk kursus beberapa minggu sampai beberapa bulan.

Kalau kamu berencana kursus di Pare, termasuk program perhotelan atau kapal pesiar, hitung dulu **biaya hidup di Kampung Inggris Pare** agar anggaranmu tidak kurang.

Berikut perkiraan biaya hidup per bulan. Angkanya adalah kisaran yang umum ditemui dan bisa berbeda tergantung tempat tinggal dan gaya hidupmu.

## Rincian perkiraan biaya hidup per bulan

| Komponen | Kisaran hemat | Kisaran sedang | Catatan |
| --- | --- | --- | --- |
| Kost / asrama | Rp400 – 700 ribu | Rp700 ribu – 1,5 juta | Tergantung fasilitas dan jumlah penghuni |
| Makan | Rp450 – 600 ribu | Rp600 ribu – 900 ribu | Sekitar Rp15–30 ribu per kali makan |
| Laundry | Rp0 – 60 ribu | Rp60 – 120 ribu | Cuci sendiri bisa lebih hemat |
| Transport | Rp0 – 50 ribu | Rp50 – 150 ribu | Jalan kaki, sepeda, atau ojek |
| Pulsa & internet | Rp50 – 100 ribu | Rp50 – 100 ribu | Paket data bulanan |
| Kebutuhan lain | Rp100 – 200 ribu | Rp200 – 400 ribu | Alat tulis, ATK, rekreasi kecil |
| **Perkiraan total** | **Rp1,2 – 1,8 juta** | **Rp1,8 – 3 juta** | Belum termasuk biaya kursus |

> **Catatan:** angka di atas adalah perkiraan, bukan tarif resmi. Harga dapat berbeda setiap tahun dan tergantung lokasi serta fasilitas yang dipilih. Selalu tanyakan rincian langsung sebelum membayar.

## 1. Kost atau asrama

Ini komponen terbesar. Di kawasan Kampung Inggris, banyak rumah warga yang disewakan sebagai kamar kost atau asrama belajar. Pilihanmu akan sangat mempengaruhi total biaya:

- **Kamar sharing** (2–4 orang) dengan kamar mandi luar: paling murah, cocok untuk menghemat.
- **Kamar mandi dalam** atau fasilitas AC: lebih nyaman, harga naik.
- **Asrama lembaga kursus:** praktis karena dekat dengan kelas dan kadang sudah termasuk fasilitas belajar, tetapi tanyakan apa saja yang termasuk.

Sebelum membayar, tanyakan: apakah harga sudah termasuk listrik dan air, berapa orang per kamar, apakah ada jam malam, dan bagaimana kebijakan jika pulang lebih cepat.

## 2. Makan

Warung dan rumah makan di sekitar Pare banyak tersedia dengan harga terjangkau. Memasak sendiri di dapur bersama bisa lebih hemat lagi, meskipun tidak semua kost menyediakan dapur. Anggarkan sekitar Rp15–30 ribu per kali makan, atau Rp450–900 ribu per bulan.

## 3. Transportasi

Di Kampung Inggris, banyak tempat bisa ditempuh dengan berjalan kaki atau bersepeda. Jika jarak kost ke tempat kursus cukup jauh, ojek langganan atau sewa sepeda bulanan bisa menjadi pilihan. Anggaran Rp50–150 ribu per bulan umumnya cukup.

## 4. Laundry, pulsa, dan kebutuhan lain

Laundry kiloan tersedia di banyak titik dengan tarif terjangkau. Untuk pulsa dan internet, paket data bulanan sekitar Rp50–100 ribu sudah memadai. Sisihkan juga anggaran kecil untuk fotokopi materi, alat tulis, dan rekreasi.

## Tips hemat kursus di Pare

- **Pilih durasi yang realistis.** Kursus 1–2 bulan dengan fokus jelas sering lebih efektif daripada tinggal lama tanpa target.
- **Masak atau makan di warung langganan.** Bisa menghemat Rp200–300 ribu per bulan.
- **Cari teman sekamar.** Biaya kost turun signifikan dibanding kamar sendiri.
- **Pastikan fasilitas camp.** Untuk program offline SAIL di Pare, camp, modul, dan sertifikat fisik sudah termasuk. Tanyakan aturan camp dan biaya makan tambahan bila kamu ingin memintanya.
- **Buat anggaran tertulis** sebelum berangkat dan siapkan dana darurat minimal 20%.

## Berapa total dana yang perlu disiapkan?

Untuk program utama 12 minggu SAIL yang offline di Pare, camp, modul, dan sertifikat fisik sudah termasuk biaya program Rp9.990.000 yang dibayar bertahap. Siapkan anggaran makan, transport, laundry, dan kebutuhan pribadi. Makan bisa ditambah bila diminta, dengan biaya dan ketentuan yang dikonfirmasi tertulis. Jangan lupa ongkos dari kota asal ke Pare.

Untuk melihat program yang tersedia beserta komponen biayanya, kunjungi halaman [biaya kursus](/biaya/) atau [program pelatihan](/program/).
', 'Info Kampung Inggris', 'mapPin', '/assets/kelas-english.webp', '[{"q":"Berapa biaya kost di Kampung Inggris Pare per bulan?","a":"Kisaran umumnya Rp400 ribu–1,5 juta per bulan, tergantung kamar mandi dalam atau luar, jumlah penghuni, fasilitas, dan lokasi. Kamar sharing dengan fasilitas sederhana ada di kisaran bawah, sedangkan kamar mandi dalam dan fasilitas lengkap di kisaran atas."},{"q":"Apakah biaya hidup sudah termasuk biaya kursus?","a":"Untuk program offline SAIL Academy Pare di Pare, camp, modul, dan sertifikat fisik sudah termasuk biaya program. Makan peserta individu belum termasuk, tetapi bisa ditambah bila diminta dengan biaya dan ketentuan yang dikonfirmasi tertulis. Transport dan laundry disiapkan sendiri."},{"q":"Berapa total uang yang perlu disiapkan untuk kursus 1 bulan di Pare?","a":"Sebagai gambaran, biaya hidup sekitar Rp1,2–2,5 juta per bulan ditambah biaya kursus sesuai program yang dipilih. Siapkan dana cadangan untuk kebutuhan tak terduga."}]', 'published', 'Biaya Hidup di Kampung Inggris Pare: Estimasi per Bulan', 'Estimasi biaya hidup di Kampung Inggris Pare: kost, makan, transport, laundry, dan kebutuhan belajar. Plus tips hemat untuk pelajar kursus.', '2026-12-10T08:00:00.000Z', '2026-12-10T08:00:00.000Z', '2026-12-20T08:00:00.000Z');
-- 2026-12-05: Prospek Kerja Perhotelan & Jenjang Kariernya untuk Lulusan SMA/SMK
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('prospek-kerja-perhotelan', 'Prospek Kerja Perhotelan & Jenjang Kariernya untuk Lulusan SMA/SMK', 'Mau kerja di hotel? Lihat prospek kerja perhotelan, posisi yang bisa dimasuki pemula, jalur karier dari staf ke manajer, dan keterampilan yang paling dicari.', 'Hotel, resort, restoran, apartemen servis, dan kapal pesiar membutuhkan banyak staf layanan. Sebagian posisinya bisa dilamar lulusan SMA/SMK yang belum punya pengalaman kerja.

Artikel ini membahas prospek kerja perhotelan, posisi apa saja yang tersedia, berapa kisaran gajinya, dan bagaimana jenjang kariernya.

## Peluang kerja di perhotelan

- **Banyak posisi untuk pemula.** Hampir setiap departemen hotel punya posisi entry-level: housekeeping, F&B, front office, dapur, laundry.
- **Jenjang karier jelas.** Dari staf, senior, supervisor, asisten manajer, hingga manajer departemen.
- **Keterampilan layanan tamu terpakai di tempat lain.** Misalnya di kapal pesiar, rumah sakit, dan maskapai.
- **Peluang ke luar negeri.** Setelah punya pengalaman, kamu bisa melamar ke hotel di luar negeri atau kapal pesiar.

## Posisi entry-level yang bisa dilamar

| Posisi | Departemen | Tugas singkat |
| --- | --- | --- |
| Front Office / Receptionist | Front Office | Check-in, check-out, informasi tamu |
| Housekeeping Attendant | Housekeeping | Membersihkan dan merawat kamar |
| Waiter / Waitress | Food & Beverage | Melayani tamu di restoran |
| Commis / Kitchen Assistant | Dapur | Membantu persiapan dan penyajian makanan |
| Bellboy / Concierge | Front Office | Membantu bagasi dan kebutuhan tamu |
| Laundry Attendant | Laundry | Mengelola linen dan seragam |
| Host / Hostess | Food & Beverage | Menyambut tamu dan mengatur tempat duduk |

## Jenjang karier di hotel

### Jalur housekeeping

Housekeeping Attendant → Senior Room Attendant → Floor Supervisor → Housekeeping Manager → Executive Housekeeper.

### Jalur food & beverage

Waiter/Assistant Waiter → Waiter → Head Waiter / Captain → Restaurant Supervisor → Assistant Restaurant Manager → F&B Manager.

### Jalur front office

Receptionist → Guest Service Agent → Front Office Supervisor → Assistant Front Office Manager → Front Office Manager.

### Jalur dapur

Commis → Cook → Chef de Partie → Sous Chef → Executive Chef.

## Kisaran gaji di Indonesia

Angka berikut adalah perkiraan umum, bukan patokan pasti. Gaji di hotel bintang lima di Jakarta atau Bali bisa jauh di atas hotel lokal di kota kecil, dan beberapa hotel memberi uang layanan tambahan.

| Jenjang | Kisaran per bulan (Rp) |
| --- | --- |
| Staf entry-level | 2,5 – 4,5 juta |
| Senior staf / team leader | 4 – 6 juta |
| Supervisor | 4,5 – 7 juta |
| Asisten manajer | 7 – 10 juta |
| Manajer departemen | 10 – 20 juta |

Jika kamu ingin penghasilan lebih tinggi dengan pengalaman yang sama, jalur kapal pesiar membayar gaji dalam dolar AS. Lihat [kisaran gaji crew kapal pesiar](/blog/gaji-crew-kapal-pesiar/) untuk perbandingannya.

## Keterampilan yang paling dicari

1. **Bahasa Inggris komunikatif.** Ini yang membedakan kandidat untuk hotel berbintang dan tamu asing.
2. **Standar layanan.** Memahami urutan pelayanan, kebersihan, dan etika tamu.
3. **Komunikasi dan empati.** Mampu mendengarkan keluhan tamu dan menindaklanjutinya.
4. **Grooming dan disiplin waktu.** Penampilan dan ketepatan waktu adalah bagian dari penilaian kerja.
5. **Kemampuan kerja tim.** Hotel beroperasi 24 jam dengan shift yang saling bergantian.

## Sertifikasi yang relevan

Sertifikat kompetensi berbasis SKKNI bisa membantu saat melamar. Sertifikasi ini diambil melalui LSP yang berizin BNSP, dengan skema seperti front office, housekeeping, food & beverage service, dan food product/kitchen. Sertifikat tidak menggantikan pengalaman, tetapi menunjukkan kompetensimu sesuai standar SKKNI.

## Tips saat melamar kerja hotel

- Buat CV satu halaman yang fokus pada pengalaman layanan, pelatihan, dan kemampuan bahasa Inggris.
- Mulai dari posisi entry-level dan bekerja dengan baik agar berpeluang naik posisi.
- Manfaatkan magang atau kerja paruh waktu di restoran dan kafe sebagai pengalaman awal.
- Latih bahasa Inggris setiap hari. Tiga puluh menit yang konsisten lebih baik daripada belajar seminggu sekali.

{{cta}}

## Mulai dari mana?

Kalau belum punya pengalaman, pelatihan perhotelan bisa membantumu menyiapkan dasar kerjanya. Di [SAIL Academy Pare](/program/kapal-pesiar/), program utama 12 minggu melatih jalur F&B Service atau Housekeeping, bahasa Inggris layanan tamu, dan interview. Tanya admin dulu lewat WhatsApp untuk cek apakah programnya cocok; konsultasi awal belum berbayar.
', 'Karier Perhotelan', 'hotel', '/assets/front-office.webp', '[{"q":"Apa prospek kerja lulusan kursus perhotelan?","a":"Lulusan bisa bekerja di hotel, resort, restoran, kafe, apartemen servis, kapal pesiar, hingga perusahaan yang punya layanan tamu seperti rumah sakit dan kantor. Posisi entry-level yang paling umum: resepsionis, housekeeping, waiter, dan kitchen assistant."},{"q":"Berapa gaji staf hotel di Indonesia?","a":"Kisaran gaji staf entry-level hotel di Indonesia umumnya Rp2,5–4,5 juta per bulan, ditambah uang layanan di beberapa hotel. Supervisor sekitar Rp4,5–7 juta, asisten manajer Rp7–10 juta, dan manajer Rp10 juta ke atas. Angka ini sangat bervariasi tergantung kota, bintang hotel, dan pengalaman."},{"q":"Apakah perlu sertifikat kompetensi untuk kerja di hotel?","a":"Tidak selalu wajib, tetapi sertifikat kompetensi berbasis SKKNI seperti front office, housekeeping, F&B service, atau food product memberi nilai tambah saat seleksi dan menjadi syarat di beberapa perusahaan. Sertifikat ini diterbitkan melalui LSP yang berizin BNSP."},{"q":"Berapa lama jenjang dari staf sampai manajer?","a":"Umumnya 5–10 tahun bagi yang konsisten berprestasi, tergantung ukuran hotel dan kemauan mengambil tanggung jawab. Jalur yang umum: staf → senior staf → supervisor → asisten manajer → manajer departemen."}]', 'published', 'Prospek Kerja Perhotelan & Jenjang Karier (Lengkap)', 'Prospek kerja perhotelan untuk lulusan SMA/SMK: posisi entry-level, jenjang karier, kisaran gaji, keterampilan yang dicari, dan sertifikasi yang relevan.', '2026-12-05T08:00:00.000Z', '2026-12-05T08:00:00.000Z', '2026-12-15T08:00:00.000Z');
-- 2026-12-01: Tips Lolos Interview Kapal Pesiar untuk Pemula
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('tips-lolos-interview-kapal-pesiar', 'Tips Lolos Interview Kapal Pesiar untuk Pemula', 'Panduan menghadapi interview kapal pesiar: apa yang dinilai penguji, pertanyaan umum dalam bahasa Inggris, latihan tes praktik, dan tips penampilan.', 'Banyak pelamar keterampilannya cukup, tetapi gugur di interview karena bahasa Inggrisnya kaku, jawabannya terlalu singkat, atau terlihat kurang percaya diri.

Interview kapal pesiar bisa dilatih. Penguji mencari kandidat yang **komunikatif, ramah, bisa bekerja dalam tim, dan siap tinggal di kapal selama kontrak**.

## Yang dinilai penguji

- **Kemampuan bahasa Inggris**: seberapa jelas kamu memahami pertanyaan dan menjawabnya.
- **Sikap dan keramahan**: senyum, kontak mata, energi, dan kesopanan.
- **Kesiapan kerja**: pemahaman tentang jam kerja panjang, kontrak berbulan-bulan, dan hidup jauh dari keluarga.
- **Keterampilan teknis**: sesuai departemen, misalnya housekeeping, F&B, galley, atau front office.
- **Stabilitas**: apakah kamu serius dan tidak akan berhenti di tengah kontrak.

## Format seleksi yang umum

1. **Seleksi berkas**: CV dan dokumen.
2. **Wawancara awal**: bisa melalui telepon atau video call dengan agen atau perusahaan.
3. **Wawancara panel**: satu atau beberapa penguji, biasanya dalam bahasa Inggris.
4. **Tes praktik**: untuk posisi tertentu.
5. **Pengumuman dan medical check-up.**

## Pertanyaan yang sering muncul (dan cara menjawabnya)

### "Tell me about yourself."

Jangan menceritakan seluruh riwayat hidup. Sebutkan nama, latar belakang pendidikan, pengalaman atau pelatihan yang relevan, dan posisi yang dilamar. Contoh kerangka: *"My name is …, I graduated from SMK …, I have experience working at a restaurant for one year, and I have taken hospitality training. I am applying for the waiter position because I enjoy serving guests."*

### "Why do you want to work on a cruise ship?"

Sampaikan alasan yang jelas, misalnya ingin membangun karier di hospitality, memperbaiki bahasa Inggris, dan terbiasa bekerja dalam tim dari berbagai negara. Hindari jawaban "ingin jalan-jalan gratis" atau "gaji besar".

### "Do you have any experience?"

Jika belum punya pengalaman formal, sebutkan pengalaman yang relevan: membantu di warung keluarga, kegiatan organisasi, magang, atau pelatihan. Jelaskan apa yang kamu pelajari dari situ.

### "Are you ready to work long hours and be away from your family for months?"

Jawab dengan jujur dan tegas. Penguji ingin memastikan kamu paham konsekuensinya. Sampaikan bahwa kamu sudah mendiskusikannya dengan keluarga dan siap menjalani kontrak.

### "How do you handle a difficult guest?"

Gunakan pola **Situasi, Tindakan, Hasil**. Contoh: mendengarkan keluhan tanpa memotong, meminta maaf atas ketidaknyamanan, memberi jalan keluar sesuai kewenanganmu, dan melaporkan ke supervisor jika perlu.

### Pertanyaan teknis sesuai departemen

- Housekeeping: urutan membersihkan kamar, cara merapikan tempat tidur, bahan kimia yang dipakai.
- F&B: urutan pelayanan, table setting, cara membawa tray.
- Front office: prosedur check-in, menangani reservasi yang bentrok.
- Galley: higiene, penyimpanan bahan, kerja tim di dapur.

## Latih tes praktik sederhana

Untuk posisi housekeeping dan F&B, latihan praktik di rumah sangat membantu: merapikan tempat tidur dengan cepat dan rapi, melipat serbet, mengatur meja, dan membawa tray berisi gelas tanpa tumpah. Kamu tidak harus sempurna. Penguji menilai ketelitian dan sikap.

## Penampilan dan bahasa tubuh

- Kenakan pakaian rapi dan sopan: kemeja, celana bahan, sepatu bersih. Hindari aksesori berlebihan.
- Rambut tertata, kuku bersih, dan jangan memakai parfum yang menyengat.
- Duduk tegak, tersenyum, dan tatap penguji saat berbicara.
- Jangan mengunyah permen atau melihat ponsel.

{{cta}}

## Kesalahan yang sering membuat gugur

- Menjawab dengan satu kata atau kalimat yang terlalu pendek.
- Tidak bisa memperkenalkan diri dalam bahasa Inggris.
- Terlihat ragu saat ditanya kesiapan kerja jauh dari keluarga.
- Mengklaim pengalaman yang tidak dimiliki, lalu gagal saat ditanya detail.
- Datang terlambat atau tidak membawa dokumen yang diminta.

## Checklist persiapan interview

- [ ] Perkenalan diri dalam bahasa Inggris (30–60 detik) sudah dilatih.
- [ ] Tahu posisi yang dilamar dan tugas utamanya.
- [ ] Bisa menjelaskan pengalaman atau pelatihan yang relevan.
- [ ] Sudah berlatih menjawab pertanyaan tentang kesiapan kerja di kapal.
- [ ] Sudah simulasi interview dengan teman atau instruktur.
- [ ] Dokumen dan foto siap.
- [ ] Paham rute, transportasi, dan waktu interview.

## Latihan interview di SAIL Academy Pare

Di [program utama 12 minggu](/program/kapal-pesiar/) dan [Marlins & Interview Sprint](/program/bahasa-inggris-hospitality/), peserta berlatih simulasi interview bahasa Inggris dan memperbaiki CV. Kalau kamu sering grogi saat interview, latihan berulang seperti ini membantu. Konsultasi awalnya belum berbayar. Untuk gambaran lengkap prosesnya, baca [cara jadi crew kapal pesiar](/blog/cara-jadi-crew-kapal-pesiar/).
', 'Karier Kapal Pesiar', 'message', '/assets/simulasi-interview.webp', '[{"q":"Apakah interview kapal pesiar menggunakan bahasa Inggris?","a":"Umumnya ya, setidaknya sebagian. Penguji ingin mendengar kemampuan komunikasimu secara langsung. Siapkan perkenalan diri, alasan melamar, dan cerita pengalaman kerja dalam bahasa Inggris sederhana yang lancar."},{"q":"Apa saja yang ditanyakan saat interview kapal pesiar?","a":"Pertanyaan umum meliputi perkenalan diri, alasan ingin bekerja di kapal pesiar, pengalaman kerja atau pelatihan, kemampuan bekerja dalam tim, kesiapan jauh dari keluarga selama berbulan-bulan, dan pertanyaan teknis sesuai departemen yang dilamar."},{"q":"Apakah ada tes praktik saat seleksi?","a":"Untuk posisi tertentu, terutama housekeeping dan F&B, penguji kadang meminta demonstrasi sederhana seperti merapikan tempat tidur, melipat serbet, atau membawa tray. Latihan rutin membuat kamu lebih tenang."},{"q":"Berapa kali saya boleh melamar jika gagal?","a":"Tidak ada batas resmi. Banyak crew lolos setelah percobaan kedua atau ketiga. Evaluasi bagian yang kurang, biasanya bahasa Inggris atau pengalaman, lalu lamar lagi setelah ada perbaikan."}]', 'published', 'Tips Lolos Interview Kapal Pesiar: Pertanyaan & Jawaban', 'Persiapan interview kapal pesiar: format seleksi, pertanyaan yang sering muncul, contoh jawaban, tes praktik, dan kesalahan yang membuat gugur.', '2026-12-01T08:00:00.000Z', '2026-12-01T08:00:00.000Z', '2026-12-19T08:00:00.000Z');
-- 2026-11-26: Daftar Posisi di Kapal Pesiar dan Tugasnya (Lengkap)
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('posisi-di-kapal-pesiar', 'Daftar Posisi di Kapal Pesiar dan Tugasnya (Lengkap)', 'Panduan memilih posisi di kapal pesiar: daftar departemen, posisi entry-level, tugas harian, dan cara menentukan posisi yang cocok dengan latar belakangmu.', 'Kapal pesiar pada dasarnya hotel besar yang beroperasi di laut. Di dalamnya ada restoran, kafe, bar, laundry, spa, toko, sampai ruang mesin. Posisi kerjanya banyak, dan tidak semuanya membutuhkan latar belakang pelayaran.

Untuk lulusan SMA/SMK, posisi yang paling banyak tersedia ada di **departemen hotel**. Artikel ini menjelaskan departemen dan posisi tersebut, tugasnya, dan cara memilih yang sesuai dengan pengalamanmu.

## Departemen utama di kapal pesiar

### Hotel Operations (departemen terbesar)

Departemen ini mengurus layanan tamu selama di kapal. Di dalamnya ada beberapa sub-departemen:

- **Housekeeping**: kabin tamu, koridor, area publik, dan laundry.
- **Food & Beverage (F&B)**: restoran, bar, room service, dan banquet.
- **Galley**: dapur utama dan dapur spesialis.
- **Front Office / Guest Services**: resepsionis kapal, informasi, dan penanganan keluhan.
- **Laundry**: linen, seragam kru, dan kebutuhan operasional.

### Entertainment & Activities

Mengurus hiburan: pertunjukan panggung, aktivitas harian tamu, klub anak, dan olahraga. Posisi seperti cruise staff, youth counselor, dan activity host biasanya membutuhkan pengalaman dan keberanian tampil serta berbicara di depan tamu.

### Spa, Fitness & Retail

Spa therapist, penata rambut, instruktur kebugaran, dan staf toko. Banyak posisi di sini bekerja sama dengan operator pihak ketiga dan membutuhkan sertifikasi khusus.

### Deck & Engine (teknis)

Navigasi dan mesin kapal. Posisinya membutuhkan pendidikan pelayaran dan sertifikat kompetensi. Untuk lulusan SMA yang tertarik, jalurnya melalui pelatihan pelaut dan sertifikasi STCW.

### Medical & Security

Perawat, dokter kapal, dan petugas keamanan. Membutuhkan kualifikasi profesi masing-masing.

## Posisi entry-level yang bisa dilamar pemula

Entry-level artinya posisi awal di departemen, bukan otomatis tanpa pengalaman. Sebagian perusahaan menerima pemula untuk utility, tetapi posisi assistant steward dan assistant waiter sering tetap meminta pengalaman hotel atau restoran. Tabel berikut membantu memilih target, lalu syarat pastinya tetap mengikuti lowongan resmi.

| Posisi | Departemen | Tugas utama | Cocok untuk |
| --- | --- | --- | --- |
| Housekeeping Utility | Housekeeping | Membantu kebersihan area publik, koridor, dan gudang | Pemula, teliti, bugar |
| Cabin Steward / Assistant Steward | Housekeeping | Membersihkan dan merapikan kabin tamu | Pemula, suka kerapian |
| Laundry Attendant | Laundry | Mencuci, mengeringkan, menyetrika linen dan seragam | Pemula, teliti |
| Galley Utility | Galley | Membantu kebersihan dapur, cuci peralatan, persiapan bahan | Pemula, tahan tekanan |
| Commis Cook / Assistant Cook | Galley | Membantu memasak dan plating sesuai arahan | Punya dasar memasak |
| Assistant Waiter | F&B | Mendukung waiter, mengisi air, mengantar makanan | Komunikatif |
| Waiter | F&B | Melayani tamu, mengambil pesanan, menjelaskan menu | Komunikatif, pengalaman F&B |
| Bartender | F&B | Meracik dan menyajikan minuman, melayani tamu di bar | Pengalaman bar |
| Guest Services / Receptionist | Front Office | Check-in tamu, informasi, penanganan keluhan | Komunikatif, bahasa Inggris baik |
| Cruise Staff | Entertainment | Mengkoordinasi aktivitas dan hiburan tamu | Percaya diri, energik |

## Tugas beberapa posisi populer

### Cabin Steward

Setiap hari membersihkan kabin tamu: merapikan tempat tidur, mengganti linen, membersihkan kamar mandi, menata amenities, dan menanggapi permintaan tamu. Standar kebersihannya tinggi dan waktunya terukur, sehingga posisi ini umumnya meminta pengalaman housekeeping hotel. Pemula biasanya mulai dari utility atau assistant steward. Urutan kerjanya dibahas di artikel [housekeeping di kapal pesiar](/blog/housekeeping-kapal-pesiar/).

### Waiter dan Assistant Waiter

Waiter melayani tamu di area mejanya: menyambut tamu, mengambil pesanan, mengantar makanan, dan melayani sampai tamu selesai makan. Assistant waiter membantu waiter, terutama saat jam sibuk. Keduanya bekerja dalam ritme yang cepat dan harus hafal menu. Perbedaan tugas dan cara menyiapkannya ada di artikel [F&B Service di kapal pesiar](/blog/fb-service-kapal-pesiar/).

### Bartender

Menyajikan minuman, bercakap dengan tamu di bar, menjaga kebersihan area bar, dan mengontrol stok. Kemampuan bahasa Inggris dan keramahan sangat menentukan karena tamu sering menghabiskan waktu lama di bar.

### Guest Services

Di posisi ini kamu membantu tamu check-in, menjawab pertanyaan fasilitas, mengurus reservasi restoran atau tur, dan menangani keluhan. Bahasa Inggrismu harus jelas dan kamu harus sabar menghadapi tamu yang sedang kesal.

## Cara memilih posisi yang cocok

1. **Lihat pengalamanmu.** Pernah bekerja di kafe, restoran, atau hotel? Pilih posisi yang dekat dengan pengalaman itu.
2. **Nilai kemampuan bahasa Inggris.** Jika masih dasar, mulai dari posisi di belakang (utility, galley, laundry) sambil terus berlatih, lalu naik ke posisi yang berhadapan dengan tamu.
3. **Pertimbangkan gaya kerja.** Suka interaksi? Pilih F&B, bar, atau guest services. Lebih suka bekerja mandiri dan detail? Housekeeping atau laundry.
4. **Pikirkan jalur promosi.** Housekeeping bisa naik ke supervisor; F&B dari assistant waiter ke waiter lalu supervisor; galley dari utility ke commis lalu cook.

{{cta}}

## Jangan salah pilih jalur

Kesalahan umum pelamar adalah langsung menargetkan posisi waiter atau guest services padahal bahasa Inggris dan pengalaman belum memadai. Lebih baik masuk lewat posisi entry-level yang peluangnya lebih besar, lalu naik setelah satu kontrak. Catatan kerja yang baik selama kontrak pertama membantu saat kamu melamar posisi yang lebih tinggi.

Untuk memahami apa yang perlu disiapkan, baca [cara jadi crew kapal pesiar](/blog/cara-jadi-crew-kapal-pesiar/) dan lihat [kisaran gajinya per posisi](/blog/gaji-crew-kapal-pesiar/).
', 'Karier Kapal Pesiar', 'briefcase', '/assets/fb-service.webp', '[{"q":"Posisi apa yang paling mudah dimasuki pemula di kapal pesiar?","a":"Posisi entry-level di departemen hotel: housekeeping utility, galley utility, laundry attendant, assistant steward, dan assistant waiter. Entry-level bukan berarti tanpa pengalaman: sebagian perusahaan tetap meminta pengalaman hotel atau restoran satu sampai tiga tahun, jadi baca syarat lowongan resminya dan siapkan pengalaman atau OJT yang relevan."},{"q":"Apa perbedaan waiter dan assistant waiter?","a":"Waiter bertanggung jawab penuh atas area meja, mengambil pesanan, dan berinteraksi dengan tamu. Assistant waiter mendukung waiter: mengisi air, mengambil dan mengantar makanan, serta menyiapkan area. Assistant waiter adalah jalur masuk yang umum sebelum dipromosikan menjadi waiter."},{"q":"Apakah posisi teknis seperti deck dan engine bisa dilamar lulusan SMA?","a":"Posisi perwira deck dan mesin membutuhkan pendidikan pelayaran dan sertifikat kompetensi (STCW/CoC). Namun posisi rating seperti deckhand atau wiper/fitter bisa dimasuki dengan pelatihan pelaut dan sertifikat keselamatan yang sesuai."}]', 'published', 'Daftar Posisi di Kapal Pesiar & Tugasnya untuk Pemula', 'Kenali departemen dan posisi di kapal pesiar: housekeeping, waiter, bartender, cook, guest services, laundry, entertainment, plus jalur masuknya.', '2026-11-26T08:00:00.000Z', '2026-11-26T08:00:00.000Z', '2026-12-30T08:00:00.000Z');
-- 2026-11-21: Gaji Crew Kapal Pesiar per Posisi: Kisaran Terbaru & Cara Menabung
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('gaji-crew-kapal-pesiar', 'Gaji Crew Kapal Pesiar per Posisi: Kisaran Terbaru & Cara Menabung', 'Berapa gaji crew kapal pesiar? Lihat kisaran per posisi, bedanya gaji pokok dan tips, faktor yang mempengaruhi, plus simulasi tabungan selama kontrak.', 'Pertanyaan yang paling sering ditanyakan calon crew adalah berapa gaji di kapal pesiar. Kisaran untuk posisi utility mulai sekitar **USD 1.200 per bulan**, sedangkan perwira dan manajer senior bisa belasan ribu dolar.

Di artikel ini kamu bisa melihat kisaran gaji posisi yang umum dilamar lulusan SMA/SMK, perbedaan gaji pokok dan tips, serta contoh hitungan tabungan selama satu kontrak.

> **Catatan penting:** angka di bawah adalah gambaran industri, bukan janji gaji. Kompensasi riil bergantung pada perusahaan pelayaran, posisi, pengalaman, rute, dan isi kontrak. Selalu minta rincian tertulis sebelum menandatangani kontrak.

## Kisaran gaji crew kapal pesiar per posisi

Tabel berikut merujuk pada gambaran kompensasi bulanan industri kapal pesiar 2025–2026 yang dipublikasikan oleh USA TODAY (Juli 2026) berdasarkan bagan yang disusun Larry Pimentel, mantan presiden Azamara dan Cunard, dari data perusahaan rekrutmen dan agen crewing. Angka bersifat ilustratif.

| Posisi | Kisaran total per bulan (USD) | Catatan |
| --- | --- | --- |
| Housekeeping Utility | 1.200 – 2.200 | Entry-level, hampir tanpa tips |
| Galley Utility | 1.200 – 2.500 | Entry-level dapur, hampir tanpa tips |
| Waiter | 1.500 – 4.000 | Gaji pokok sekitar 800–1.500, sisanya tips |
| Bartender | 1.500 – 4.000 | Gaji pokok sekitar 1.200–3.000, plus tips |
| Cabin Steward | 1.800 – 4.000 | Gaji pokok sekitar 1.200–1.800, plus tips |
| Guest Services Manager | 3.000 – 5.500 | Manajer layanan tamu |
| Restaurant Manager | 3.500 – 6.500 | Manajer restoran |
| Chief Housekeeper | 4.000 – 7.000 | Kepala housekeeping |
| Executive Chef | 5.000 – 9.000 | Kepala dapur utama |

Jika dikonversikan dengan kurs sekitar Rp16.000 per dolar AS, waiter dengan total USD 1.500–4.000 setara sekitar **Rp24–64 juta per bulan**, sedangkan cabin steward USD 1.800–4.000 setara sekitar **Rp29–64 juta per bulan**. Kurs berubah, jadi hitung ulang saat menerima tawaran.

Sebagai acuan minimum, Konvensi Ketenagakerjaan Maritim (MLC 2006) mengatur upah minimum dasar untuk able seafarer sebesar **USD 690 per bulan mulai 2026** (naik menjadi USD 704 pada 2027). Angka ini bukan jaminan gaji kru hotel, tetapi tawaran di bawah patokan tersebut untuk posisi bersertifikat pelayaran patut dicurigai.

## Gaji pokok vs tips: kenapa angkanya bisa dua kali lipat

Untuk posisi yang melayani tamu (waiter, bartender, cabin steward), **gaji pokoknya kecil dan tipsnya besar**. Sebagian besar perusahaan memungut crew appreciation (gratuity) dari tamu per hari, lalu membagikannya ke tim yang ditunjuk. Karena itu total penghasilan waiter bisa dua kali lipat gaji pokoknya, tergantung rute, musim, dan jumlah tamu.

Sebaliknya, posisi utility seperti housekeeping utility, galley utility, dan laundry hampir tidak mendapat tips. Angka USD 1.200–2.500 untuk mereka praktis sudah angka final.

Jadi, jangan membandingkan "gaji waiter USD 4.000" dengan "gaji utility USD 2.500" secara mentah. Selalu tanyakan tiga hal: **berapa gaji pokok, berapa perkiraan tips, dan bagaimana sistem pembagiannya**.

## Yang didapat selain gaji

- **Akomodasi dan makan** selama kontrak ditanggung perusahaan.
- **Asuransi kesehatan** selama masa kontrak.
- **Tidak ada biaya transportasi harian** atau tagihan rumah selama berlayar.
- **Pelatihan dan jenjang karier.** Banyak perusahaan memberi pelatihan internal dan memprioritaskan promosi dari dalam.
- **Kesempatan mengunjungi banyak negara** di sela waktu libur di pelabuhan.

## 5 faktor yang membuat gaji berbeda-beda

1. **Kelas perusahaan pelayaran.** Kapal mewah umumnya membayar lebih tinggi dan memiliki struktur gratuity yang berbeda dari kapal mainstream.
2. **Departemen.** Departemen hotel mengikuti skala hospitality dengan tips sebagai penambah; perwira dek dan mesin mengikuti skala pelaut dengan sertifikat STCW.
3. **Tips dan musim.** Rute ramai dan musim liburan menaikkan gratuity; kapal sepi menurunkannya.
4. **Lama kontrak dan jam kerja.** Kontrak umumnya 3–9 bulan dengan ritme kerja 7 hari seminggu, 10–13 jam per hari. Gaji bulanan tinggi itu dibayar untuk beban kerja yang berat.
5. **Perusahaan dan kebijakan pajak.** Setiap perusahaan punya skema berbeda; potongan pajak mengikuti kebijakan perusahaan dan aturan yang berlaku. Konsultasikan hal ini sebelum menandatangani kontrak.

{{cta}}

## Simulasi tabungan selama satu kontrak

Misalkan kamu bekerja sebagai housekeeping utility dengan total penghasilan USD 1.400 per bulan, kontrak 8 bulan. Karena makan dan tempat tinggal ditanggung, misalnya kamu bisa menabung 80%:

- Tabungan per bulan: 80% × USD 1.400 = **USD 1.120**
- Total selama 8 bulan: **USD 8.960**
- Setara rupiah (kurs Rp16.000): sekitar **Rp143 juta**

Angka ini bukan jaminan, karena pengeluaran saat singgah di pelabuhan dan kebutuhan pribadi tetap ada. Contoh ini hanya menunjukkan kenapa banyak crew bisa menabung: gajinya dalam dolar dan biaya hidup selama kontrak kecil.

## Cara menaikkan penghasilan

- **Perkuat bahasa Inggris.** Posisi yang berhadapan langsung dengan tamu dan peluang promosi lebih terbuka.
- **Mulai dari entry-level, lalu naik.** Jalur umum di departemen hotel: utility → steward/waiter → supervisor → manajer departemen.
- **Tambah keterampilan.** Menguasai lebih dari satu departemen (misalnya housekeeping dan F&B) membuatmu bisa ditempatkan di departemen yang sedang membutuhkan.
- **Kumpulkan pengalaman di darat.** Pengalaman kerja di hotel atau restoran membantu saat seleksi dan saat perusahaan menentukan posisi awalmu.

## Pertimbangkan juga beban kerjanya

Gaji besar di kapal pesiar dibayar dengan jam kerja panjang dan jauh dari keluarga. Sebelum memutuskan, pastikan kamu siap dengan gaya hidupnya. Jika ya, mulailah dengan menyiapkan keterampilan dan bahasa Inggris. Lihat [program utama 12 minggu SAIL Academy Pare](/program/kapal-pesiar/) atau baca [cara jadi crew kapal pesiar](/blog/cara-jadi-crew-kapal-pesiar/) untuk gambaran prosesnya.
', 'Karier Kapal Pesiar', 'wallet', '/assets/layanan-tamu.webp', '[{"q":"Berapa gaji crew kapal pesiar per bulan?","a":"Untuk posisi entry-level di departemen hotel, total kompensasi bulanan berkisar sekitar USD 1.200–2.500 (utility) hingga USD 1.500–4.000 untuk waiter, bartender, atau cabin steward yang sudah termasuk tips. Angka ini ilustratif dan sangat bergantung pada perusahaan, posisi, serta pengalaman."},{"q":"Apakah gaji crew kapal pesiar sudah termasuk makan dan tempat tinggal?","a":"Selama kontrak, akomodasi dan makan umumnya ditanggung perusahaan, sehingga pengeluaran harian sangat kecil. Ini sebabnya porsi tabungan crew bisa jauh lebih besar dibanding pekerjaan dengan gaji nominal yang sama di darat."},{"q":"Kenapa gaji waiter dan cabin steward bisa berbeda jauh antar orang?","a":"Karena sebagian besar penghasilan posisi layanan tamu berasal dari tips/gratuity yang dibagi ke tim. Gaji pokoknya lebih kecil, sedangkan totalnya sangat dipengaruhi rute, musim, dan kelas kapal."},{"q":"Berapa lama kontrak kerja crew kapal pesiar?","a":"Umumnya 3–9 bulan, lalu diikuti masa libur sekitar 1–2 bulan sebelum penugasan berikutnya, tergantung kebijakan perusahaan."}]', 'published', 'Gaji Crew Kapal Pesiar per Posisi 2026 (Kisaran USD)', 'Kisaran gaji crew kapal pesiar per posisi: waiter, cabin steward, bartender, utility, front office. Plus penjelasan gaji pokok vs tips dan simulasi tabungan.', '2026-11-21T08:00:00.000Z', '2026-11-21T08:00:00.000Z', '2026-12-22T08:00:00.000Z');
-- 2026-11-14: Syarat Kerja di Kapal Pesiar & Dokumen yang Wajib Disiapkan
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('syarat-kerja-di-kapal-pesiar', 'Syarat Kerja di Kapal Pesiar & Dokumen yang Wajib Disiapkan', 'Apa saja syarat jadi crew kapal pesiar dan dokumen apa yang perlu disiapkan? Panduan lengkap paspor, MCU, seaman book, BST/STCW, SKCK, sampai visa.', 'Banyak pelamar sebenarnya lolos interview, tetapi gagal berangkat karena dokumennya belum siap. Padahal perusahaan kapal pesiar biasanya butuh crew dalam waktu singkat setelah seleksi.

Jadi, pisahkan dokumen yang bisa diurus sekarang dari yang menunggu setelah lolos seleksi. Daftarnya ada di bawah ini, dan versi ringkasnya bisa dibaca atau diunduh gratis di [Checklist Dokumen Pelaut](/checklist-dokumen-pelaut/).

## Syarat personal yang dicari perusahaan

Sebelum memeriksa dokumen, perusahaan menilai hal berikut:

- **Usia.** Minimal 18 tahun, dan umumnya 21 tahun untuk posisi layanan tamu di perusahaan internasional.
- **Pendidikan.** Minimal SMA/SMK sederajat.
- **Kesehatan.** Sehat jasmani dan rohani, tidak memiliki penyakit menular atau kondisi yang menghalangi tugas di kapal.
- **Bahasa Inggris.** Komunikatif untuk melayani tamu dan memahami instruksi keselamatan.
- **Sikap dan penampilan.** Ramah, disiplin, bisa bekerja dalam tim, dan memahami standar grooming.
- **Catatan hukum.** Tidak memiliki catatan kriminal yang memberatkan; dibuktikan dengan SKCK.

## Dokumen yang perlu disiapkan

| Dokumen | Fungsi | Kapan diurus |
| --- | --- | --- |
| Paspor | Identitas internasional dan syarat visa | Sekarang, sebelum melamar |
| KTP, KK, ijazah | Verifikasi data diri dan pendidikan | Sekarang |
| SKCK | Bukti tidak ada catatan kriminal | Saat melamar atau setelah lolos |
| Foto profesional | Dilampirkan di CV dan dokumen | Sekarang |
| MCU / Medical Certificate | Bukti sehat untuk bekerja di kapal | Setelah lolos interview, di klinik yang disetujui |
| Seaman book (buku pelaut) | Identitas pelaut, diterbitkan Ditjen Hubla | Setelah diterima bekerja |
| BST/STCW | Pelatihan keselamatan dasar wajib | Sebelum atau setelah diterima, sesuai arahan perusahaan |
| Visa kerja | Izin masuk negara tujuan | Diurus perusahaan atau agen resmi |

### Paspor

Urus paspor sejak awal, jangan menunggu lolos interview. Perusahaan biasanya mensyaratkan masa berlaku minimal 12–18 bulan saat keberangkatan. Jika masa berlakunya tinggal setahun, segera perpanjang.

### SKCK

Surat Keterangan Catatan Kepolisian diterbitkan oleh Polres setempat. Prosesnya cepat dan biayanya terjangkau. Beberapa perusahaan meminta SKCK yang masih berlaku saat proses rekrutmen.

### MCU (Medical Check-up)

MCU untuk crew kapal pesiar berbeda dari medical check-up biasa. Pemeriksaannya mencakup kesehatan umum, penglihatan, pendengaran, paru-paru, laboratorium, dan kadang kebugaran fisik. Lakukan hanya di klinik atau rumah sakit yang disetujui perusahaan karena hasilnya harus memenuhi standar internasional pelayaran.

### Seaman book (buku pelaut)

Buku pelaut adalah dokumen resmi yang diterbitkan Direktorat Jenderal Perhubungan Laut, Kementerian Perhubungan. Biasanya pengurusan dilakukan setelah kamu dinyatakan diterima bekerja, dengan panduan dari perusahaan atau agen resmi. Jangan mengurus melalui calo.

### BST/STCW

Basic Safety Training adalah pelatihan keselamatan dasar bagi awak kapal, mencakup teknik bertahan hidup di laut, pencegahan dan pemadaman kebakaran, pertolongan pertama, serta keselamatan dan tanggung jawab sosial. Pelatihan ini diselenggarakan balai atau lembaga pelatihan pelaut resmi dan menjadi syarat bagi banyak posisi di kapal.

### Visa kerja

Visa diurus oleh perusahaan atau agen resmi sesuai negara bendera kapal dan rute. Kamu biasanya hanya perlu menyiapkan dokumen pendukung seperti paspor, foto, dan data pribadi.

{{cta}}

## Urutan proses yang umum dilalui

1. **Melamar** melalui portal resmi perusahaan, agen crewing berizin, atau event rekrutmen resmi.
2. **Seleksi berkas dan interview**, termasuk wawancara bahasa Inggris dan tes praktik.
3. **Medical check-up** di fasilitas yang ditunjuk.
4. **Pengurusan dokumen** seperti seaman book, BST/STCW (jika belum), dan visa.
5. **Penandatanganan kontrak kerja** (Seafarer Employment Agreement) dan penjadwalan keberangkatan.
6. **Berangkat** sesuai jadwal kapal.

## Tips agar dokumen tidak menghambat

- Buat folder khusus berisi salinan digital semua dokumen (scan PDF) dan simpan di cloud.
- Cek masa berlaku paspor dan SKCK setiap awal tahun.
- Jangan menyerahkan dokumen asli tanpa tanda terima.
- Pastikan nama di semua dokumen ditulis sama persis.
- Tanyakan ke perusahaan atau agen resmi dokumen apa yang benar-benar diminta. Jangan mengurus hal yang tidak diminta.

## Jangan tertukar: pelatihan vs dokumen pelaut

Banyak calon crew bingung membedakan keduanya. **Pelatihan hospitality** (housekeeping, F&B, front office, English) melatih keterampilan yang dinilai saat seleksi. **Dokumen pelaut** (seaman book, BST/STCW) adalah persyaratan legal untuk bekerja di kapal dan diterbitkan oleh lembaga resmi. Ketentuan pokok pelatihan keselamatan pelaut mengacu pada konvensi STCW; ringkasannya tersedia di [situs resmi IMO](https://www.imo.org/en/OurWork/HumanElement/Pages/STCW-Convention.aspx).

SAIL Academy Pare melatih keterampilan departemen dan kesiapan interview. Untuk dokumen pelaut, kami menjelaskan alur dan persyaratannya agar kamu mengurusnya melalui lembaga resmi. Pelajari [program utama 12 minggu](/program/kapal-pesiar/) untuk melihat materi yang dipelajari.
', 'Karier Kapal Pesiar', 'file', '/assets/simulasi-interview.webp', '[{"q":"Berapa lama masa berlaku paspor untuk melamar kerja di kapal pesiar?","a":"Umumnya perusahaan mensyaratkan paspor dengan masa berlaku minimal 12–18 bulan saat keberangkatan. Disarankan memperpanjang jika masa berlakunya kurang dari 2 tahun agar tidak perlu mengurus ulang di tengah kontrak."},{"q":"Apa itu seaman book dan siapa yang menerbitkannya?","a":"Seaman book (buku pelaut) adalah dokumen identitas pelaut yang diterbitkan oleh Direktorat Jenderal Perhubungan Laut, Kementerian Perhubungan. Pengurusannya dilakukan melalui layanan resmi pemerintah, biasanya setelah kamu dinyatakan diterima bekerja atau atas arahan perusahaan."},{"q":"Apakah sertifikat BST/STCW wajib untuk semua crew kapal pesiar?","a":"Untuk posisi awak kapal yang bekerja di atas kapal niaga, Basic Safety Training (BST/STCW) umumnya diwajibkan sesuai regulasi internasional. Perusahaan akan memberi tahu persyaratan persisnya. Pelatihan ini diselenggarakan lembaga atau balai pelatihan pelaut resmi, bukan oleh LKP biasa."},{"q":"Apakah medical check-up bisa dilakukan di puskesmas atau klinik biasa?","a":"MCU untuk pelaut dan crew kapal pesiar harus dilakukan di klinik atau rumah sakit yang disetujui perusahaan atau memiliki dokter yang tersertifikasi untuk pemeriksaan kesehatan pelaut. Jangan melakukan MCU sendiri sebelum tahu fasilitas yang diminta."}]', 'published', 'Syarat Kerja di Kapal Pesiar & Dokumen Lengkap (2026)', 'Daftar syarat kerja di kapal pesiar dan dokumen yang harus disiapkan: paspor, MCU, seaman book, BST/STCW, SKCK, hingga visa. Plus urutan prosesnya.', '2026-11-14T08:00:00.000Z', '2026-11-14T08:00:00.000Z', '2026-12-30T08:00:00.000Z');
-- 2026-11-10: Cara Jadi Crew Kapal Pesiar: Panduan Lengkap untuk Pemula
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('cara-jadi-crew-kapal-pesiar', 'Cara Jadi Crew Kapal Pesiar: Panduan Lengkap untuk Pemula', 'Langkah demi langkah menjadi crew kapal pesiar: memilih departemen, bahasa Inggris, pelatihan, dokumen, CV, jalur melamar yang aman, sampai interview.', 'Banyak lulusan SMA/SMK ingin bekerja di kapal pesiar karena gajinya dibayar dalam dolar, makan dan tempat tinggal ditanggung selama kontrak, dan ada kesempatan singgah di berbagai negara. Namun seleksinya ketat dan tidak ada jalan pintas.

Artikel ini menjelaskan urutannya, dari memilih posisi sampai berangkat. Kalau kamu baru lulus SMA/SMK dan belum tahu mulai dari mana, baca dari langkah pertama.

## Apa itu pekerjaan crew kapal pesiar?

Crew kapal pesiar adalah awak yang bekerja di kapal untuk melayani tamu selama perjalanan. Tidak semua crew adalah pelaut bersertifikat. Sebagian besar justru bekerja di **departemen hotel**: departemen yang sama seperti di hotel darat, hanya saja lokasinya di atas kapal dan tamunya berganti setiap beberapa hari.

Departemen hotel meliputi housekeeping (kabin dan area publik), food & beverage (restoran, bar, room service), galley (dapur), front office/guest services, laundry, serta hiburan dan aktivitas tamu. Departemen hotel adalah yang paling banyak membuka posisi untuk lulusan SMA/SMK tanpa latar belakang pelayaran.

Kontrak kerja crew umumnya 3–9 bulan, diikuti masa libur sekitar 1–2 bulan sebelum penugasan berikutnya. Selama kontrak, jam kerja bisa mencapai 7 hari seminggu dengan 10–13 jam per hari. Karena itu perusahaan mencari orang yang bugar, disiplin, dan tahan tekanan.

## Kenapa banyak orang ingin kerja di kapal pesiar?

Alasan yang paling sering disebut adalah gaji dalam dolar AS. Selama kontrak tidak ada biaya sewa dan makan, jadi bagian gaji yang bisa ditabung lebih besar dibanding kerja di darat. Kamu juga bekerja dengan kru dan tamu dari banyak negara. Jenjangnya pun ada: dari utility atau assistant waiter bisa naik menjadi waiter, supervisor, lalu manajer departemen.

Yang perlu diketahui sejak awal: pekerjaan ini melelahkan secara fisik dan sosial. Kamu jauh dari keluarga selama berbulan-bulan dan harus siap dengan ritme kerja yang padat. Kalau kamu siap dengan ritme itu, pekerjaan ini layak dipertimbangkan.

## Syarat utama jadi crew kapal pesiar

Secara umum, perusahaan pelayaran internasional mencari kandidat dengan kriteria berikut:

- Usia minimal 18 tahun, dan untuk sebagian besar posisi layanan tamu minimal **21 tahun**.
- Pendidikan minimal SMA/SMK sederajat.
- Bahasa Inggris komunikatif: tidak harus fasih, cukup untuk melayani tamu dan memahami instruksi keselamatan.
- Sehat jasmani dan rohani, dibuktikan dengan pemeriksaan medis (MCU) di klinik yang disetujui perusahaan.
- Paspor yang masih berlaku dan tidak memiliki catatan hukum yang menghalangi.
- Bersedia bekerja dalam kontrak 3–9 bulan di lingkungan multikultural.

## 8 langkah cara jadi crew kapal pesiar

### 1. Tentukan departemen dan posisi incaran

Jangan melamar "apa saja". Pilih satu atau dua posisi yang paling sesuai dengan latar belakangmu: housekeeping, F&B, galley, front office, atau laundry. Setiap posisi punya ekspektasi berbeda. Kamu yang suka bekerja dengan detail dan cepat lebih cocok ke housekeeping; yang senang berinteraksi bisa memilih F&B atau guest services.

### 2. Perbaiki bahasa Inggris praktis

Bahasa Inggris adalah penyebab gugur yang paling sering. Nilai TOEFL bukan penentunya; penguji menilai kemampuanmu **berbicara dengan jelas dan memahami tamu**. Latih percakapan seputar permintaan tamu, keluhan, arah, menu, dan prosedur keselamatan. Berlatih berbicara setiap hari, misalnya selama kursus di Kampung Inggris Pare, membantu karena kamu terbiasa menjawab langsung.

### 3. Ikuti pelatihan hospitality

Di pelatihan kamu belajar kosakata kerja, urutan kerja standar, dan cara menjawab interview. Materinya bisa meliputi housekeeping, food & beverage service, front office, dan grooming. Kalau belum pernah bekerja di hotel, pelatihan yang relevan bisa kamu cantumkan di CV.

### 4. Siapkan dokumen sejak awal

Dokumen yang biasanya diminta: paspor, KTP, ijazah, SKCK, hasil MCU, dan, setelah diterima, seaman book serta sertifikat Basic Safety Training (BST/STCW). Urus paspor sebelum melamar agar prosesmu tidak tertunda setelah lolos seleksi. Detail fungsi dan urutan pengurusannya dibahas di artikel [syarat kerja di kapal pesiar](/blog/syarat-kerja-di-kapal-pesiar/). Standar BST/STCW yang dipakai secara internasional dijelaskan di [situs resmi IMO](https://www.imo.org/en/OurWork/HumanElement/Pages/STCW-Convention.aspx).

### 5. Susun CV format cruise

CV untuk kapal pesiar berbeda dari CV biasa. Perusahaan ingin melihat: data pribadi singkat, tinggi dan berat badan, status paspor, kemampuan bahasa, pengalaman kerja atau pelatihan yang relevan, dan foto profesional dengan penampilan rapi. Buat satu halaman, urutkan pengalaman dari yang terbaru, dan dahulukan keterampilan yang sesuai dengan posisi yang dilamar. Templat CV satu halaman berbahasa Inggris bisa diunduh gratis di [Template CV Kru Kapal Pesiar](/template-cv-kru-kapal-pesiar/).

### 6. Lamar lewat jalur resmi

Ada beberapa jalur: portal karier resmi perusahaan pelayaran, agen crewing berizin, atau event rekrutmen yang diumumkan resmi. Sebagai gambaran, [Royal Caribbean Group](https://careers.royalcaribbeangroup.com/) dan [Carnival Corporation](https://www.carnivalcorp.com/careers) membuka lowongan lewat portal karier resmi masing-masing. Sebelum mengirim data, cek legalitas dan alamat kantor pihak yang mengiklankan lowongan. Jangan pernah mentransfer sejumlah besar uang untuk "biaya jaminan lowongan".

### 7. Latih interview

Interview biasanya terdiri dari wawancara bahasa Inggris, wawancara teknis sesuai departemen, dan kadang tes praktik seperti merapikan tempat tidur atau membawa tray. Berlatih simulasi dengan orang lain membantu, terutama untuk pertanyaan seperti "ceritakan tentang diri kamu" dan "kenapa ingin bekerja di kapal pesiar". Baca panduan lengkapnya di [tips lolos interview kapal pesiar](/blog/tips-lolos-interview-kapal-pesiar/).

### 8. MCU dan keberangkatan

Setelah lolos interview, kamu akan diarahkan untuk medical check-up dan pengurusan dokumen kerja. Proses ini bisa memakan waktu beberapa minggu. Pastikan semua data konsisten dan simpan salinan digital setiap dokumen.

{{cta}}

## Berapa lama prosesnya?

Dari mulai melamar sampai berangkat, rata-rata dibutuhkan **1–6 bulan**. Jika dokumen sudah lengkap dan jadwal kapal cocok, prosesnya bisa lebih cepat. Sebaliknya, jika paspor atau MCU belum siap, kamu bisa kehilangan kesempatan karena perusahaan biasanya membutuhkan crew dalam waktu singkat.

## Kesalahan yang membuat pelamar gagal

- Bahasa Inggris pasif dan tidak terbiasa mendengar logat asing.
- CV tidak fokus dan tidak mencantumkan kesiapan dokumen.
- Melamar posisi yang tidak sesuai kemampuan tanpa mau mulai dari entry-level.
- Tidak siap dengan tes praktik sederhana seperti bed making atau tray handling.
- Percaya pada janji "dijamin kerja" tanpa proses seleksi yang jelas.

## Waspada penipuan lowongan kapal pesiar

Modus penipuan yang paling umum adalah meminta biaya besar di muka untuk "kursus wajib", "jaminan lowongan", atau "tiket keberangkatan". Ingat: perusahaan pelayaran resmi dan agen crewing yang sah tidak memungut biaya penempatan dari pelaut. Selalu minta detail perusahaan, cek izinnya, dan jangan menyerahkan dokumen asli tanpa bukti tanda terima.

## Langkah berikutnya

Kalau targetmu bekerja di kapal pesiar, mulai dari bahasa Inggris, pelatihan hospitality, dan dokumen. Di [SAIL Academy Pare](/program/kapal-pesiar/), ketiganya disiapkan dalam program 12 minggu di Kampung Inggris Pare: praktik departemen, bahasa Inggris layanan tamu, dan latihan interview. Konsultasi awalnya belum berbayar, jadi kamu bisa tanya dulu apakah programnya cocok.
', 'Karier Kapal Pesiar', 'ship', '/assets/hero-kapal-pesiar.webp', '[{"q":"Apakah harus lulusan perhotelan untuk jadi crew kapal pesiar?","a":"Tidak wajib. Banyak crew berasal dari SMA/SMK berbagai jurusan. Yang dinilai adalah keterampilan hospitality, kemampuan berbicara bahasa Inggris dengan tamu, dan pengalaman atau pelatihan yang sesuai dengan departemen yang dilamar."},{"q":"Berapa lama proses dari melamar sampai berangkat?","a":"Rata-rata 1–6 bulan setelah lolos interview, tergantung kelengkapan dokumen (paspor, MCU, seaman book, BST), jadwal kapal, dan visa. Proses bisa lebih cepat jika dokumen sudah siap."},{"q":"Apakah bisa melamar tanpa pengalaman kerja?","a":"Bisa, untuk posisi entry-level seperti utility, assistant steward, atau assistant waiter. Pelatihan hospitality dan pengalaman magang atau kerja di kafe/restoran membantu saat seleksi."},{"q":"Apakah perlu bayar agen untuk dapat kerja di kapal pesiar?","a":"Perusahaan pelayaran resmi dan agen crewing yang sah tidak memungut biaya penempatan dari pelaut. Biaya wajar adalah untuk pelatihan dan dokumen pribadi seperti paspor, MCU, atau seaman book. Waspadai pihak yang meminta bayaran besar dengan janji ''dijamin berangkat''."}]', 'published', 'Cara Jadi Crew Kapal Pesiar: Panduan Lengkap 2026', 'Panduan cara jadi crew kapal pesiar dari nol: pilih posisi, kuasai bahasa Inggris, siapkan dokumen, CV, dan interview. Langkah praktis untuk pemula.', '2026-11-10T08:00:00.000Z', '2026-11-10T08:00:00.000Z', '2026-12-30T08:00:00.000Z');
-- 2026-12-31 (terjadwal): STCW, BST, SAT, dan CCM: Sertifikat Wajib Kru Kapal Pesiar
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('sertifikat-stcw-bst-sat-ccm', 'STCW, BST, SAT, dan CCM: Sertifikat Wajib Kru Kapal Pesiar', 'Panduan sertifikat keselamatan kru kapal pesiar: STCW, BST, SAT, dan CCM — fungsi, biaya, masa berlaku, dan urutan mengurusnya.', 'Kalau kamu membaca lowongan kru kapal pesiar, kamu akan melihat singkatan yang sama berulang: STCW, BST, SAT, CCM. Bagi pemula, ini terdengar seperti syarat administratif yang rumit. Padahal semuanya bisa dijelaskan dalam satu halaman. Urutan mengurusnya, bersama dokumen lain, ada di [Checklist Dokumen Pelaut](/checklist-dokumen-pelaut/).

## STCW: payung aturannya

STCW adalah singkatan dari Standards of Training, Certification and Watchkeeping for Seafarers. Ini konvensi internasional yang mengatur standar pelatihan dan sertifikasi pelaut, termasuk kru kapal yang bekerja di bagian keselamatan dan pelayanan.

Di bawah STCW ada beberapa pelatihan dasar yang wajib diikuti. Yang paling sering diminta untuk kru kapal pesiar adalah BST, SAT, dan CCM.

## BST: Basic Safety Training

BST adalah pelatihan keselamatan dasar yang wajib untuk semua kru. Materinya biasanya mencakup:

- Teknik bertahan hidup di laut (personal survival techniques)
- Pencegahan dan pemadaman kebakaran (fire prevention and fire fighting)
- Pertolongan pertama dasar (elementary first aid)
- Keselamatan pribadi dan tanggung jawab sosial (personal safety and social responsibility)

Durasi pelatihan umumnya beberapa hari, dengan kombinasi teori dan praktik di kolam, ruang asap, dan area pemadam. Biaya di pasar berkisar Rp1,8–3,5 juta, tergantung kota dan penyelenggara. Sertifikat berlaku 5 tahun.

## SAT: Security Awareness Training

SAT atau SDSD adalah pelatihan kesadaran keamanan sesuai ISPS Code. Tujuannya agar kru memahami prosedur keamanan kapal, mengenali ancaman, dan tahu cara melapor. Biayanya sekitar Rp600 ribu–1,2 juta.

## CCM: Crowd and Crisis Management

CCM adalah pelatihan manajemen massa dan krisis. Materinya tentang cara mengevakuasi penumpang, mengatur alur orang di dek, dan berkomunikasi saat darurat. Pelatihan ini terutama diminta untuk posisi yang berhubungan langsung dengan penumpang. Biayanya sekitar Rp750 ribu–1,5 juta.

## Urutan yang disarankan

1. **Paspor** — urus lebih dulu karena butuh waktu.
2. **BST** — setelah punya BST, kamu bisa mengurus buku pelaut.
3. **Buku pelaut** — dokumen identitas pelaut.
4. **SAT dan CCM** — lengkapi sebelum atau sesaat setelah lolos wawancara.
5. **Medical check-up** — biasanya setelah ada instruksi dari agen atau perusahaan.

Urutan ini bukan aturan mutlak, tetapi membantu karena banyak dokumen saling bergantung.

## Apakah harus lengkap sebelum melamar?

Tidak selalu. Sebagian kandidat melamar dalam kondisi BST belum selesai, lalu melengkapinya setelah lolos. Namun ada keuntungan nyata kalau dokumen sudah siap lebih awal: agen dan perusahaan biasanya butuh kru dalam waktu singkat. Kandidat yang dokumennya lengkap lebih mudah ditempatkan pada jadwal kapal terdekat.

Karena itu, kalau kamu serius, siapkan paspor dan BST lebih dulu, lalu lanjutkan ke SAT, CCM, dan medical.

## Jangan tertipu "sertifikat instan"

- Sertifikat harus diterbitkan oleh penyelenggara yang diakui.
- Jangan percaya sertifikat yang bisa didapat tanpa pelatihan.
- Simpan salinan digital semua sertifikat.
- Cek apakah agen atau perusahaan menerima sertifikat dari penyelenggara tersebut.

Baca juga [rincian biaya dokumen kru kapal pesiar](/blog/biaya-asli-jadi-kru-kapal-pesiar/) dan [syarat kerja di kapal pesiar](/blog/syarat-kerja-di-kapal-pesiar/).

{{cta}}

## Langkah berikutnya

Kalau kamu ingin menyiapkan diri sambil mengurus dokumen, [program 12 minggu SAIL Academy Pare](/program/kapal-pesiar/) memberi latihan praktik departemen, bahasa Inggris layanan tamu, dan simulasi interview. Hitung dulu total biayamu di [kalkulator biaya](/kalkulator-biaya/).
', 'Biaya & Dokumen', 'shield', '/assets/hero-kapal-pesiar.webp', '[{"q":"Apakah BST wajib untuk semua kru kapal pesiar?","a":"Ya. Basic Safety Training mengikuti STCW dan menjadi syarat dasar bagi kru yang bekerja di kapal. Tanpa BST, buku pelaut dan proses keberangkatan biasanya terhambat."},{"q":"Berapa lama sertifikat BST berlaku?","a":"Umumnya 5 tahun, lalu harus diperpanjang atau diikuti revalidasi. Sertifikat SAT dan CCM juga memiliki masa berlaku dan ketentuan perpanjangan sendiri."},{"q":"Apakah harus punya BST sebelum melamar?","a":"Tidak selalu. Sebagian kandidat melamar dulu lalu melengkapi BST setelah lolos wawancara. Namun kandidat yang sudah punya BST dan paspor aktif biasanya lebih cepat diproses agen."},{"q":"Di mana bisa mengambil BST?","a":"Di pusat pelatihan yang diakui untuk pelatihan keselamatan pelayaran. Pastikan penyelenggara dan sertifikatnya diterima oleh agen atau perusahaan yang akan kamu lamar."}]', 'published', 'STCW, BST, SAT, CCM: Sertifikat Wajib Kru Kapal Pesiar', 'Apa itu STCW, BST, SAT, dan CCM, berapa biayanya, berapa lama berlaku, dan urutan mengurusnya sebelum melamar kerja di kapal pesiar.', '2026-12-31T08:00:00.000Z', '2026-12-31T08:00:00.000Z', '2026-12-31T08:00:00.000Z');
-- 2027-01-02 (terjadwal): Berapa Lama Proses dari Nol sampai On Board?
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('berapa-lama-proses-sampai-on-board', 'Berapa Lama Proses dari Nol sampai On Board?', 'Dari belum bisa bahasa Inggris sampai berdiri di dek kapal: perkiraan waktu tiap tahap, dari belajar, dokumen, wawancara, sampai menunggu jadwal kapal.', 'Pertanyaan ini hampir selalu muncul setelah pertanyaan biaya: "kalau saya mulai hari ini, kapan bisa berangkat?" Jawaban jujurnya: tidak ada yang bisa menjamin tanggal. Tetapi ada urutan tahap yang bisa diperkirakan, dan itu cukup untuk membuat rencana.

## Ringkasan timeline

| Tahap | Perkiraan waktu | Yang terjadi |
| --- | --- | --- |
| Belajar dan latihan | 2–4 bulan | Bahasa Inggris layanan tamu, praktik departemen, simulasi interview |
| Dokumen | 1–3 bulan | Paspor, BST, buku pelaut, SAT, CCM |
| Wawancara agen | 2–8 minggu | Seleksi, tes bahasa, wawancara teknis |
| Menunggu jadwal | 1–6 bulan | Medical, visa, kontrak, tiket |
| On board | — | Kontrak 3–9 bulan |

Total rata-rata: **6–12 bulan**, dengan variasi besar tergantung kesiapanmu.

## Tahap 1: belajar dan latihan (2–4 bulan)

Kalau bahasa Inggrismu masih pasif, tahap ini yang paling menentukan. Fokusnya bukan menghafal grammar, tetapi kemampuan melayani tamu: menyapa, menjelaskan menu, menangani keluhan, dan menjawab pertanyaan wawancara.

Kalau kamu memilih program pelatihan, pastikan ada praktik departemen dan simulasi interview, bukan hanya kelas teori. Baca juga [tips lolos interview kapal pesiar](/blog/tips-lolos-interview-kapal-pesiar/).

## Tahap 2: dokumen (1–3 bulan)

Paspor bisa selesai dalam hitungan hari sampai minggu. BST butuh beberapa hari pelatihan, lalu sertifikat menyusul. Buku pelaut menunggu BST. SAT dan CCM biasanya lebih singkat. Medical dilakukan belakangan setelah ada instruksi.

Kalau kamu mengurus semuanya sambil belajar, tahap 1 dan 2 bisa berjalan paralel. Itu cara paling efisien. Rincian biayanya ada di [artikel biaya dokumen](/blog/biaya-asli-jadi-kru-kapal-pesiar/).

## Tahap 3: wawancara agen (2–8 minggu)

Setelah dokumen dasar siap, agen akan menjadwalkan wawancara. Prosesnya bisa terdiri dari wawancara bahasa Inggris, wawancara teknis sesuai departemen, dan tes praktik sederhana. Kalau lolos, namamu masuk daftar kandidat yang menunggu penempatan.

## Tahap 4: menunggu jadwal (1–6 bulan)

Ini tahap yang paling tidak bisa dikontrol. Kapal butuh kru sesuai jadwal dan musim. Medical, visa, dan kontrak dikerjakan pada periode ini. Kandidat yang dokumennya lengkap dan bahasanya siap biasanya lebih cepat dipanggil.

## Yang memperlambat proses

- Bahasa Inggris belum siap saat wawancara.
- Paspor atau BST belum diurus.
- Dokumen tidak konsisten (nama, tanggal lahir, ejaan).
- Salah memilih agen atau tertipu penyalur tanpa izin.
- Menunggu momen "nanti saja" tanpa tenggat.

## Yang mempercepat proses

- Mulai belajar dan urus paspor di minggu yang sama.
- Ambil BST lebih awal.
- Latihan interview berulang sampai lancar.
- Lengkapi SAT dan CCM sebelum diminta.
- Simpan semua dokumen dalam bentuk digital dan fisik.

{{cta}}

## Langkah berikutnya

Kalau kamu ingin mulai dari bahasa Inggris dan praktik departemen sekaligus, lihat [program 12 minggu](/program/kapal-pesiar/) di Kampung Inggris Pare. Untuk menghitung total biaya dokumen, buka [kalkulator biaya](/kalkulator-biaya/).
', 'Biaya & Dokumen', 'clock', '/assets/simulasi-interview.webp', '[{"q":"Berapa lama total proses dari nol sampai berangkat?","a":"Rata-rata 6–12 bulan: 2–4 bulan belajar dan latihan, 1–3 bulan mengurus dokumen dan wawancara, lalu 1–6 bulan menunggu jadwal kapal dan visa setelah lolos."},{"q":"Apakah bisa lebih cepat kalau dokumen sudah lengkap?","a":"Bisa. Kandidat yang sudah punya paspor, BST, dan buku pelaut sering diproses lebih cepat karena tinggal menunggu jadwal wawancara dan penempatan."},{"q":"Kenapa menunggu jadwal kapal bisa lama?","a":"Karena penempatan mengikuti kebutuhan kapal, musim, dan kelengkapan dokumen. Kamu bisa menunggu beberapa minggu sampai beberapa bulan setelah lolos wawancara."},{"q":"Apakah lama menunggu bisa dikurangi?","a":"Tidak sepenuhnya. Yang bisa kamu kendalikan adalah kesiapan dokumen, kemampuan bahasa Inggris, dan hasil wawancara. Ketiganya memperbesar peluang dipanggil lebih cepat."}]', 'published', 'Berapa Lama Proses Jadi Kru Kapal Pesiar? Timeline Realistis', 'Timeline realistis dari nol sampai on board: belajar, dokumen, BST, wawancara agen, visa, dan menunggu jadwal kapal. Perkiraan 6–12 bulan.', '2027-01-02T08:00:00.000Z', '2027-01-02T08:00:00.000Z', '2027-01-02T08:00:00.000Z');
-- 2027-01-05 (terjadwal): Biaya Penempatan Dilarang: Aturan MLC 2006 yang Wajib Kamu Tahu
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('biaya-penempatan-dilarang-mlc-2006', 'Biaya Penempatan Dilarang: Aturan MLC 2006 yang Wajib Kamu Tahu', 'MLC 2006 melarang biaya rekrutmen dibebankan ke pelaut. Apa isi aturannya, bagaimana Indonesia menerapkannya, dan apa yang harus kamu lakukan.', 'Banyak calon kru kapal pesiar menganggap biaya jutaan rupiah ke agen adalah hal wajar: "namanya juga cari kerja." Padahal ada aturan internasional yang secara tegas melarang biaya itu dibebankan kepada pelaut. Indonesia sudah meratifikasinya.

## Apa isi aturannya

MLC 2006 (Maritime Labour Convention 2006) adalah konvensi Organisasi Perburuhan Internasional (ILO) yang mengatur hak dan kondisi kerja pelaut. Salah satu prinsipnya: **biaya rekrutmen tidak boleh dibebankan kepada pelaut**.

Artinya, agen atau perantara tidak boleh memungut biaya dari pelaut untuk mendapatkan pekerjaan di kapal. Biaya rekrutmen menjadi tanggung jawab pemilik kapal atau agen yang mendapat komisi dari mereka.

## Bagaimana dengan Indonesia

Indonesia meratifikasi MLC 2006 melalui **Undang-Undang Nomor 15 Tahun 2016**, dan ratifikasinya tercatat di ILO pada Juni 2017. Sejak itu, ketentuan konvensi menjadi bagian dari kerangka hukum nasional.

Selain MLC, penempatan pelaut di Indonesia diatur oleh regulator pelayaran. Hanya agen yang memiliki izin (SIUKAK) yang boleh menyalurkan pelaut. Daftarnya dipublikasikan di portal resmi Direktorat Jenderal Perhubungan Laut.

## Jadi, biaya apa yang wajar?

| Jenis biaya | Wajar? | Catatan |
| --- | --- | --- |
| Paspor, buku pelaut | Wajar | Dokumen pribadi, diurus sendiri |
| BST, SAT, CCM | Wajar | Pelatihan keselamatan yang memang wajib |
| Medical check-up | Wajar | Di klinik yang disetujui |
| Visa C1/D | Wajar | Sering diganti perusahaan setelah on board |
| Biaya penempatan | **Tidak** | Dilarang dibebankan ke pelaut |
| "Jaminan lowongan" | **Tidak** | Tidak ada jaminan resmi yang dijual |
| "Kursus wajib" dari pihak tak jelas | **Hati-hati** | Pastikan lembaganya berizin dan programnya jelas |

## Kenapa praktik pelanggaran masih ada

Karena banyak calon kru tidak tahu aturannya, dan karena tekanan untuk "segera berangkat" membuat orang mau membayar apa saja. Modusnya beragam: biaya administrasi, biaya jaminan, biaya "kursus wajib", sampai penahanan dokumen.

Kalau kamu menemukan permintaan seperti itu, ada tiga hal yang bisa dilakukan: minta rincian tertulis, cek izin agen, dan bandingkan dengan agen lain. Jangan menyerahkan dokumen asli tanpa tanda terima.

## Apa artinya untukmu

- Kamu punya dasar untuk menolak biaya penempatan.
- Kamu bisa menanyakan izin agen sebelum membayar apa pun.
- Kamu sebaiknya menyiapkan dana untuk pelatihan dan dokumen, bukan untuk "jaminan".
- Simpan semua bukti pembayaran yang sah.

Baca juga [rincian biaya dokumen kru kapal pesiar](/blog/biaya-asli-jadi-kru-kapal-pesiar/) dan [cara memilih lembaga kursus kapal pesiar](/blog/memilih-lembaga-kursus-kapal-pesiar/).

{{cta}}

## Langkah berikutnya

Kalau kamu ingin menyiapkan diri untuk seleksi tanpa janji palsu, lihat [program pelatihan 12 minggu](/program/kapal-pesiar/) dan baca [syarat kerja di kapal pesiar](/blog/syarat-kerja-di-kapal-pesiar/).
', 'Agensi & Legal', 'shield', '/assets/hero-kapal-pesiar.webp', '[{"q":"Apa itu MLC 2006?","a":"Maritime Labour Convention 2006 dari ILO: konvensi yang mengatur hak dan kondisi kerja pelaut, termasuk perekrutan, kontrak, jam kerja, cuti, dan repatriasi."},{"q":"Apakah Indonesia sudah meratifikasi MLC 2006?","a":"Ya. Indonesia meratifikasinya melalui UU No. 15 Tahun 2016, dan ratifikasinya tercatat di ILO pada Juni 2017."},{"q":"Berarti saya tidak perlu membayar apa pun untuk dapat kerja?","a":"Biaya yang wajar adalah biaya untuk pelatihan dan dokumen pribadi seperti paspor, BST, buku pelaut, medical, dan visa. Yang dilarang adalah biaya rekrutmen atau biaya penempatan yang dipungut dari pelaut."},{"q":"Bagaimana jika agen meminta biaya penempatan?","a":"Tanyakan rincian tertulis dan dasar pemungutannya. Jika itu benar-benar biaya penempatan, laporkan ke instansi berwenang dan cari agen lain yang berizin."}]', 'published', 'Biaya Penempatan Kru Dilarang: Aturan MLC 2006', 'MLC 2006 melarang agen memungut biaya rekrutmen dari pelaut, dan Indonesia meratifikasinya lewat UU 15/2016. Ini artinya bagi kamu dan agen.', '2027-01-05T08:00:00.000Z', '2027-01-05T08:00:00.000Z', '2027-01-05T08:00:00.000Z');
-- 2027-01-07 (terjadwal): Cara Cek Agensi Kapal Pesiar Resmi (SIUKAK) Sebelum Bayar
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('cara-cek-agensi-resmi-siukak', 'Cara Cek Agensi Kapal Pesiar Resmi (SIUKAK) Sebelum Bayar', 'Cara memastikan agen penyalur kru kapal pesiar benar-benar berizin: cek SIUKAK, minta dokumen, dan kenali ciri agen resmi versus bodong.', 'Sebelum kamu membayar kursus, dokumen, atau apa pun kepada sebuah agen, ada satu pengecekan yang tidak boleh dilewatkan: apakah agen itu punya izin resmi. Ini bukan formalitas. Agen tanpa izin adalah sumber utama penipuan dan masalah hukum.

## Apa itu SIUKAK

SIUKAK adalah izin usaha untuk kegiatan penyaluran pelaut. Izin ini dikeluarkan oleh regulator pelayaran, dan hanya agen yang memilikinya yang boleh menyalurkan pelaut ke kapal, termasuk kapal pesiar.

Daftar agen berizin dipublikasikan di portal dokumen pelaut Direktorat Jenderal Perhubungan Laut. Portal itu juga menjadi rujukan untuk mengecek status izin.

## Cara cek dalam lima langkah

1. **Minta nama lengkap perusahaan** dan nomor izinnya, bukan hanya nama merek atau nama akun media sosial.
2. **Cek di portal resmi** Direktorat Jenderal Perhubungan Laut. Cocokkan nama, alamat, dan status izin.
3. **Cek alamat kantor** lewat peta. Pastikan ada kantor fisik yang bisa dikunjungi.
4. **Minta rincian tertulis** biaya yang diminta. Jika ada biaya penempatan, itu tanda bahaya.
5. **Simpan bukti** berupa tangkapan layar, nomor izin, dan kontak resmi.

## Ciri agen resmi

- Mempunyai izin yang bisa diverifikasi.
- Kantor fisik jelas, bukan hanya nomor WhatsApp.
- Menjelaskan tahapan seleksi secara terbuka.
- Tidak menjanjikan "pasti berangkat".
- Tidak meminta biaya penempatan dari pelaut.
- Memberikan bukti tanda terima saat menerima dokumen.

## Ciri agen yang perlu dicurigai

- Menjanjikan keberangkatan cepat tanpa seleksi.
- Meminta transfer ke rekening pribadi.
- Menekan kamu untuk segera membayar hari itu juga.
- Menahan paspor atau ijazah asli.
- Tidak mau menyebut nama perusahaan dan nomor izin.
- Menawarkan "kursus wajib" yang mahal tanpa rincian.

## Kenapa pengecekan ini penting

Karena kerugiannya bukan hanya uang. Ada kandidat yang kehilangan dokumen asli, tertahan di luar negeri tanpa kontrak yang jelas, atau bekerja dengan upah yang tidak sesuai janji. Semuanya berawal dari agen yang tidak terverifikasi.

Pengecekan lima menit jauh lebih murah daripada memperbaiki masalah yang butuh bertahun-tahun.

## Setelah agen terverifikasi

Setelah yakin agennya resmi, barulah kamu fokus pada hal yang bisa kamu kendalikan: kemampuan bahasa Inggris, keterampilan departemen, dan kesiapan wawancara. Itu tiga hal yang menentukan apakah kamu lolos seleksi.

Baca juga [aturan biaya penempatan menurut MLC 2006](/blog/biaya-penempatan-dilarang-mlc-2006/) dan [rincian biaya dokumen kru kapal pesiar](/blog/biaya-asli-jadi-kru-kapal-pesiar/).

{{cta}}

## Langkah berikutnya

Siapkan dirimu sebelum agen membuka seleksi: [program 12 minggu](/program/kapal-pesiar/) di Kampung Inggris Pare melatih praktik departemen, bahasa Inggris layanan tamu, dan simulasi interview.
', 'Agensi & Legal', 'briefcase', '/assets/front-office.webp', '[{"q":"Apa itu SIUKAK?","a":"Surat Izin Usaha Kegiatan Angkatan Kerja Kapal (istilah lapangan untuk izin penyalur pelaut). Daftar agen berizin dipublikasikan di portal dokumen pelaut Direktorat Jenderal Perhubungan Laut."},{"q":"Apakah semua agen kapal pesiar harus punya izin?","a":"Ya. Hanya agen yang memiliki izin resmi yang boleh menyalurkan dan menempatkan pelaut. Agen tanpa izin berisiko menipu dan tidak dilindungi aturan."},{"q":"Bagaimana cara cek agen secara online?","a":"Buka portal dokumen pelaut Ditjen Hubla, cari daftar agen berizin, lalu cocokkan nama perusahaan, alamat, dan nomor izinnya. Jika ragu, tanyakan langsung ke kantor pelayaran atau Dinas terkait."},{"q":"Apa ciri agen yang patut dicurigai?","a":"Meminta biaya penempatan besar, menjanjikan ''pasti berangkat'', meminta transfer ke rekening pribadi, menahan dokumen asli, dan tidak mau menunjukkan izin atau alamat kantor yang jelas."}]', 'published', 'Cara Cek Agensi Kapal Pesiar Resmi via SIUKAK', 'Langkah mengecek apakah agen penyalur kru kapal pesiar punya izin SIUKAK di Ditjen Hubla, plus ciri agen resmi dan agen tanpa izin.', '2027-01-07T08:00:00.000Z', '2027-01-07T08:00:00.000Z', '2027-01-07T08:00:00.000Z');
-- 2027-01-09 (terjadwal): 7 Modus Penipuan Lowongan Kapal Pesiar dan Cara Mengenalnya
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('modus-penipuan-lowongan-kapal-pesiar', '7 Modus Penipuan Lowongan Kapal Pesiar dan Cara Mengenalnya', 'Dari ''pasti berangkat'' sampai penahanan dokumen asli: tujuh modus penipuan lowongan kapal pesiar dan cara mengenalinya sebelum kamu kehilangan uang.', 'Lowongan kapal pesiar adalah lahan subur bagi penipu: korbannya banyak, prosesnya lama, dan calon krunya sering tidak tahu aturan. Berikut tujuh modus yang paling sering muncul, beserta ciri yang bisa kamu kenali.

## 1. "Dijamin berangkat"

Penipu menjanjikan kamu pasti berangkat, tanpa seleksi, asalkan membayar sejumlah uang. Padahal tidak ada pihak yang bisa menjamin keberangkatan. Semua seleksi melalui wawancara dan keputusan perusahaan.

**Ciri:** ada kata "dijamin", "pasti berangkat", "tanpa seleksi", "kuota terbatas".

## 2. Biaya penempatan

Mereka meminta biaya penempatan atau biaya jaminan dengan alasan "untuk administrasi agen". Padahal agen yang sah tidak memungut biaya rekrutmen dari pelaut.

**Ciri:** nominal jutaan rupiah, diminta setelah kamu dinyatakan lolos.

## 3. Kursus wajib dari pihak tak jelas

Kamu diminta mengikuti "kursus wajib" yang mahal di lembaga tertentu sebelum bisa melamar. Lembaganya tidak jelas, tidak berizin, dan sertifikatnya tidak diakui.

**Ciri:** kursus hanya bisa di tempat itu, tidak ada pilihan lain, dan harganya jauh di atas pasar.

## 4. Tiket dan visa di muka

Mereka meminta uang untuk tiket pesawat atau visa sebelum ada kontrak dan jaminan kerja. Setelah dibayar, mereka menghilang atau menunda tanpa batas.

**Ciri:** kamu diminta transfer untuk tiket, padahal belum ada dokumen resmi apa pun.

## 5. Penahanan dokumen asli

Paspor atau ijazah asli diminta "untuk diproses", lalu ditahan. Kamu kehilangan kendali atas dokumenmu dan ditekan untuk membayar lebih.

**Ciri:** mereka menolak memberikan tanda terima, atau melarang kamu memfotokopi dokumen.

## 6. Lowongan palsu dengan nama perusahaan besar

Mereka memasang nama perusahaan kapal pesiar ternama di iklan, padahal tidak ada hubungan resmi. Korbannya percaya karena namanya besar.

**Ciri:** alamat email bukan domain resmi perusahaan, nomor kontak pribadi, dan tidak ada tautan ke kanal karier resmi.

## 7. Investasi atau titipan

Mereka menawarkan "investasi" untuk biaya keberangkatan yang nanti dikembalikan, atau meminta titipan uang dengan janji keuntungan. Ini modus yang paling merugikan.

**Ciri:** ada janji pengembalian uang, skema berjenjang, dan tekanan untuk merekrut orang lain.

## Cara melindungi diri

- Cek izin agen sebelum membayar apa pun.
- Minta rincian biaya tertulis dan bandingkan dengan agen lain.
- Jangan menyerahkan dokumen asli tanpa tanda terima.
- Jangan transfer ke rekening pribadi.
- Simpan semua bukti percakapan dan pembayaran.
- Ingat: biaya penempatan bukan hal wajar.

## Kalau kamu merasa tertipu

Kumpulkan bukti, catat kronologi, lalu laporkan ke kepolisian atau lembaga perlindungan konsumen. Jangan mencoba menyelesaikan sendiri dengan cara yang melanggar hukum.

Baca juga [cara cek agensi resmi](/blog/cara-cek-agensi-resmi-siukak/) dan [aturan MLC 2006 tentang biaya penempatan](/blog/biaya-penempatan-dilarang-mlc-2006/).

{{cta}}

## Langkah berikutnya

Daripada mengejar janji, siapkan dirimu untuk seleksi yang sebenarnya: [program 12 minggu](/program/kapal-pesiar/) melatih praktik departemen, bahasa Inggris layanan tamu, dan simulasi interview.
', 'Agensi & Legal', 'shield', '/assets/simulasi-interview.webp', '[{"q":"Bagaimana cara tahu lowongan kapal pesiar itu asli?","a":"Cek apakah agennya berizin, apakah lowongan tercantum di kanal resmi perusahaan atau agen, dan apakah prosesnya melibatkan seleksi. Lowongan yang menjanjikan langsung berangkat tanpa seleksi hampir pasti palsu."},{"q":"Apakah penipu selalu meminta uang di awal?","a":"Tidak selalu. Ada yang meminta biaya ''kursus wajib'', ''administrasi'', atau ''jaminan'' di tengah proses. Yang perlu dicurigai adalah permintaan biaya penempatan atau jaminan, karena itu tidak wajar."},{"q":"Apa yang harus dilakukan jika sudah tertipu?","a":"Kumpulkan semua bukti transaksi, percakapan, dan identitas pelaku, lalu laporkan ke kepolisian atau instansi perlindungan konsumen. Jangan menyebarkan data pribadi pelaku secara liar karena bisa menimbulkan masalah hukum baru."},{"q":"Apakah biaya pelatihan juga termasuk penipuan?","a":"Tidak, selama pelatihan benar-benar diberikan, lembaganya berizin, dan biayanya wajar. Yang menipu adalah biaya yang dijanjikan sebagai jaminan pekerjaan."}]', 'published', '7 Modus Penipuan Lowongan Kapal Pesiar', 'Tujuh modus penipuan lowongan kapal pesiar: jaminan berangkat, kursus wajib, tiket, dokumen ditahan. Kenali cirinya dan cara melindungi diri.', '2027-01-09T08:00:00.000Z', '2027-01-09T08:00:00.000Z', '2027-01-09T08:00:00.000Z');
-- 2027-01-12 (terjadwal): 25 Pertanyaan Interview Kapal Pesiar dan Contoh Jawaban
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('pertanyaan-interview-kapal-pesiar-dan-jawaban', '25 Pertanyaan Interview Kapal Pesiar dan Contoh Jawaban', '25 pertanyaan interview kapal pesiar yang paling sering muncul, dikelompokkan per jenis, lengkap dengan kerangka jawaban dan contoh singkat.', 'Interview kapal pesiar tidak jauh berbeda dengan interview hotel: yang dicari adalah orang yang bisa melayani tamu dengan ramah, bekerja dalam tim, dan tahan tekanan. Bedanya, semuanya dilakukan dalam bahasa Inggris dan biasanya lewat beberapa tahap.

Berikut 25 pertanyaan yang paling sering muncul, dikelompokkan supaya mudah dilatih. Versi cetaknya, lengkap dengan 30 pertanyaan, lima contoh jawaban, dan lembar catatan latihan, bisa diunduh gratis di [Lembar Latihan Interview Kapal Pesiar](/latihan-interview-kapal-pesiar/).

## A. Pertanyaan pembuka

1. **Tell me about yourself.** Jawab 45–60 detik: siapa kamu, pengalaman atau pelatihan yang relevan, dan kenapa melamar posisi ini.
2. **Why do you want to work on a cruise ship?** Sebut alasan yang spesifik: suka melayani tamu, ingin bekerja dengan orang dari berbagai negara, ingin mengembangkan karier.
3. **Why should we hire you?** Jawab dengan dua kekuatan yang relevan dengan posisi dan satu bukti.
4. **What do you know about our company?** Sebut nama perusahaan, jenis kapal, dan rute utama.
5. **What do you know about this position?** Jelaskan tugas utama posisi yang dilamar.

## B. Pertanyaan pengalaman dan keterampilan

6. **Describe your work experience.** Fokus pada tugas yang relevan dengan posisi.
7. **Have you worked in a team?** Beri contoh singkat dan hasilnya.
8. **What is your biggest strength?** Pilih satu yang berhubungan dengan layanan tamu.
9. **What is your weakness?** Sebut kelemahan nyata dan langkah yang kamu lakukan untuk memperbaikinya.
10. **Are you comfortable working long hours?** Jawab jujur, sebut kesiapan fisik dan pengalamanmu.
11. **How do you handle stress?** Beri contoh situasi sibuk dan cara kamu tetap tenang.
12. **What would you do if a guest complains?** Dengarkan, minta maaf, cari solusi, laporkan.

## C. Pertanyaan situasional

13. **A guest is angry about the room. What do you do?**
14. **You see a colleague doing something wrong. What do you do?**
15. **A guest asks for something you cannot provide. How do you respond?**
16. **Your supervisor gives an instruction you do not understand. What do you do?**
17. **You have two tasks at the same time. How do you prioritize?**

## D. Pertanyaan kepribadian dan kesiapan

18. **Are you willing to work far from home for months?**
19. **How do you adapt to a new culture?**
20. **Do you have any health conditions we should know about?**
21. **Are you willing to share a cabin?**
22. **What do you do in your free time?**

## E. Pertanyaan penutup

23. **Why did you leave your previous job?**
24. **Where do you see yourself in three years?**
25. **Do you have any questions for us?** Siapkan satu atau dua pertanyaan tentang pelatihan atau jadwal.

## Kerangka jawaban yang aman

Gunakan pola **situasi–tugas–tindakan–hasil** untuk pertanyaan pengalaman:

- **Situasi:** kapan dan di mana.
- **Tugas:** apa tanggung jawabmu.
- **Tindakan:** apa yang kamu lakukan.
- **Hasil:** apa dampaknya.

Untuk pertanyaan situasional, gunakan urutan **dengar–maaf–solusi–lapor**.

## Yang dinilai pewawancara

- Kejelasan berbicara, bukan aksen.
- Keramahan dan senyum.
- Kejujuran, termasuk saat tidak tahu jawaban.
- Kesiapan mental bekerja jauh dari keluarga.
- Pengetahuan dasar tentang posisi yang dilamar.

## Kesalahan yang sering terjadi

- Menghafal jawaban sampai terdengar kaku.
- Menjawab terlalu panjang tanpa inti.
- Mengklaim pengalaman yang tidak dimiliki.
- Tidak bisa menjelaskan tugas posisi yang dilamar.
- Tidak bertanya apa pun di akhir wawancara.

Baca juga [7 modus penipuan lowongan kapal pesiar](/blog/modus-penipuan-lowongan-kapal-pesiar/) dan [tips lolos interview kapal pesiar](/blog/tips-lolos-interview-kapal-pesiar/).

{{cta}}

## Langkah berikutnya

Latih jawabanmu dengan simulasi interview. Di [program 12 minggu](/program/kapal-pesiar/) kamu berlatih mock interview dan bahasa Inggris layanan tamu sebelum menghadapi wawancara sebenarnya.
', 'Interview & Marlins', 'message', '/assets/simulasi-interview.webp', '[{"q":"Apakah interview kapal pesiar selalu dalam bahasa Inggris?","a":"Hampir selalu. Wawancara awal bisa dilakukan agen dalam bahasa Indonesia, tetapi wawancara dengan perusahaan biasanya dalam bahasa Inggris, termasuk pertanyaan teknis sesuai departemen."},{"q":"Berapa lama interview berlangsung?","a":"Biasanya 20–45 menit, tergantung posisi dan perusahaan. Bisa terdiri dari beberapa tahap: wawancara bahasa, wawancara teknis, dan tes praktik."},{"q":"Kalau belum lancar bahasa Inggris, apakah masih bisa lolos?","a":"Bisa, kalau kamu bisa menjawab dengan jelas dan jujur. Yang dinilai adalah kemampuan berkomunikasi, bukan aksen. Latihan menjawab pertanyaan umum berulang kali sangat membantu."},{"q":"Apa pertanyaan yang paling menentukan?","a":"Biasanya ''tell me about yourself'' dan ''why do you want to work on a cruise ship''. Keduanya menunjukkan apakah kamu benar-benar memahami pekerjaan atau hanya ikut-ikutan."}]', 'published', '25 Pertanyaan Interview Kapal Pesiar + Contoh Jawaban', 'Daftar 25 pertanyaan interview kapal pesiar yang sering keluar, dari perkenalan sampai pertanyaan situasional, beserta kerangka jawabannya.', '2027-01-12T08:00:00.000Z', '2027-01-12T08:00:00.000Z', '2027-01-12T08:00:00.000Z');
-- 2027-01-14 (terjadwal): Apa Itu Marlins Test dan Kenapa Diminta Saat Interview?
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('apa-itu-marlins-test', 'Apa Itu Marlins Test dan Kenapa Diminta Saat Interview?', 'Mengenal Marlins Test: tes bahasa Inggris maritim yang dipakai industri pelayaran dan kapal pesiar, isi tesnya, dan cara mempersiapkan diri.', 'Kalau kamu pernah melihat persyaratan lowongan kru kapal pesiar yang menyebut "Marlins", itu bukan nama perusahaan pelayaran. Itu nama tes bahasa Inggris yang dipakai di industri maritim.

## Apa itu Marlins Test

Marlins Test adalah tes bahasa Inggris yang dirancang untuk industri pelayaran, termasuk kapal pesiar. Tes ini dikembangkan oleh Marlins dan kini menjadi bagian dari Ocean Technologies Group. Ada beberapa versi, antara lain untuk pelaut, untuk pekerja lepas pantai, dan untuk kru kapal pesiar.

Tes ini diakui di industri dan digunakan sebagai salah satu cara mengukur kemampuan bahasa Inggris calon kru. Karena itu banyak agen dan perusahaan memintanya, terutama untuk posisi yang berhubungan langsung dengan tamu.

## Kenapa dipakai

Karena di kapal, bahasa Inggris bukan hanya soal percakapan sehari-hari. Kru harus memahami instruksi keselamatan, prosedur darurat, istilah teknis, dan permintaan tamu dari berbagai negara. Marlins mengukur kemampuan bahasa Inggris dalam konteks itu.

## Apa yang diuji

Secara umum, tes ini mencakup:

- **Pemahaman instruksi** dan prosedur keselamatan.
- **Kosakata maritim dan layanan** yang dipakai sehari-hari di kapal.
- **Pemahaman percakapan** dalam situasi kerja.
- **Tata bahasa dan kosakata umum** dalam konteks profesional.

Soalnya bertema maritim, jadi kamu perlu terbiasa dengan istilah seperti muster station, safety drill, gangway, cabin, galley, dan sebagainya.

## Bedanya dengan tes bahasa Inggris biasa

Tes bahasa Inggris umum mengukur kemampuan akademik atau percakapan sehari-hari. Marlins lebih spesifik: konteksnya kapal dan layanan. Karena itu, orang yang bahasa Inggrisnya lumayan bisa kesulitan kalau tidak terbiasa dengan istilah teknisnya.

## Cara mempersiapkan diri

1. **Kuasai kosakata departemen** yang kamu lamar: housekeeping, F&B service, atau galley.
2. **Biasakan mendengar** instruksi keselamatan dan percakapan layanan dalam bahasa Inggris.
3. **Latihan soal** dari platform resmi Marlins bila tersedia.
4. **Latih menjawab** pertanyaan wawancara dengan kalimat sederhana yang jelas.
5. **Jangan menghafal**, tetapi pahami pola pertanyaan.

## Apakah harus ambil les khusus Marlins

Tidak wajib. Yang penting adalah kemampuan bahasa Inggris yang benar-benar dipakai di kapal. Program pelatihan yang baik biasanya sudah memasukkan latihan bahasa Inggris layanan tamu dan simulasi tes ke dalam kurikulum.

Di [program 12 minggu SAIL Academy Pare](/program/kapal-pesiar/), peserta berlatih bahasa Inggris layanan tamu, praktik departemen, dan simulasi Marlins sebelum menghadapi wawancara.

Baca juga [25 pertanyaan interview kapal pesiar](/blog/pertanyaan-interview-kapal-pesiar-dan-jawaban/) dan [tips lolos interview kapal pesiar](/blog/tips-lolos-interview-kapal-pesiar/).

{{cta}}

## Langkah berikutnya

Kalau kamu ingin tahu apakah kemampuan bahasa Inggrismu sudah cukup untuk interview, mulai dari [cek kelayakan 1 menit](/pendaftaran/) atau lihat [program Marlins & Interview Sprint](/program/bahasa-inggris-hospitality/).
', 'Interview & Marlins', 'globe', '/assets/kelas-english.webp', '[{"q":"Apakah Marlins Test wajib untuk semua posisi?","a":"Tidak selalu. Beberapa perusahaan meminta hasil tes bahasa Inggris untuk posisi tertentu, terutama yang berhubungan langsung dengan tamu. Namun kemampuan bahasa Inggris tetap dinilai di semua posisi."},{"q":"Apakah ada contoh soal Marlins Test?","a":"Platform resmi Marlins menyediakan latihan (practice test). Soalnya bertema maritim dan layanan: instruksi keselamatan, situasi di kapal, kosakata kerja, dan pemahaman percakapan."},{"q":"Berapa skor Marlins yang dibutuhkan?","a":"Tidak ada angka tunggal yang berlaku untuk semua perusahaan. Setiap perusahaan menetapkan standar sendiri sesuai posisi. Yang penting adalah berlatih memahami soal bertema maritim, bukan sekadar grammar."},{"q":"Apakah bisa berlatih Marlins tanpa kursus mahal?","a":"Bisa. Platform resmi Marlins menyediakan practice test. Kamu juga bisa berlatih memahami instruksi keselamatan, kosakata departemen, dan percakapan layanan tamu."}]', 'published', 'Apa Itu Marlins Test? Panduan Tes Bahasa Inggris Kru', 'Marlins Test adalah tes bahasa Inggris maritim yang dipakai industri kapal pesiar. Kenapa diuji, apa isinya, dan cara berlatih sebelum interview.', '2027-01-14T08:00:00.000Z', '2027-01-14T08:00:00.000Z', '2027-01-14T08:00:00.000Z');
-- 2027-01-16 (terjadwal): Cara Menjawab "Tell Me About Yourself" di Interview Kapal Pesiar
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('cara-menjawab-tell-me-about-yourself', 'Cara Menjawab "Tell Me About Yourself" di Interview Kapal Pesiar', 'Pertanyaan pertama yang paling sering membuat gugup: tell me about yourself. Ini kerangka 45–60 detik dan contoh jawaban untuk dua jalur.', '"Tell me about yourself" hampir selalu menjadi pertanyaan pertama. Ini juga pertanyaan yang paling sering dijawab terlalu panjang, terlalu pribadi, atau terlalu gugup. Padahal strukturnya sederhana.

## Kerangka 45–60 detik

Gunakan pola **present – past – future**:

- **Present:** siapa kamu sekarang dan apa yang sedang kamu siapkan.
- **Past:** pengalaman, pelatihan, atau praktik yang relevan.
- **Future:** kenapa kamu melamar posisi ini dan apa kontribusimu.

Tiga bagian itu cukup. Jangan bercerita tentang keluarga, hobi, atau riwayat sekolah dari SD.

## Contoh untuk jalur F&B Service

> Good morning. My name is [nama], I am 21 years old and I come from [kota]. I have just finished a 12-week hospitality training program in Pare, where I practiced F&B service, table setup, and guest service English. Before that, I helped at my uncle''s restaurant for six months, taking orders and serving guests. I am applying for the assistant waiter position because I enjoy working with people and I want to build my career on a cruise ship.

Perhatikan: singkat, konkret, dan menyebut posisi yang dilamar.

## Contoh untuk jalur Housekeeping

> Good morning. My name is [nama], I am 20 years old. I recently completed a hospitality training program where I learned room cleaning standards, bed making, and guest service English. I also did an internship at a hotel in [kota] for three months, where I handled guest rooms and public areas. I would like to join as a room attendant because I am detail-oriented and I enjoy making guests comfortable.

## Kesalahan yang harus dihindari

- Bercerita terlalu panjang sampai lebih dari dua menit.
- Membaca catatan atau terlihat menghafal.
- Menyebut gaji atau fasilitas di awal.
- Mengklaim pengalaman yang tidak benar.
- Tidak menyebut posisi yang dilamar.

## Cara berlatih

1. Tulis jawabanmu dalam tiga bagian tadi.
2. Baca keras-keras, lalu rekam.
3. Dengarkan rekamanmu: apakah terlalu cepat, terlalu pelan, atau berbelit.
4. Latih di depan teman atau instruktur.
5. Ulangi sampai terdengar natural, bukan hafalan.

## Pertanyaan lanjutan yang mungkin muncul

- "Why do you want to work on a cruise ship?"
- "What do you know about this position?"
- "What is your biggest strength?"

Siapkan jawaban singkat untuk ketiganya, karena biasanya ditanyakan tepat setelah perkenalan.

Baca juga [25 pertanyaan interview kapal pesiar](/blog/pertanyaan-interview-kapal-pesiar-dan-jawaban/) dan [apa itu Marlins Test](/blog/apa-itu-marlins-test/).

{{cta}}

## Langkah berikutnya

Latih perkenalanmu dengan umpan balik langsung. Di [program 12 minggu](/program/kapal-pesiar/) kamu berlatih mock interview bersama instruktur sebelum menghadapi wawancara sebenarnya.
', 'Interview & Marlins', 'message', '/assets/simulasi-interview.webp', '[{"q":"Berapa lama sebaiknya menjawab tell me about yourself?","a":"Sekitar 45–60 detik. Cukup untuk memperkenalkan diri, pengalaman relevan, dan alasan melamar tanpa membuat pewawancara bosan."},{"q":"Apakah boleh menceritakan kehidupan pribadi?","a":"Tidak perlu. Fokus pada hal yang relevan dengan posisi: pendidikan, pelatihan, pengalaman kerja atau praktik, dan kesiapanmu."},{"q":"Bagaimana kalau belum punya pengalaman kerja?","a":"Sebut pelatihan, praktik, kegiatan organisasi, atau pengalaman magang. Yang penting menunjukkan kamu punya dasar dan mau belajar."},{"q":"Apakah harus menyebut nama perusahaan?","a":"Sebut nama posisi dan perusahaan atau jalur yang dilamar. Menunjukkan kamu tahu apa yang kamu lamar memberi kesan serius."}]', 'published', 'Cara Menjawab Tell Me About Yourself Interview Kapal Pesiar', 'Kerangka jawaban Tell Me About Yourself untuk interview kapal pesiar: present, past, future, 45–60 detik, plus contoh untuk waiter dan housekeeping.', '2027-01-16T08:00:00.000Z', '2027-01-16T08:00:00.000Z', '2027-01-16T08:00:00.000Z');
-- 2027-01-19 (terjadwal): 7 Cara Latihan Interview Bahasa Inggris Sebelum Wawancara Agen
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('latihan-interview-bahasa-inggris-7-cara', '7 Cara Latihan Interview Bahasa Inggris Sebelum Wawancara Agen', 'Latihan interview bahasa Inggris tidak harus mahal. Tujuh cara ini bisa kamu mulai hari ini, dari merekam diri sampai bank cerita STAR.', 'Banyak kandidat sudah bisa bahasa Inggris, tetapi tetap gugup saat interview karena tidak terbiasa menjawab pertanyaan dalam situasi tertekan. Masalahnya bukan kemampuan, melainkan latihan. Tujuh cara berikut bisa kamu mulai hari ini.

## 1. Rekam diri sendiri

Rekam jawabanmu dengan ponsel. Dengarkan ulang. Kamu akan sadar bagian mana yang terlalu cepat, terlalu panjang, atau terdengar ragu. Ini cara termurah untuk memperbaiki diri.

## 2. Pakai kerangka, bukan hafalan

Hafalan membuat jawaban terdengar kaku dan mudah blank. Pakai kerangka, misalnya situasi–tugas–tindakan–hasil untuk pertanyaan pengalaman. Dengan kerangka, kamu bisa menjawab variasi pertanyaan tanpa menghafal.

## 3. Buat bank cerita

Siapkan 4–5 cerita pengalaman yang bisa dipakai untuk berbagai pertanyaan: kerja tim, menangani tamu sulit, bekerja di bawah tekanan, belajar hal baru, dan kegagalan yang membuatmu belajar. Satu cerita bisa dipakai untuk beberapa pertanyaan.

## 4. Shadowing

Dengarkan percakapan atau video interview dalam bahasa Inggris, lalu ulangi kalimatnya dengan intonasi yang sama. Teknik ini membantu kelancaran dan pengucapan tanpa perlu les mahal.

## 5. Latihan dengan teman atau kelompok

Minta teman bertanya secara acak, bukan berurutan. Ini melatihmu menjawab tanpa persiapan. Kalau tidak ada teman, ikut kelompok belajar atau kelas daring.

## 6. Simulasi interview penuh

Lakukan simulasi dari awal sampai akhir: sapa, perkenalan, pertanyaan teknis, pertanyaan situasional, sampai kamu bertanya balik. Simulasi penuh membantu mengurangi gugup saat wawancara sebenarnya.

## 7. Kebiasaan 15 menit sehari

Lebih baik 15 menit setiap hari daripada 3 jam sekali seminggu. Gunakan waktu untuk mengulang jawaban, kosakata departemen, atau mendengar percakapan.

## Kesalahan latihan yang harus dihindari

- Menghafal jawaban kata per kata.
- Latihan hanya sekali sebelum wawancara.
- Tidak pernah merekam atau mendengar ulang.
- Fokus pada grammar sampai lupa isi jawaban.
- Tidak berlatih pertanyaan teknis sesuai departemen.

## Latihan yang terarah lebih cepat

Kalau kamu ingin umpan balik langsung, [program 12 minggu](/program/kapal-pesiar/) menyiapkan mock interview, bahasa Inggris layanan tamu, dan simulasi Marlins. Untuk yang ingin fokus interview saja, lihat [Marlins & Interview Sprint](/program/bahasa-inggris-hospitality/).

Baca juga [25 pertanyaan interview kapal pesiar](/blog/pertanyaan-interview-kapal-pesiar-dan-jawaban/) dan [cara menjawab tell me about yourself](/blog/cara-menjawab-tell-me-about-yourself/).

{{cta}}
', 'Interview & Marlins', 'message', '/assets/simulasi-interview.webp', '[{"q":"Berapa lama waktu yang dibutuhkan untuk latihan interview?","a":"Dengan latihan 30–45 menit sehari, banyak kandidat merasa cukup siap dalam 3–4 minggu. Yang penting konsisten dan ada umpan balik."},{"q":"Apakah perlu guru les khusus?","a":"Tidak wajib. Kamu bisa mulai dengan merekam diri dan berlatih dengan teman. Kalau ingin umpan balik yang lebih terarah, ikut simulasi interview bersama instruktur lebih efektif."},{"q":"Apakah harus fasih sebelum interview?","a":"Tidak. Yang dinilai adalah kejelasan dan keramahan, bukan aksen. Kalimat sederhana yang jelas lebih baik daripada kalimat rumit yang terputus-putus."},{"q":"Bagaimana cara berlatih kalau tidak punya teman?","a":"Rekam diri dengan ponsel, gunakan pertanyaan dari daftar interview, dan evaluasi jawabanmu. Bisa juga bergabung dengan kelompok belajar atau kelas daring."}]', 'published', '7 Cara Latihan Interview Bahasa Inggris Kru Kapal Pesiar', 'Tujuh cara latihan interview bahasa Inggris yang efektif: rekam diri, shadowing, mock interview, bank cerita STAR, dan kebiasaan 15 menit sehari.', '2027-01-19T08:00:00.000Z', '2027-01-19T08:00:00.000Z', '2027-01-19T08:00:00.000Z');
-- 2027-01-21 (terjadwal): Housekeeping vs F&B Service: Jalur Mana yang Cocok?
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('housekeeping-vs-fb-service', 'Housekeeping vs F&B Service: Jalur Mana yang Cocok?', 'Dua jalur paling banyak dibuka untuk pemula: Housekeeping dan F&B Service. Bandingkan ritme kerja, jenjang, dan cara memilihnya.', 'Kalau kamu sudah yakin ingin bekerja di kapal pesiar, pertanyaan berikutnya biasanya: departemen apa? Dua pintu yang paling banyak dibuka untuk pemula adalah Housekeeping dan F&B Service.

Artikel ini bukan panduan tugas per departemen. Tugas harian F&B Service — mulai dari beda waiter dan assistant waiter sampai sequence of service — sudah dibahas terpisah di [panduan F&B Service di kapal pesiar](/blog/fb-service-kapal-pesiar/). Di sini fokusnya satu: membantumu memilih jalur, supaya tidak salah masuk lalu berhenti di tengah jalan.

## Beda inti keduanya

**Housekeeping** menjual kenyamanan kamar dan area publik. Ukuran keberhasilannya adalah apakah tamu masuk ke kamar yang bersih, rapi, dan berfungsi — tanpa perlu bertanya apa pun.

**F&B Service** menjual pengalaman makan. Ukuran keberhasilannya adalah apakah tamu merasa dilayani dengan cepat, ramah, dan tanpa salah pesanan, sering kali sambil restoran penuh.

Perbedaan itu yang menentukan ritme kerja harianmu. Housekeeping lebih banyak bekerja mandiri dengan target jumlah kamar, sedangkan F&B Service bekerja dalam tim kecil dengan ritme yang mengikuti jam makan tamu.

## Perbandingan singkat

| Aspek | Housekeeping | F&B Service |
| --- | --- | --- |
| Interaksi dengan tamu | Sedang | Tinggi |
| Bahasa Inggris aktif | Sedang | Tinggi |
| Kerja fisik | Tinggi | Sedang–tinggi |
| Kerja tim | Sedang | Tinggi |
| Jalur masuk pemula | Room attendant, public area attendant | Assistant waiter, bar utility |
| Jenjang berikutnya | Supervisor, asst. manager | Waiter, bartender, supervisor |
| Tekanan utama | Target kamar per shift | Restoran ramai dan jam padat |

## Kalau kamu memilih F&B Service

Kamu akan banyak berbicara: menjelaskan menu, menanyakan alergi, menangani keluhan, dan menjawab pertanyaan tamu dalam bahasa Inggris. Posisi pemula yang realistis adalah assistant waiter, bukan waiter — waiter biasanya butuh pengalaman fine dining lebih dulu.

Tugas harian, urutan layanan, istilah restoran, dan checklist persiapan F&B dibahas lengkap di [F&B Service di kapal pesiar: tugas waiter dan cara menyiapkan diri](/blog/fb-service-kapal-pesiar/). Jalur pelatihannya ada di [program F&B Service](/program/food-beverage/).

## Kalau kamu memilih Housekeeping

Kamu bekerja dengan standar yang jelas dan hasil yang terlihat: kamar selesai dalam waktu tertentu, rapi, dan sesuai urutan. Cocok kalau kamu teliti, sabar, nyaman bekerja dengan prosedur, dan lebih suka menyelesaikan pekerjaan sendiri.

Jenjangnya jelas: room attendant atau public area attendant, lalu supervisor, asisten manajer, dan manajer departemen. Jalur pelatihannya ada di [program Housekeeping](/program/housekeeping/).

## Cara memilih

Tanyakan pada dirimu, jujur saja:

- Kamu lebih nyaman bekerja mandiri atau dalam tim kecil yang terus berinteraksi?
- Kamu lebih suka prosedur jelas yang berulang atau percakapan yang berubah setiap saat?
- Kamu nyaman berbicara bahasa Inggris sepanjang shift?
- Kamu teliti dengan detail kecil, atau lebih kuat di keramahan dan kecepatan?

Kalau suka ketelitian dan prosedur, Housekeeping lebih cocok. Kalau suka berbicara dan bergaul, F&B Service lebih pas.

## Yang sama di kedua jalur

Apa pun pilihannya, tiga hal ini tetap berlaku:

- **Bahasa Inggris praktis** dipakai di dua-duanya, hanya porsinya berbeda.
- **Latihan praktik** lebih menentukan daripada teori. Di [program 12 minggu](/program/kapal-pesiar/) peserta memilih satu jalur sejak awal dan berlatih praktik departemen sesuai standar hotel.
- **Dokumen dan biaya** sama untuk kedua jalur. Rinciannya ada di [halaman biaya](/biaya/), dan totalnya bisa dihitung di [kalkulator biaya](/kalkulator-biaya/).

Daftar posisi lain di kapal beserta tugasnya bisa kamu baca di [posisi di kapal pesiar](/blog/posisi-di-kapal-pesiar/), dan gambaran karier di darat ada di [prospek kerja perhotelan](/blog/prospek-kerja-perhotelan/). Kalau masih ragu, mulai dari [cek kelayakan 1 menit](/pendaftaran/).

{{cta}}
', 'Karier Kapal Pesiar', 'briefcase', '/assets/fb-service.webp', '[{"q":"Jalur mana yang lebih mudah untuk pemula?","a":"Keduanya terbuka untuk pemula. Housekeeping biasanya lebih terstruktur dan cocok untuk yang teliti, sedangkan F&B Service lebih banyak berinteraksi dengan tamu dan cocok untuk yang suka berbicara."},{"q":"Apakah bisa pindah jalur setelah bekerja?","a":"Bisa, tetapi tidak selalu mudah. Pindah departemen biasanya butuh pengalaman, pelatihan tambahan, dan persetujuan perusahaan."},{"q":"Apakah F&B Service harus jago bahasa Inggris?","a":"Bahasa Inggris komunikatif sangat membantu karena berhubungan langsung dengan tamu. Untuk Housekeeping, bahasa Inggris tetap dibutuhkan untuk memahami instruksi dan berkomunikasi dengan tamu di koridor."},{"q":"Jalur mana yang jenjang kariernya lebih cepat?","a":"Keduanya punya jenjang. F&B Service sering terlihat lebih cepat karena banyak posisi antara, tetapi promosi tetap tergantung kinerja dan kebutuhan kapal."}]', 'published', 'Housekeeping vs F&B Service: Pilih Jalur Mana?', 'Bandingkan ritme kerja, jenjang, dan tekanan harian Housekeeping vs F&B Service di kapal pesiar, plus cara memilih jalur sesuai kepribadianmu.', '2027-01-21T08:00:00.000Z', '2027-01-21T08:00:00.000Z', '2027-01-21T08:00:00.000Z');
-- 2027-01-23 (terjadwal): Kontrak Kerja Kru Kapal Pesiar: PKL, MLC 2006, dan Hakmu
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('kontrak-kerja-kru-pkl-mlc', 'Kontrak Kerja Kru Kapal Pesiar: PKL, MLC 2006, dan Hakmu', 'Sebelum tanda tangan kontrak, pahami dulu: apa itu PKL, isi kontrak kru kapal pesiar, jam kerja, cuti, repatriasi, dan hak menurut MLC 2006.', 'Kontrak kerja adalah hal yang paling sering dilewati karena dibaca tergesa-gesa saat sudah ingin berangkat. Padahal kontrak adalah satu-satunya dokumen yang melindungi kamu selama berbulan-bulan di laut.

## Apa itu PKL

PKL (Perjanjian Kerja Laut) adalah perjanjian kerja tertulis antara pelaut dan pemilik kapal atau perwakilannya. Di Indonesia, penempatan pelaut harus didasarkan pada PKL yang sah. Jadi jangan mau diberangkatkan hanya dengan janji lisan atau pesan WhatsApp.

## Isi kontrak yang wajib ada

- Identitas kamu dan pemilik kapal atau perusahaan.
- Nama kapal dan posisi yang kamu tempati.
- Upah pokok, tunjangan, dan cara pembayaran.
- Jam kerja dan waktu istirahat.
- Durasi kontrak.
- Cuti tahunan.
- Repatriasi (pemulangan) ke negara asal.
- Asuransi dan layanan kesehatan.
- Prosedur pengaduan di atas kapal.

Kalau ada yang kosong atau tidak jelas, tanyakan sebelum tanda tangan. Jangan pernah menandatangani kontrak berbahasa asing yang tidak kamu pahami tanpa terjemahan.

## Jam kerja dan istirahat

MLC 2006 menetapkan batas jam kerja dan waktu istirahat: minimal 10 jam istirahat dalam 24 jam, dan 77 jam dalam 7 hari. Jam kerja di kapal memang padat, tetapi ada batas yang harus dihormati.

## Cuti dan repatriasi

Cuti tahunan minimal 2,5 hari kalender per bulan kerja. Pemulangan ke negara asal menjadi tanggungan pemilik kapal, dengan batas waktu maksimal masa kerja sebelum repatriasi.

## Upah

Upah harus dibayar minimal sebulan sekali, disertai rincian gaji dan potongan. Simpan setiap slip gaji. Kalau upah yang dibayarkan berbeda dari kontrak, segera tanyakan secara tertulis.

## Prosedur pengaduan

Kapal wajib memiliki prosedur pengaduan di atas kapal. Kamu berhak mengajukan keluhan tanpa takut pembalasan. Salinan prosedur ini seharusnya diberikan bersamaan dengan kontrak.

## Kesalahan yang sering terjadi

- Menandatangani kontrak tanpa membaca.
- Tidak menyimpan salinan kontrak.
- Menerima janji lisan yang tidak tertulis.
- Tidak mengecek nama kapal dan posisi.
- Tidak mencatat jam kerja dan istirahat.

## Sebelum berangkat

- Simpan salinan digital kontrak dan dokumen.
- Catat kontak perusahaan dan perwakilan agen.
- Pahami hak dan kewajibanmu.
- Jangan menyerahkan paspor ke pihak yang tidak berwenang.

Baca juga [aturan biaya penempatan](/blog/biaya-penempatan-dilarang-mlc-2006/) dan [cara cek agensi resmi](/blog/cara-cek-agensi-resmi-siukak/).

{{cta}}

## Langkah berikutnya

Siapkan dirimu sebelum sampai ke tahap kontrak: [program 12 minggu](/program/kapal-pesiar/) melatih praktik departemen, bahasa Inggris layanan tamu, dan simulasi interview.
', 'Agensi & Legal', 'file', '/assets/front-office.webp', '[{"q":"Apa itu PKL?","a":"PKL adalah Perjanjian Kerja Laut, yaitu perjanjian kerja tertulis antara pelaut dan pemilik kapal atau perwakilannya. Di Indonesia, penempatan pelaut harus didasarkan pada PKL yang sah."},{"q":"Berapa lama kontrak kerja kru kapal pesiar?","a":"Umumnya 3–9 bulan, tergantung perusahaan dan posisi, lalu diikuti masa libur sebelum penugasan berikutnya. Durasi pasti tertulis di kontrak."},{"q":"Apakah perusahaan wajib membayar repatriasi?","a":"Menurut MLC 2006, pemulangan ke negara asal menjadi tanggungan pemilik kapal. Pastikan klausul repatriasi tercantum dalam kontrak."},{"q":"Apa yang harus dicek sebelum tanda tangan?","a":"Nama kapal, posisi, upah pokok, jam kerja, durasi kontrak, cuti, tunjangan, repatriasi, dan prosedur pengaduan. Semua harus tertulis dan kamu memegang salinannya."}]', 'published', 'Kontrak Kerja Kru Kapal Pesiar: PKL dan Hak Kru', 'Mengenal Perjanjian Kerja Laut (PKL), kontrak kru kapal pesiar, jam kerja, cuti, dan hak menurut MLC 2006. Yang wajib dicek sebelum tanda tangan.', '2027-01-23T08:00:00.000Z', '2027-01-23T08:00:00.000Z', '2027-01-23T08:00:00.000Z');
-- 2027-01-26 (terjadwal): Biaya Kursus Kapal Pesiar: Bandingkan Modelnya, Bukan Cuma Harganya
INSERT OR IGNORE INTO posts (slug, title, excerpt, content, category, icon, image, faq, status, meta_title, meta_description, published_at, created_at, updated_at)
VALUES ('biaya-kursus-kapal-pesiar-bandingkan-model', 'Biaya Kursus Kapal Pesiar: Bandingkan Modelnya, Bukan Cuma Harganya', 'Selisih biaya kursus kapal pesiar biasanya karena model programnya beda — syarat masuk, isi, dan lama programnya — bukan sekadar mahal dan murah.', '
Kalau kamu mencari "biaya kursus kapal pesiar", angkanya bisa berbeda jauh antarlembaga. Selisih sebesar itu biasanya bukan karena satu lembaga mahal dan yang lain murah. Model programnya memang berbeda, dan kamu perlu tahu bedanya sebelum membandingkan harga.

## Tiga model yang beredar

**Kursus bahasa Inggris saja.** Biasanya 1–3 bulan. Isinya speaking untuk layanan tamu, kosakata kerja, dan latihan interview. Tidak ada praktik departemen. Cocok untuk kamu yang belum siap secara bahasa.

**Diploma atau pelatihan perhotelan.** 10–12 bulan: beberapa bulan kelas, praktik departemen, lalu OJT di hotel. Paling lengkap, dan paling lama.

**Langsung ke agen penempatan.** Tidak ada biaya kelas. Kamu dinilai dengan keterampilan yang sudah ada, dan peluangnya bergantung pada apa yang agen minta saat itu.

## Contoh angka SAIL, dan kenapa tabel pembanding bisa menyesatkan

Di SAIL Academy Pare, Tahap 1 (4 minggu bahasa Inggris layanan tamu, camp sudah termasuk) biayanya Rp1.990.000, dibayar DP Rp500.000 dan sisa Rp1.490.000 sebelum kelas. Program lengkap 12 minggu totalnya Rp9.990.000, dibayar per tahap: Tahap 1 Rp1.990.000, Tahap 2 Rp4.500.000, Tahap 3 Rp3.500.000.

Kami sengaja tidak menampilkan tabel harga lembaga lain di sini. Modelnya tidak setara: ada program yang mensyaratkan pengalaman hotel 6–12 bulan sehingga pemula tidak bisa masuk, ada yang isinya bahasa Inggris saja tanpa praktik departemen, dan ada yang berjalan 10–12 bulan. Menjejerkan angkanya dalam satu tabel — apalagi membaginya per bulan — membuat perbandingannya terlihat rapi padahal isinya beda. Kalau kamu membandingkan, samakan dulu syarat masuk, isi program, fasilitas yang termasuk, dan lama sampai bisa melamar.

## Yang sering lupa dihitung

Biaya kursus bukan satu-satunya pengeluaran. Di luar itu ada dokumen: paspor, buku pelaut, BST, SAT, CCM, medical, dan visa. Totalnya Rp9–15 juta, dan rinciannya ada di [biaya asli jadi kru kapal pesiar](/blog/biaya-asli-jadi-kru-kapal-pesiar/).

Ada juga biaya hidup. Di Kampung Inggris Pare, kost, makan, transport, dan kebutuhan lain sekitar Rp1,2–3 juta per bulan. Rinciannya di [biaya hidup di Kampung Inggris Pare](/blog/biaya-hidup-di-kampung-inggris-pare/).

Jadi pertanyaan yang lebih tepat bukan "berapa biaya kursusnya", tapi "berapa total yang keluar sampai saya bisa melamar".

## Total sampai bisa melamar, bukan tarif per bulan

Cara membandingkan yang paling jujur adalah total biaya sampai kamu siap melamar, ditambah waktu yang dipakai. Membagi total biaya dengan lama program menghasilkan "tarif per bulan" yang menyesatkan: program yang lebih lama terlihat lebih murah per bulan hanya karena penyebutnya besar, padahal total yang keluar dan waktu menunggu sebelum bisa melamar juga lebih besar.

Jadi hitung tiga hal: total biaya program, biaya dokumen dan hidup selama program berjalan, dan berapa lama sampai kamu bisa mulai melamar. Lalu cek apakah OJT atau penyaluran yang disebut di brosur benar-benar tertulis keterangannya.

## Lima pertanyaan sebelum membayar

1. **Izin dan akreditasinya apa?** Minta nomornya, jangan hanya "sudah terdaftar".
2. **OJT dijanjikan tertulis?** Berapa bulan, di hotel mana, dan apa yang terjadi kalau hotelnya tidak tersedia.
3. **Ada biaya penempatan?** Agen resmi tidak memungut biaya penempatan dari pencari kerja. Baca [aturan biaya penempatan](/blog/biaya-penempatan-dilarang-mlc-2006/).
4. **Sertifikat apa yang keluar?** Sertifikat pelatihan internal atau sertifikat kompetensi berlisensi.
5. **Kalau saya batal, berapa yang kembali?** Pastikan dijawab tertulis, bukan lisan.

## Kalau kamu mulai dari nol

Urutannya biasanya begini: perbaiki bahasa Inggris dulu, lalu praktik departemen, lalu interview dan dokumen, lalu menyiapkan lamaran OJT dan lamaran kerja. Di SAIL Academy Pare, tahap pertama itu 4 minggu di Pare dengan camp. Penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel, jadi tanyakan keterangannya tertulis di lembaga mana pun.

Rincian biaya SAIL ada di halaman [biaya program](/biaya/), dan peta jalannya di [Program Kru Kapal Pesiar 12 Minggu](/program/kapal-pesiar/). Kalau masih ragu, mulai dari [cek kelayakan 1 menit](/pendaftaran/).
', 'Biaya & Dokumen', 'wallet', '/assets/layanan-tamu.webp', '[{"q":"Apakah kursus kapal pesiar yang murah berarti jelek?","a":"Belum tentu. Yang membedakan biasanya isi program: ada atau tidak praktik departemen, ada atau tidak OJT, dan berapa lama kelasnya. Kursus bahasa Inggris 4 minggu memang lebih murah daripada diploma 1 tahun karena cakupannya lebih sempit. Bandingkan isi dan waktunya, bukan angkanya saja."},{"q":"Berapa total biaya dari nol sampai siap melamar?","a":"Di luar biaya kursus, siapkan Rp9–15 juta untuk paspor, buku pelaut, BST, SAT, CCM, medical, dan visa. Biaya hidup di Pare sekitar Rp1,2–3 juta per bulan. Jadi totalnya tergantung berapa lama kamu tinggal dan program apa yang diambil."},{"q":"Bisakah langsung melamar kerja tanpa ikut kursus?","a":"Bisa, dan banyak yang berhasil. Tapi kamu akan dinilai dengan keterampilan yang sudah kamu bawa: bahasa Inggris, praktik departemen, dan cara menjawab interview. Kalau salah satunya lemah, peluangnya kecil. Kursus adalah cara membeli waktu latihan yang terarah, bukan syarat wajib."}]', 'published', 'Biaya Kursus Kapal Pesiar: Bandingkan 3 Model Program', 'Biaya kursus kapal pesiar tergantung modelnya: bahasa Inggris saja, program praktik departemen, diploma, atau langsung ke agen. Ini cara membandingkannya secara setara.', '2027-01-26T08:00:00.000Z', '2027-01-26T08:00:00.000Z', '2027-01-26T08:00:00.000Z');
