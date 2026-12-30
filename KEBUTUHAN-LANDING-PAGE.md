# Kebutuhan Landing Page & Company Profile — SAIL Academy Pare

Dokumen kebutuhan untuk situs `sail.englishbooster.id`. Isinya: apa yang harus ada di situs, data apa yang perlu disiapkan pemilik lembaga, dan posisi tiap halaman saat ini.

Terakhir diperbarui: 24 Desember 2026.

---

## 1. Tujuan situs

Situs menjalankan dua peran sekaligus:

1. **Company profile** — meyakinkan calon peserta (dan orang tua yang membiayai) bahwa SAIL Academy Pare jelas dan jujur soal batasan.
2. **Landing page konversi** — mengarahkan pengunjung ke satu dari dua aksi: **isi formulir pendaftaran** di `/pendaftaran/` atau **chat WhatsApp** ke admin.

Target pengunjung:
- Lulusan SMA/SMK usia 18–25 yang belum punya pengalaman kerja.
- Pekerja hotel/restoran/kafe yang ingin pindah ke kapal pesiar atau naik jenjang.
- Orang tua yang membantu keputusan dan pembiayaan.

Prinsip konten: tidak menjanjikan "dijamin kerja" atau "pasti berangkat"; menyebut yang konkret (durasi, materi, fasilitas, biaya, legalitas).

---

## 2. Identitas & data bisnis

| Data | Nilai sekarang | Status |
| --- | --- | --- |
| Nama lembaga | SAIL Academy Pare | Sudah |
| Nama merek | SAIL Academy Pare | Sudah |
| Tagline | Dari Pare, Berlayar ke Dunia | Sudah |
| Alamat | Kampung Inggris, Pare, Kediri, Jawa Timur | **Perlu alamat lengkap** sebelum ditampilkan rinci |
| Nomor WhatsApp | 0822-3105-0400 (`6282231050400`) | Sudah |
| Email | kosong | **Perlu dipastikan aktif** sebelum ditampilkan |
| Jam operasional | kosong | **Perlu konfirmasi** sebelum ditampilkan |
| Titik peta | `mapsQuery: Kampung Inggris Pare Kediri` | **Perlu link/koordinat lokasi tepat** |
| Nomor izin LKP / NIB | kosong | **Perlu diisi** (`permit.number`) |
| Domain | sail.englishbooster.id (domain utama SAIL) | pages.dev hanya alamat teknis; canonical ke subdomain |
| Sosial media | Instagram, TikTok, Facebook, YouTube, LinkedIn, Pinterest masih kosong | **Perlu diisi URL akun**; ikon sudah tersedia di footer & halaman Kontak |

Semua data di atas diatur di `site.config.js`.

---

## 3. Struktur halaman & isi yang harus ada

| Halaman | Isi wajib | Status |
| --- | --- | --- |
| **Beranda** `/` | Hero (judul + subjudul + 2 tombol), 4 poin kepercayaan, daftar 6 program, 4 langkah belajar, 4 alasan memilih, artikel terbaru, FAQ, CTA WhatsApp | Sudah |
| **Program** `/program/` | Daftar 6 program + panduan memilih | Sudah |
| **Detail program** (6 halaman) | Deskripsi, untuk siapa, materi, durasi, format, fasilitas, prospek karier, FAQ, CTA | Sudah; harga mulai sudah tampil; jadwal batch belum |
| **Biaya** `/biaya/` | Biaya program bertahap, termasuk/tidak termasuk, program pelengkap, FAQ | Sudah |
| **Tentang** `/tentang/` | Profil, visi-misi, nilai, legalitas, tim pengajar, fasilitas | Sudah; **perlu nama & pengalaman instruktur, foto** |
| **Kontak** `/kontak/` | WhatsApp, email, alamat, peta, jam operasional | Sudah; **perlu titik peta & alamat lengkap** |
| **Paket Sekolah** `/paket-sekolah/` | 5 paket, rundown, kalkulator, form proposal WhatsApp, FAQ | Sudah |
| **Cek Kelayakan** `/pendaftaran/` | 8 pertanyaan singkat lalu WhatsApp | Sudah |
| **Artikel** `/blog/` | Daftar artikel + 8 artikel bawaan + halaman artikel | Sudah; admin bisa menambah artikel dan gambar sampul |
| **Kebijakan Privasi** `/kebijakan-privasi/` | Penggunaan data, cookie, platform iklan | Sudah |
| **404** | Pesan singkat + tombol kembali | Sudah |

---

## 4. Paket & harga (hasil riset Sifa)

Brand: **SAIL Academy Pare — School of Accommodation, Interview, and Language**.
Tagline: **Siap Interview Kapal Pesiar**. Pendukung: *Bukan sekadar bisa bahasa Inggris. Siap dinilai agen.*

### Program utama

12 minggu kelas intensif di Pare, maksimal 12 peserta, jalur F&B Service atau Housekeeping.
Setelah lulus penilaian akhir kelas: dibantu menyiapkan lamaran OJT hotel dan lamaran kerja. Penempatan OJT mengikuti ketersediaan dan kesepakatan tertulis dengan hotel; belum ada perjanjian tertulis, jadi OJT tidak dijanjikan.

| Tahap | Jumlah |
| --- | --- |
| Tahap 1 (4 minggu) — DP Rp500.000 setelah lolos konsultasi dan tes speaking, sisa Rp1.490.000 sebelum kelas | Rp1.990.000 |
| Tahap 2 (6 minggu praktik departemen) | Rp4.500.000 |
| Tahap 3 (2 minggu interview dan dokumen) | Rp3.500.000 |
| **Total biaya program** | **Rp9.990.000** |

DP Rp500.000 adalah bagian dari Tahap 1, bukan deposit terpisah. DP kembali penuh bila kelas dibatalkan lembaga atau jadwal yang dijanjikan tidak tersedia.
Tidak ada biaya penempatan.

### Program pelengkap

| Program | Durasi | Biaya |
| --- | --- | --- |
| Speaking for Hospitality Work | 4 minggu | Rp1.490.000–1.990.000 |
| Marlins & Interview Sprint | 2–4 minggu | Rp999.000–1.490.000 |
| Paket untuk Sekolah | 1 hari–5 hari / Career Day | Lihat `/paket-sekolah/` |

### Di luar paket program utama

Asrama/kos, makan, dokumen pelaut, medikal, visa, dan kebutuhan pribadi selama OJT.

Status: **sudah dipublikasikan** di `/biaya/` dan halaman program (data di `src/content/pricing.js` dan `src/content/programs.js`).

---

## 5. Fasilitas

### Sudah termasuk program utama

- Kelas intensif 12 minggu, maksimal 12 peserta.
- Praktik F&B Service atau Housekeeping sesuai jalur.
- Guest-service English, grooming, simulasi Marlins, mock interview.
- Perbaikan CV, panduan dokumen, pendampingan interview.
- Sertifikat pelatihan lembaga.

### Tidak dijanjikan

- Jaminan kerja atau "pasti disalurkan".
- Tiket, visa, MCU, seaman book, BST/STCW.
- Penempatan langsung ke agensi (kecuali sudah ada kerja sama resmi).

### Fasilitas fisik yang perlu disiapkan

1. Ruang kelas AC kapasitas 10–12 orang (proyektor/TV).
2. Area praktik housekeeping: tempat tidur + linen, amenities, trolley.
3. Area praktik F&B: meja + kursi, cutlery, glassware, napkin, tray.
4. Meja resepsionis tiruan: telepon, formulir check-in/out, komputer.
5. Sudut grooming & foto untuk CV.
6. Papan English area.

---

## 6. Elemen kepercayaan

- Nomor izin LKP/NIB di halaman Tentang dan footer.
- Foto asli: ruang kelas, kegiatan praktik, tim pengajar, tampak depan lokasi.
- Testimoni asli peserta (masuk ke `testimonials` di `site.config.js`; kosong = seksi tidak tampil).
- Angka faktual lembaga (masuk ke `stats`; kosong = tidak tampil).
- FAQ yang menjawab pertanyaan sulit secara jujur (biaya, jaminan kerja, syarat usia, sertifikat).
- Halaman Biaya yang menjelaskan komponen, bukan sekadar angka.

---

## 7. Fitur teknis

| Fitur | Keterangan | Status |
| --- | --- | --- |
| Formulir pendaftaran | Validasi, honeypot, dedupe 5 menit, simpan ke D1, atribusi UTM | Sudah |
| Admin panel `/admin/` | Login, daftar pendaftar, filter status, catatan, export CSV, kelola artikel + unggah gambar sampul ke ImageKit, pengaturan ImageKit & sosial media | Sudah |
| WhatsApp | Tombol di topbar, hero, CTA, mengambang; klik dilacak | Sudah |
| Blog dinamis | Artikel dari admin dirender server-side, masuk sitemap & RSS | Sudah |
| SEO | Meta unik, canonical, Open Graph, JSON-LD, sitemap, RSS, robots | Sudah |
| Iklan & cookie consent | Pixel Google/Meta/TikTok/Pinterest/LinkedIn setelah "Terima" | Sudah (ID belum diisi) |
| Mobile & kecepatan | Tanpa framework, HTML statis Cloudflare, font preload | Sudah |
| Hosting | Cloudflare Pages + D1 | Belum deploy |

Panduan teknis: `README.md` (build, admin, deploy) dan `ADS-SETUP.md` (ID iklan, UTM, kampanye).

---

## 8. Aset yang perlu disiapkan pemilik

- [ ] Alamat lengkap + titik Google Maps.
- [ ] Nomor NIB/izin LKP.
- [ ] Konfirmasi email, jam operasional, dan domain.
- [ ] Konfirmasi harga final + kebijakan pembayaran/refund (sudah terpasang usulan di bagian 4).
- [ ] Jadwal batch/angkatan terdekat.
- [ ] Nama & pengalaman instruktur.
- [ ] Foto: ruang kelas, ruang praktik, perlengkapan praktik, tampak depan, tim.
- [ ] Akun sosial media (jika sudah ada).
- [ ] Testimoni peserta pertama (setelah ada).

---

## 9. Langkah berikutnya

1. Konfirmasi harga final, fasilitas, dan data di bagian 2 (harga usulan sudah tayang di `/biaya/`).
2. Isi aset di bagian 8 ke `site.config.js` lalu `npm run build`.
3. Deploy ke Cloudflare Pages (lihat `README.md` bagian 4).


## Konflik model harga yang harus diputuskan

Isi program/harga mengikuti hasil riset Sifa. Tim SEO mempertahankan struktur teknis/SEO repo saja.
