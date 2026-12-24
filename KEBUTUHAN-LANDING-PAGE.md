# Kebutuhan Landing Page & Company Profile — SAIL Academy Pare

Dokumen kebutuhan untuk situs `sail-academy-pare.pages.dev`. Isinya: apa yang harus ada di situs, data apa yang perlu disiapkan pemilik lembaga, dan posisi tiap halaman saat ini.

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
| Domain | sail-academy-pare.pages.dev (ujicoba Cloudflare Pages) | Domain resmi belum diputuskan |
| Sosial media | Instagram, TikTok, Facebook, YouTube, LinkedIn, Pinterest masih kosong | **Perlu diisi URL akun**; ikon sudah tersedia di footer & halaman Kontak |

Semua data di atas diatur di `site.config.js`.

---

## 3. Struktur halaman & isi yang harus ada

| Halaman | Isi wajib | Status |
| --- | --- | --- |
| **Beranda** `/` | Hero (judul + subjudul + 2 tombol), 4 poin kepercayaan, daftar 6 program, 4 langkah belajar, 4 alasan memilih, artikel terbaru, FAQ, CTA WhatsApp | Sudah |
| **Program** `/program/` | Daftar 6 program + panduan memilih | Sudah |
| **Detail program** (6 halaman) | Deskripsi, untuk siapa, materi, durasi, format, fasilitas, prospek karier, FAQ, CTA | Sudah; harga mulai sudah tampil; jadwal batch belum |
| **Biaya** `/biaya/` | Tabel paket + fasilitas termasuk + biaya pendaftaran + biaya opsional + promo + FAQ | Sudah terbit (24 Desember 2026) |
| **Tentang** `/tentang/` | Profil, visi-misi, nilai, legalitas, tim pengajar, fasilitas | Sudah; **perlu nama & pengalaman instruktur, foto** |
| **Kontak** `/kontak/` | WhatsApp, email, alamat, peta, jam operasional | Sudah; **perlu titik peta & alamat lengkap** |
| **Paket Sekolah** `/paket-sekolah/` | 5 paket, rundown, kalkulator, form proposal WhatsApp, FAQ | Sudah |
| **Cek Kelayakan** `/pendaftaran/` | 8 pertanyaan singkat lalu WhatsApp | Sudah |
| **Artikel** `/blog/` | Daftar artikel + 8 artikel bawaan + halaman artikel | Sudah; admin bisa menambah artikel dan gambar sampul |
| **Kebijakan Privasi** `/kebijakan-privasi/` | Penggunaan data, cookie, platform iklan | Sudah |
| **404** | Pesan singkat + tombol kembali | Sudah |

---

## 4. Paket & harga (usulan untuk dipublikasikan)

### Program inti

| Program | 1 bulan | 2 bulan | 3 bulan |
| --- | --- | --- | --- |
| Kelas Kapal Pesiar | Rp2.000.000 | Rp3.600.000 | Rp5.000.000 |
| Kelas Perhotelan | Rp1.750.000 | Rp3.200.000 | Rp4.500.000 |

### Spesialisasi & bahasa Inggris

| Program | 1 bulan | 2 bulan |
| --- | --- | --- |
| Housekeeping & Cabin Service | Rp1.500.000 | Rp2.600.000 |
| Food & Beverage Service | Rp1.500.000 | Rp2.600.000 |
| Front Office & Receptionist | Rp1.500.000 | Rp2.600.000 |
| English for Hospitality | Rp1.250.000 | Rp2.200.000 |

### Paket kombinasi

| Paket | Isi | Harga | Hemat |
| --- | --- | --- | --- |
| Kapal Pesiar + English | Kapal Pesiar 2 bulan + English 1 bulan | Rp4.500.000 | Rp300.000 |
| Perhotelan + English | Perhotelan 2 bulan + English 1 bulan | Rp4.100.000 | Rp300.000 |
| Spesialisasi + English | Spesialisasi 1 bulan + English 1 bulan | Rp2.500.000 | Rp250.000 |

### Ketentuan umum

- **Biaya pendaftaran:** Rp150.000 (sekali bayar, tidak dikembalikan). Gratis untuk 2 angkatan pertama.
- **Lunas di awal:** potongan Rp200.000.
- **Harga perkenalan batch 1–2:** potongan 25% dengan syarat bersedia memberi masukan/testimoni jujur.
- **Referral:** Rp250.000 per pendaftar yang lunas.
- **Alumni:** potongan 15% untuk kelas berikutnya.
- **Kebijakan pembayaran & pengembalian dana:** perlu ditulis (mis. DP 30% untuk mengunci kursi, pelunasan hari pertama, refund jika batal sebelum kelas dimulai).

Status: **sudah dipublikasikan** di `/biaya/` dan ringkasannya di halaman tiap program (data di `src/content/pricing.js`). Harga dan kebijakan pembatalan di atas adalah usulan yang dipakai sampai ada perubahan dari pemilik.

---

## 5. Fasilitas

### Sudah termasuk di semua kelas

- Modul cetak + file latihan.
- Sertifikat pelatihan dari lembaga.
- Praktik langsung: bed making, table setting, tray handling, simulasi resepsionis/telepon.
- Latihan CV format cruise/hotel + simulasi interview bahasa Inggris (2–3 sesi).
- Grup WhatsApp peserta untuk info lowongan dan tanya jawab setelah kelas.
- Akses ruang praktik selama masa belajar.

### Opsional (biaya terpisah, disebutkan terbuka)

| Item | Harga | Catatan |
| --- | --- | --- |
| Seragam (polo + name tag) | Rp175.000 | Tidak wajib |
| Kos via mitra | Rp500.000–700.000/bulan | Lembaga tidak menyediakan kos sendiri |
| Kelas privat tambahan | Rp150.000/sesi (90 menit) | Untuk peserta yang tertinggal |
| Uji kompetensi BNSP via LSP | Sesuai biaya LSP | Lembaga hanya mengarahkan |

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

Repo saat ini memakai harga program reguler tim SEO sekitar Rp2–5 juta untuk 1–3 bulan. Konsep SAIL Academy Pare lain yang pernah disusun adalah 12 minggu, maksimal 12 peserta, harga pilot Rp9,99 juta. Salah satu harus dipilih sebelum iklan dan penjualan dibuka.
