# SAIL Academy Pare — Website + Admin Panel

Situs ujicoba **SAIL Academy Pare** (kursus kapal pesiar & perhotelan, Kampung Inggris Pare, Kediri) yang dioptimasi untuk SEO dan siap deploy ke **Cloudflare Pages** lengkap dengan:

- Halaman statis termasuk beranda, 6 program, biaya, **Paket untuk Sekolah** (`/paket-sekolah/`), tentang, kontak, Cek Kelayakan 1 Menit (`/pendaftaran/`), 8 artikel, kebijakan privasi, 404
- **Admin panel** di `/admin/` untuk mengelola **pendaftaran**, **artikel blog** (termasuk unggah gambar sampul ke **ImageKit**), dan **Pengaturan** (private key ImageKit + URL sosial media)
- **Cek Kelayakan 1 Menit** di `/pendaftaran/` yang menyusun pesan WhatsApp; API pendaftaran lama tetap dipertahankan untuk kompatibilitas admin
- **Ikon sosial media** (Instagram, TikTok, Facebook, YouTube, LinkedIn, Pinterest) di footer & halaman Kontak, aktif otomatis begitu URL di `site.config.js` diisi
- Blog dinamis: artikel dari admin dirender server-side di `/blog/<slug>/`, otomatis masuk `sitemap.xml` & `rss.xml`
- Kesiapan iklan: pelacakan Meta, Google, TikTok, Pinterest, LinkedIn + banner persetujuan cookie + atribusi UTM (lihat `ADS-SETUP.md`)
- SEO teknis: meta unik per halaman, canonical, Open Graph, JSON-LD (EducationalOrganization, Course, Article, FAQPage, BreadcrumbList), sitemap, RSS, `llms.txt`, `_headers`

---

## 1. Struktur proyek

```
site.config.js            ← SEMUA data yang perlu diganti sebelum deploy
build.js                  ← generator situs statis (Node, tanpa dependency)
lib/                      ← komponen bersama (chrome, schema, markdown, blog)
src/
  content/programs.js     ← data 6 program (dipakai halaman, schema, dropdown form)
  content/pricing.js      ← paket, harga, fasilitas termasuk/opsional, promo (dipakai /biaya/ & halaman program)
  content/articles/       ← 8 artikel bawaan (Markdown)
  styles/main.css         ← desain situs
  scripts/main.js         ← interaksi (nav, form pendaftaran, UTM)
  scripts/tracking.js     ← loader pixel iklan + event konversi
  admin/                  ← admin panel SPA (index.html, admin.css, admin.js)
  assets/                 ← favicon, OG image, ikon
functions/                ← Cloudflare Pages Functions (backend)
  api/                    ← login, pendaftaran, CRUD artikel & pendaftar, upload ImageKit, settings publik
  blog/                   ← SSR /blog/ dan /blog/<slug>/
  sitemap.xml.js, rss.xml.js
migrations/0001_init.sql  ← skema database D1
migrations/0002_post_image.sql ← kolom gambar sampul artikel
migrations/0003_settings.sql ← tabel pengaturan (ImageKit, sosial media)
seed.sql                  ← (dibuat otomatis) seed 8 artikel ke D1
wrangler.toml             ← konfigurasi Pages + D1
dist/                     ← hasil build (jangan diedit manual)
```

---

## 2. Mulai cepat (lokal)

```bash
npm run build      # build situs ke dist/
npm run check      # cek metadata, link internal, JSON-LD, sitemap
npm run serve      # preview statis di http://localhost:4173 (tanpa API/admin)
```

Untuk menguji **form pendaftaran + admin + blog dinamis** secara lokal, butuh Wrangler (otomatis diunduh via `npx`):

```bash
# 1) Terapkan skema ke database D1 lokal
npx wrangler d1 execute sail-academy-db --local --file=./migrations/0001_init.sql
npx wrangler d1 execute sail-academy-db --local --file=./migrations/0002_post_image.sql
npx wrangler d1 execute sail-academy-db --local --file=./migrations/0003_settings.sql

# 2) (Opsional) masukkan 8 artikel bawaan ke D1 agar bisa diedit di admin
npx wrangler d1 execute sail-academy-db --local --file=./seed.sql

# 3) Buat file .dev.vars (sudah disediakan contoh lokal, ganti untuk produksi)
#    ADMIN_PASSWORD=admin12345
#    SESSION_SECRET=dev-secret-ganti-di-produksi
#    IMAGEKIT_PRIVATE_KEY=private_xxxxxxxx   (opsional, untuk upload gambar di admin)

# 4) Jalankan
npx wrangler pages dev dist --port 8788
```

Buka `http://localhost:8788` → admin di `http://localhost:8788/admin/` (password default lokal: `admin12345`).

---

## 3. Konfigurasi — WAJIB diganti sebelum deploy

Semua ada di **`site.config.js`** (cari penanda `[GANTI]`):

| Bagian | Yang perlu diisi |
| --- | --- |
| `siteUrl` | Domain ujicoba aktif `https://sail-academy-pare.pages.dev`; samakan dengan `[vars] SITE_URL` di `wrangler.toml` |
| `contact.whatsapp` | Nomor WA format internasional tanpa `+`, mis. `6281234567890` |
| `contact.whatsappDisplay` | Nomor untuk ditampilkan |
| `contact.email` | Email resmi |
| `contact.address` | Alamat lengkap (jalan, RT/RW, patokan) |
| `contact.hours` | Jam operasional |
| `permit.number` | Nomor izin LKP / NIB (tampil di Tentang & footer sebagai bukti legalitas) |
| `testimonials` | Testimoni alumni **asli** (kosong = seksi tidak ditampilkan) |
| `stats` | Angka faktual lembaga (kosong = tidak ditampilkan) |
| `highlights` | 4 keunggulan di beranda — **sesuaikan dengan kondisi nyata** |
| `ads.*` | ID pixel iklan (kosong = script tidak dimuat) |
| `social.*` | URL lengkap akun Instagram, TikTok, Facebook, YouTube, LinkedIn, Pinterest (kosong = ikon tidak ditampilkan) |

Setelah mengubah config: `npm run build`.

> **Catatan untuk lembaga baru:** situs ini sengaja tidak memuat klaim alumni, jumlah lulusan, atau "dijamin kerja". Jangan menambahkannya sampai benar-benar ada dan bisa dibuktikan — itu justru menjaga kepercayaan calon siswa dan akun iklan Anda.

---

## 4. Deploy ke Cloudflare Pages

### Token yang dibutuhkan (API token, bukan tunnel token)

Token tunnel (`cloudflared`) hanya untuk menghubungkan server lewat tunnel dan **tidak bisa** dipakai untuk deploy Pages/D1. Situs ujicoba ini di-host Cloudflare Pages di `sail-academy-pare.pages.dev`.

Buat **API Token** di Cloudflare Dashboard → *My Profile → API Tokens → Create Token → Custom token*:

| Scope | Permission | Kegunaan |
| --- | --- | --- |
| Account | **Cloudflare Pages: Edit** | buat project, deploy, atur custom domain |
| Account | **Workers Scripts: Edit** | unggah Pages Functions (`functions/`) |
| Account | **D1: Edit** | buat database + jalankan migrasi |
| Account | **Account Settings: Read** | membaca Account ID |
| Zone domain resmi (nanti) | **Zone: Read** | membaca zona domain |
| Zone domain resmi (nanti) | **DNS: Edit** | mengarahkan domain resmi ke Pages |

Simpan token dan Account ID (Dashboard → Workers & Pages, terlihat di kolom kanan), lalu set sebagai environment variable:

```bash
# Git Bash / macOS / Linux
export CLOUDFLARE_API_TOKEN="token_anda"
export CLOUDFLARE_ACCOUNT_ID="account_id_anda"
```

```powershell
# PowerShell
$env:CLOUDFLARE_API_TOKEN = "token_anda"
$env:CLOUDFLARE_ACCOUNT_ID = "account_id_anda"
```

> Jika `sail-academy-pare.pages.dev` sebelumnya sudah punya record DNS (misalnya mengarah ke tunnel), hapus record tersebut dulu di **DNS → Records** agar tidak bentrok dengan custom domain Pages.

### Langkah deploy

```bash
# 1) Buat database D1 (catat database_id dari output)
npx wrangler d1 create sail-academy-db
#    → salin "database_id" ke wrangler.toml (ganti GANTI_DENGAN_DATABASE_ID_DARI_WRANGLER)

# 2) Jalankan migrasi + seed ke D1 remote
npx wrangler d1 execute sail-academy-db --remote --file=./migrations/0001_init.sql
npx wrangler d1 execute sail-academy-db --remote --file=./migrations/0002_post_image.sql
npx wrangler d1 execute sail-academy-db --remote --file=./migrations/0003_settings.sql
npx wrangler d1 execute sail-academy-db --remote --file=./seed.sql

# 3) Buat project Pages
npx wrangler pages project create sail-academy-pare --production-branch main

# 4) Atur secrets
npx wrangler pages secret put ADMIN_PASSWORD --project-name sail-academy-pare
npx wrangler pages secret put SESSION_SECRET --project-name sail-academy-pare
npx wrangler pages secret put IMAGEKIT_PRIVATE_KEY --project-name sail-academy-pare

# 5) Build + deploy
npm run build
npx wrangler pages deploy dist --project-name sail-academy-pare

# 6) Nanti, setelah domain resmi dipilih: pasang custom domain di Dashboard,
#    lalu ganti siteUrl + SITE_URL ke domain resmi yang sama dan deploy ulang.
```

`SESSION_SECRET` bebas: string acak panjang (mis. hasil `openssl rand -hex 32`).

### Opsi B — Hubungkan repo Git (build otomatis tiap push)

1. Push project ini ke GitHub/GitLab.
2. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command: `npm run build` · Output directory: `dist`.
4. Environment variables: `SITE_URL=https://sail-academy-pare.pages.dev`.
5. Settings → Functions → **D1 bindings**: variable `DB` → database `sail-academy-db`.
6. Secrets: `ADMIN_PASSWORD`, `SESSION_SECRET`, `IMAGEKIT_PRIVATE_KEY` di Settings → Variables and Secrets.
7. Domain ujicoba memakai `sail-academy-pare.pages.dev`; custom domain ditambahkan setelah domain resmi diputuskan.

> Jangan lupa: setiap kali membuat D1 baru, jalankan `migrations/0001_init.sql`, `migrations/0002_post_image.sql` (dan opsional `seed.sql`) ke database tersebut.

### ImageKit — gambar sampul artikel dari admin

1. Di ImageKit Dashboard → **Developer Options → API Keys**, salin **Private Key**.
2. Login ke `/admin/` → menu **Pengaturan** → isi Private Key + folder (default `/blog`) → **Simpan ImageKit**.
   Alternatif: simpan sebagai secret `npx wrangler pages secret put IMAGEKIT_PRIVATE_KEY --project-name sail-academy-pare` (nilai di tabel `settings` diutamakan bila keduanya terisi).
3. Di admin → **Artikel** → editor → bagian **Gambar sampul** → **Unggah ke ImageKit**.

Cara kerjanya: browser mengirim file ke `POST /api/admin/upload` (wajib sesi admin), server meneruskan ke ImageKit memakai private key dari tabel `settings` (tidak pernah terekspos ke browser), lalu URL hasil upload disimpan di kolom `posts.image`. Batas: JPG/PNG/WebP/AVIF/GIF, maks 5 MB. URL gambar juga bisa ditempel manual.

### Media sosial dari admin

Menu **Pengaturan → Media sosial** menyimpan URL Instagram, TikTok, Facebook, YouTube, LinkedIn, dan Pinterest ke tabel `settings`. Situs publik mengambilnya lewat `GET /api/settings` dan menampilkannya sebagai ikon di footer serta halaman Kontak. URL di `site.config.js` tetap menjadi fallback saat build.

---

## 5. Admin panel (`/admin/`)

Login memakai secret `ADMIN_PASSWORD` (awal) atau password yang diganti dari panel (hash PBKDF2 di tabel `settings`). Cookie HttpOnly, berlaku 7 hari, tidak diindeks Google.

| Menu | Fungsi |
| --- | --- |
| **Dashboard** | Ringkasan jumlah pendaftar baru, total pendaftar, artikel terbit, draft |
| **Pendaftaran** | Daftar pendaftar + filter status (Baru / Dihubungi / Selesai), pencarian, detail (pesan, sumber iklan/UTM, referrer), ubah status, chat WhatsApp sekali klik, hapus, **Export CSV** |
| **Artikel** | Daftar artikel (Terbit/Draft), tulis artikel baru, edit, hapus, lihat di situs, unggah gambar sampul ke ImageKit |
| **Pengaturan** | Form private key + folder ImageKit, form URL Instagram, TikTok, Facebook, YouTube, LinkedIn, Pinterest, dan form **Password admin** (password saat ini, password baru, konfirmasi) |

### Menulis artikel

- Format konten **Markdown**: `## Subjudul`, `**tebal**`, `[teks](url)`, `- daftar`, `1. daftar`, tabel `| a | b |`, `> catatan`, dan `{{cta}}` untuk menyisipkan kotak konsultasi WhatsApp.
- **Slug** otomatis dari judul; bisa diubah manual (huruf kecil, angka, tanda hubung).
- Status **Draft** = belum tampil di `/blog/` dan mengembalikan 404. **Terbit** = langsung tampil, masuk sitemap & RSS.
- **Gambar sampul**: unggah ke ImageKit dari editor (atau tempel URL). Gambar tampil di kartu artikel, header artikel, `og:image`, dan JSON-LD Article.
- Artikel dari admin dirender server-side (HTML penuh + JSON-LD Article + daftar isi otomatis) di `/blog/<slug>/`.
- 8 artikel bawaan bersifat statis; setelah `seed.sql` dijalankan ke D1, keduanya muncul di admin dan bisa diedit (versi D1 yang dipakai).

### Ganti password admin

Buka **Pengaturan → Password admin** di panel, isi password saat ini, password baru (minimal 8 karakter), dan konfirmasinya. Password disimpan sebagai hash PBKDF2-SHA256 di tabel `settings` D1. Setiap perubahan menaikkan versi sesi sehingga semua cookie login lain otomatis tidak berlaku.

Lupa password: hapus hash di D1, lalu masuk memakai secret `ADMIN_PASSWORD`:

```bash
npx wrangler d1 execute sail-academy-db --remote --command "DELETE FROM settings WHERE key IN ('admin_password_hash','admin_session_version')"
```

Untuk mengganti secret cadangan: `npx wrangler pages secret put ADMIN_PASSWORD --project-name sail-academy-pare`.

### Melihat data langsung via D1

```bash
npx wrangler d1 execute sail-academy-db --remote --command "SELECT id, name, whatsapp, program, status, created_at FROM registrations ORDER BY created_at DESC LIMIT 20"
```

---

## 6. Alur data pendaftaran

```
Formulir /pendaftaran/  →  POST /api/registrations  →  D1 tabel registrations  →  Admin /admin/#/pendaftaran
        (main.js)               (validasi, honeypot,        (nama, WA, email,           (status, WA, CSV)
                                 dedupe 5 menit)             program, pesan, UTM)
```

- Validasi di server: nama (2–80), WhatsApp (dinormalisasi ke `62…`), email opsional, program harus valid, persetujuan wajib, pesan ≤ 1000 karakter.
- Field honeypot (`website`) menangkap bot tanpa menyimpan data.
- Kiriman identik dari nomor yang sama dalam 5 menit dianggap duplikat.
- Atribusi iklan (UTM, gclid/fbclid/ttclid, referrer, landing page) tersimpan otomatis per pendaftar dan ikut di Export CSV.

---

## 7. Checklist sebelum live

- [ ] `site.config.js`: nomor WA, alamat, email, jam, `permit.number`, `highlights` sudah sesuai kondisi nyata
- [ ] `siteUrl` + `SITE_URL` = domain final
- [ ] `database_id` di `wrangler.toml` sudah diganti
- [ ] Migrasi `0001_init.sql`, `0002_post_image.sql`, `0003_settings.sql` (dan seed) dijalankan ke D1 **remote**
- [ ] Secrets `ADMIN_PASSWORD`, `SESSION_SECRET`, dan `IMAGEKIT_PRIVATE_KEY` sudah diatur
- [ ] Custom domain `sail-academy-pare.pages.dev` aktif (record DNS lama ke tunnel sudah dihapus)
- [ ] `npm run build && npm run check` lolos tanpa error
- [ ] Tes manual: daftar via `/pendaftaran/` → muncul di admin → ubah status → Export CSV
- [ ] Tes manual: tulis artikel + unggah gambar sampul → Terbit → buka `/blog/<slug>/` → cek `/sitemap.xml`
- [ ] Daftarkan situs di **Google Search Console** (submit sitemap) & **Google Business Profile**
- [ ] Isi ID iklan di `site.config.js` (lihat `ADS-SETUP.md`)
- [ ] Ganti password admin dari nilai lokal

Dokumen terkait: **`KEBUTUHAN-LANDING-PAGE.md`** (daftar kebutuhan situs, data yang harus diisi, usulan paket & fasilitas) dan **`ADS-SETUP.md`** (setup iklan Meta/Google/TikTok/Pinterest/LinkedIn + copy).


## Catatan keputusan yang masih terbuka

- Harga program reguler di repo masih model tim SEO (sekitar Rp2–5 juta). Konsep lain yang pernah dibahas adalah program 12 minggu maksimal 12 peserta dengan harga pilot Rp9,99 juta. **Jangan menjalankan iklan sebelum Sifa memilih model harga/durasi final**, agar website, admin, dan materi iklan konsisten.
- Email resmi, alamat rinci, jam operasional, nomor izin, akun sosial media, dan domain resmi belum terkonfirmasi; situs tidak menampilkannya sebagai fakta.
- Nama hotel/mitra untuk Paket Sekolah tidak disebut sebelum ada izin tertulis.
