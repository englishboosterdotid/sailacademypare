# Sail Academy Pare — Website + Admin Panel

Situs resmi **LKP Sail Academy Pare** (kursus kapal pesiar & perhotelan, Kampung Inggris Pare, Kediri) yang dioptimasi untuk SEO dan siap deploy ke **Cloudflare Pages** lengkap dengan:

- 24 halaman statis (beranda, 6 program, biaya, tentang, kontak, pendaftaran, 8 artikel, kebijakan privasi, 404)
- **Admin panel** di `/admin/` untuk mengelola **pendaftaran** dan **artikel blog**
- **Formulir pendaftaran** publik di `/pendaftaran/` yang tersimpan ke database D1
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
  api/                    ← login, pendaftaran, CRUD artikel & pendaftar
  blog/                   ← SSR /blog/ dan /blog/<slug>/
  sitemap.xml.js, rss.xml.js
migrations/0001_init.sql  ← skema database D1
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

# 2) (Opsional) masukkan 8 artikel bawaan ke D1 agar bisa diedit di admin
npx wrangler d1 execute sail-academy-db --local --file=./seed.sql

# 3) Buat file .dev.vars (sudah disediakan contoh lokal, ganti untuk produksi)
#    ADMIN_PASSWORD=admin12345
#    SESSION_SECRET=dev-secret-ganti-di-produksi

# 4) Jalankan
npx wrangler pages dev dist --port 8788
```

Buka `http://localhost:8788` → admin di `http://localhost:8788/admin/` (password default lokal: `admin12345`).

---

## 3. Konfigurasi — WAJIB diganti sebelum deploy

Semua ada di **`site.config.js`** (cari penanda `[GANTI]`):

| Bagian | Yang perlu diisi |
| --- | --- |
| `siteUrl` | Domain produksi, mis. `https://sailacademypare.com` (samakan dengan `[vars] SITE_URL` di `wrangler.toml`) |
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
| `social.*` | Akun sosial media (kosong = tidak ditampilkan) |

Setelah mengubah config: `npm run build`.

> **Catatan untuk lembaga baru:** situs ini sengaja tidak memuat klaim alumni, jumlah lulusan, atau "dijamin kerja". Jangan menambahkannya sampai benar-benar ada dan bisa dibuktikan — itu justru menjaga kepercayaan calon siswa dan akun iklan Anda.

---

## 4. Deploy ke Cloudflare Pages

### Langkah awal (sekali saja)

```bash
npx wrangler login

# 1) Buat database D1
npx wrangler d1 create sail-academy-db
#    → salin "database_id" ke wrangler.toml (ganti GANTI_DENGAN_DATABASE_ID_DARI_WRANGLER)

# 2) Buat tabel (remote)
npx wrangler d1 execute sail-academy-db --remote --file=./migrations/0001_init.sql

# 3) (Opsional) seed 8 artikel bawaan ke D1
npx wrangler d1 execute sail-academy-db --remote --file=./seed.sql

# 4) Buat project Pages
npx wrangler pages project create sail-academy-pare --production-branch main

# 5) Atur secrets
npx wrangler pages secret put ADMIN_PASSWORD --project-name sail-academy-pare
npx wrangler pages secret put SESSION_SECRET --project-name sail-academy-pare
```

`SESSION_SECRET` bebas: string acak panjang (mis. hasil `openssl rand -hex 32`).

### Opsi A — Deploy langsung dari komputer

```bash
# samakan SITE_URL dengan domain (atau domain .pages.dev Anda)
SITE_URL=https://sailacademypare.com npm run build

npx wrangler pages deploy dist --project-name sail-academy-pare
```

Wrangler otomatis mem-bundle folder `functions/` dan membaca binding D1 dari `wrangler.toml`.

### Opsi B — Hubungkan repo Git (build otomatis tiap push)

1. Push project ini ke GitHub/GitLab.
2. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command: `npm run build` · Output directory: `dist`.
4. Environment variables: `SITE_URL=https://domain-anda.com`.
5. Settings → Functions → **D1 bindings**: variable `DB` → database `sail-academy-db`.
6. Secrets: `ADMIN_PASSWORD`, `SESSION_SECRET` di Settings → Variables and Secrets.
7. Setelah deploy pertama, tambahkan **Custom domain**.

> Jangan lupa: setiap kali membuat D1 baru, jalankan `migrations/0001_init.sql` (dan opsional `seed.sql`) ke database tersebut.

---

## 5. Admin panel (`/admin/`)

Login memakai password `ADMIN_PASSWORD` (cookie HttpOnly, berlaku 7 hari, tidak diindeks Google).

| Menu | Fungsi |
| --- | --- |
| **Dashboard** | Ringkasan jumlah pendaftar baru, total pendaftar, artikel terbit, draft |
| **Pendaftaran** | Daftar pendaftar + filter status (Baru / Dihubungi / Selesai), pencarian, detail (pesan, sumber iklan/UTM, referrer), ubah status, chat WhatsApp sekali klik, hapus, **Export CSV** |
| **Artikel** | Daftar artikel (Terbit/Draft), tulis artikel baru, edit, hapus, lihat di situs |

### Menulis artikel

- Format konten **Markdown**: `## Subjudul`, `**tebal**`, `[teks](url)`, `- daftar`, `1. daftar`, tabel `| a | b |`, `> catatan`, dan `{{cta}}` untuk menyisipkan kotak konsultasi WhatsApp.
- **Slug** otomatis dari judul; bisa diubah manual (huruf kecil, angka, tanda hubung).
- Status **Draft** = belum tampil di `/blog/` dan mengembalikan 404. **Terbit** = langsung tampil, masuk sitemap & RSS.
- Artikel dari admin dirender server-side (HTML penuh + JSON-LD Article + daftar isi otomatis) di `/blog/<slug>/`.
- 8 artikel bawaan bersifat statis; setelah `seed.sql` dijalankan ke D1, keduanya muncul di admin dan bisa diedit (versi D1 yang dipakai).

### Ganti password admin

```bash
npx wrangler pages secret put ADMIN_PASSWORD --project-name sail-academy-pare
```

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
- [ ] Migrasi (dan seed) dijalankan ke D1 **remote**
- [ ] Secrets `ADMIN_PASSWORD` dan `SESSION_SECRET` sudah diatur
- [ ] `npm run build && npm run check` lolos tanpa error
- [ ] Tes manual: daftar via `/pendaftaran/` → muncul di admin → ubah status → Export CSV
- [ ] Tes manual: tulis artikel → Terbit → buka `/blog/<slug>/` → cek `/sitemap.xml`
- [ ] Daftarkan situs di **Google Search Console** (submit sitemap) & **Google Business Profile**
- [ ] Isi ID iklan di `site.config.js` (lihat `ADS-SETUP.md`)
- [ ] Ganti password admin dari nilai lokal

Dokumen terkait: **`KEBUTUHAN-LANDING-PAGE.md`** (daftar kebutuhan situs, data yang harus diisi, usulan paket & fasilitas) dan **`ADS-SETUP.md`** (setup iklan Meta/Google/TikTok/Pinterest/LinkedIn + copy).
