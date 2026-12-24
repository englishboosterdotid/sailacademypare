# ADS-SETUP.md — Setup Iklan & Pelacakan

Dokumen internal. Terakhir diperbarui: 24 Desember 2026.
Cakupan: Google (GA4 + Google Ads), Meta (Facebook/Instagram), TikTok, Pinterest, LinkedIn.

---

## 1. Cara kerja pelacakan di situs ini

- Semua ID iklan diisi di **`site.config.js`** bagian `ads`. Yang kosong tidak dimuat.
- Pixel **tidak dimuat sebelum pengunjung menekan "Terima"** pada banner cookie (`consentRequired: true`). Pilihan disimpan di `localStorage` kunci `sail_consent`; pengunjung bisa mengubahnya lewat tautan "Pengaturan Cookie" di footer.
- Script loader: `src/scripts/tracking.js` (dimuat hanya jika ada minimal satu ID terisi).
- Event kustom tersedia lewat `window.sailTrack(namaEvent, parameter)`:

| Event | Kapan terkirim | Parameter | Dipakai untuk |
| --- | --- | --- | --- |
| `lead` | Formulir `/pendaftaran/` berhasil dikirim | `{ program }` | Konversi utama semua platform |
| `whatsapp_click` | Pengunjung menekan tombol/link WhatsApp | `{ location }` (hero, topbar, cta_band, toc, dll.) | Konversi sekunder, optimasi traffic hangat |

- Atribusi iklan (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid`, `ttclid`, `referrer`, `landing_page`) disimpan di `sessionStorage` (`sail_attr`) dan dikirim bersama formulir ke D1. Di admin, buka detail pendaftar untuk melihat sumbernya; Export CSV menyertakan kolom ini.

---

## 2. Langkah sekali di awal

1. Isi ID di `site.config.js`:
   ```js
   ads: {
     ga4Id: "G-XXXXXXXXXX",
     googleAdsId: "AW-XXXXXXXXXX",
     googleAdsConversionLabel: "AbCdEfGh",   // bagian setelah '/' di label konversi
     metaPixelId: "1234567890",
     tiktokPixelId: "ABCDEF1234567890",
     pinterestTagId: "2612345678901",
     linkedinPartnerId: "1234567",
     linkedinConversionId: "12345678",
     consentRequired: true,
   }
   ```
2. `npm run build` lalu deploy.
3. Pastikan `https://domain-anda.com/kebijakan-privasi/` menyebut platform yang benar-benar dipakai (sudah mencantumkan kelimanya).

---

## 3. Setup per platform

### Google (GA4 + Google Ads)

1. Buat properti GA4, salin Measurement ID (`G-...`) ke `ga4Id`.
2. Buat akun Google Ads, salin Conversion ID (`AW-...`) ke `googleAdsId`.
3. Di Google Ads → **Goals → Conversions → + New conversion action → Website**, kategori "Submit lead form", beri nama `Pendaftaran Formulir`. Salin label konversi (bagian setelah `/`) ke `googleAdsConversionLabel`.
4. Event `lead` akan mengirim `gtag('event','conversion',{ send_to: 'AW-xxx/label' })` dan `gtag('event','generate_lead')` ke GA4. Event `whatsapp_click` dikirim sebagai event GA4 biasa.
5. Di GA4 → Admin → Events, tandai `generate_lead` sebagai key event (konversi).
6. Verifikasi dengan **Tag Assistant** dan Google Ads → Conversions → status "Recording conversions".
7. Aktifkan **auto-tagging** di Google Ads (default) agar `gclid` masuk.

### Meta (Facebook & Instagram)

1. Events Manager → buat Pixel, salin ID ke `metaPixelId`.
2. Pixel memuat `fbq('init')` dan `fbq('track','PageView')`; event `lead` dikirim sebagai `fbq('track','Lead',{ content_name: program })`, `whatsapp_click` sebagai `fbq('track','Contact',{ content_name: location })`.
3. Di Events Manager → Custom Conversions, buat konversi `Lead` (event Lead). Set sebagai konversi utama di ad set.
4. Verifikasi dengan **Meta Pixel Helper** (Chrome). Pastikan event hanya muncul setelah klik "Terima".
5. Opsional lanjutan: Meta Conversions API butuh server; belum dipasang. Untuk volume kecil (<100 lead/bulan) Pixel saja cukup.

### TikTok

1. TikTok Ads Manager → Assets → Events → Web Events → buat Pixel, salin ID ke `tiktokPixelId`.
2. Loader memanggil `ttq.load(id)` dan `ttq.page()`; `lead` dikirim sebagai `ttq.track('SubmitForm', { content_name: program })`, `whatsapp_click` sebagai `ttq.track('Contact', { content_name: location })`.
3. Di Events Manager tandai `SubmitForm` sebagai konversi utama.
4. Verifikasi dengan **TikTok Pixel Helper**.

### Pinterest

1. Pinterest Business → Ads → Conversions → Tag Manager → buat Tag, salin ID ke `pinterestTagId`.
2. Loader memanggil `pintrk('load', id)` + `pintrk('page')`; hanya event `lead` (formulir terkirim) yang dikirim sebagai `pintrk('track','lead',{ lead_type: program })`. Klik WhatsApp tidak dikirim ke Pinterest agar data konversi tidak tercampur.
3. Verifikasi dengan **Pinterest Tag Helper**.
4. Catatan: audiens Pinterest di Indonesia terbatas; gunakan untuk konten visual (infografis posisi, estimasi gaji) dengan budget kecil.

### LinkedIn

1. Campaign Manager → Account Assets → Insight Tag → salin Partner ID ke `linkedinPartnerId`.
2. Conversion ID: buat conversion action di LinkedIn → salin ID numerik ke `linkedinConversionId` (opsional).
3. Loader memuat Insight Tag; `lead` dikirim via `lintrk('track', { conversion_id })` bila `linkedinConversionId` terisi.
4. Verifikasi dengan **LinkedIn Insight Tag Debugger**.
5. Catatan: LinkedIn cocok untuk audiens usia 23+ (program Executive di kompetitor), budget minimal lebih tinggi; prioritaskan setelah Google & Meta berjalan.

---

## 4. Konvensi UTM

Semua tautan iklan **wajib** memakai UTM agar sumber lead terbaca di admin:

| Platform | utm_source | utm_medium | Contoh utm_campaign |
| --- | --- | --- | --- |
| Google Search | `google` | `cpc` | `search-kapal-pesiar-pare` |
| Google Display/YouTube | `google` | `display` / `video` | `display-retargeting` |
| Meta | `facebook` / `instagram` | `paid_social` | `meta-lead-kapal-pesiar` |
| TikTok | `tiktok` | `paid_social` | `tiktok-lead-kapal-pesiar` |
| Pinterest | `pinterest` | `paid_social` | `pinterest-lead-kapal-pesiar` |
| LinkedIn | `linkedin` | `paid_social` | `linkedin-lead-kapal-pesiar` |
| Organik (tanpa iklan) | (kosong) | (kosong) | (kosong) — terbaca dari referrer |

`utm_content` untuk membedakan kreatif (mis. `video-a`, `carousel-b`); `utm_term` untuk kata kunci (Google).

---

## 5. Struktur kampanye yang disarankan

### Google Ads — mulai dari sini

- **Search → 3 grup iklan:**
  1. `kursus kapal pesiar pare` (frasa: "kursus kapal pesiar pare", "kursus kapal pesiar kediri", "kursus kapal pesiar kampung inggris", "les kapal pesiar pare")
  2. `kursus perhotelan pare` ("kursus perhotelan pare", "les perhotelan kediri", "pelatihan hotel pare")
  3. `biaya kursus kapal pesiar` ("biaya kursus kapal pesiar", "harga kursus kapal pesiar", "biaya sekolah kapal pesiar")
- Landing page: `/program/kapal-pesiar/`, `/program/perhotelan/`, `/biaya/`.
- Tambahkan **negative keywords**: "gratis", "lowongan", "loker", "cpns", "beasiswa" (kecuali ada program beasiswa), "kapal pesiar mewah" (mismatch produk).
- Extensions: sitelink (Program, Biaya, Artikel, Pendaftaran), callout ("Kelas kecil", "Latihan interview", "Biaya dijelaskan di awal"), structured snippet (program).
- Budget awal: Rp50–100 ribu/hari, bidding "Maximize clicks" lalu pindah ke "Maximize conversions" setelah 15–30 konversi.

### Meta (Facebook & Instagram)

- Objective: **Leads** (form di situs, bukan instant form, agar data masuk D1 dan bisa di-follow up).
- Audiens:
  - Lokasi: Kediri, Tulungrejo, Pare, radius 30 km + kota besar di Jawa Timur (Surabaya, Malang, Madiun, Blitar, Jombang).
  - Usia 18–30 (kelas inti) dan 23–35 (kelas spesialisasi / pekerja).
  - Interest: kapal pesiar, perhotelan, pariwisata, bahasa Inggris, bekerja di luar negeri.
  - Retargeting: pengunjung situs 30 hari (butuh Pixel aktif) + video viewers 50%.
- Kreatif: video pendek (15–30 detik) suasana praktik, atau carousel "6 program". Hindari stok foto kapal mewah berlebihan; tampilkan orang belajar.
- Budget awal: Rp50–75 ribu/hari per ad set, 2–3 ad set (broad lokasi, interest, retargeting).

### TikTok

- Objective: Traffic/Leads ke situs. Konten organik murni (bukan iklan) lebih dulu: "POV: latihan interview bahasa Inggris", "bed making speed run", "beresin kesalahan fatal di CV cruise".
- Iklan: Spark Ads dari konten organik yang performanya bagus; target 18–30, Jawa Timur + nasional, interest pariwisata/bahasa Inggris.
- Budget: Rp50 ribu/hari.

### Pinterest

- Konten: infografis "9 posisi di kapal pesiar", "estimasi gaji crew", "checklist dokumen". Arahkan ke artikel blog, bukan langsung ke pendaftaran.
- Budget: Rp20–30 ribu/hari, hanya setelah akun punya ≥ 20 pin.

### LinkedIn

- Target: lulusan SMA/SMK usia 23–33 yang ingin pindah jalur kerja (mengikuti segmen program Executive kompetitor).
- Objective: Website visits/Leads, budget Rp50–100 ribu/hari. Jalankan belakangan.

---

## 6. Copy iklan (jujur, tanpa klaim berlebihan)

Semua copy mengikuti aturan yang sama dengan situs: tidak ada "dijamin kerja", "pasti berangkat", "gaji 10–40 juta". Sebut yang konkret.

### Google Search — headline (maks. 30 karakter per headline)

- "Kursus Kapal Pesiar di Pare"
- "LKP Kapal Pesiar & Perhotelan"
- "Kelas Kecil, Banyak Praktik"
- "Latihan Interview Bahasa Inggris"
- "Tanya Biaya & Jadwal via WA"

Deskripsi:
- "Pelatihan housekeeping, F&B, front office, dan English for hospitality untuk pemula. Di Kampung Inggris, Pare."
- "Belajar 1–3 bulan. Latihan CV dan simulasi interview. Biaya dijelaskan di awal, tanpa biaya tersembunyi."

### Meta / Instagram — primary text

> Mau kerja di kapal pesiar atau hotel, tapi bingung mulai dari mana?
>
> Di Sail Academy Pare kamu belajar keterampilan yang dipakai saat melamar: housekeeping, F&B service, front office, dan bahasa Inggris untuk tamu. Ditambah latihan menulis CV dan simulasi interview.
>
> Kelas 1–3 bulan di Kampung Inggris, Pare, Kediri. Untuk pemula, lulusan SMA/SMK.
>
> Kami tidak menjanjikan "dijamin kerja" — keputusan seleksi ada di perusahaan. Yang kami siapkan: keterampilan, bahasa Inggris, dan kesiapan interview.

Headline: "Kursus Kapal Pesiar & Perhotelan di Pare"
Description: "Kelas kecil, banyak praktik. Tanya biaya & jadwal via WhatsApp."

### TikTok — caption

> Latihan interview bahasa Inggris buat calon crew. "Tell me about yourself." — jawabannya bukan hafalan, tapi latihan. Kelas 1–3 bulan di Pare. #kapalpesiar #kursuspare #kampunginggris

### Retargeting (Meta)

> Masih mikirin program kapal pesiar? Ini rincian biaya dan jadwal terdekat. Chat admin, dijawab pada jam kerja.

---

## 7. Checklist verifikasi sebelum menaikkan budget

- [ ] `npm run build` lalu deploy; buka situs di jendela incognito.
- [ ] Banner cookie muncul; sebelum "Terima", tidak ada request ke `googletagmanager.com`, `facebook.net`, `tiktok.com`, `pinterest.com`, `licdn.com` (cek tab Network).
- [ ] Setelah "Terima", Pixel/Tag muncul di helper masing-masing platform.
- [ ] Kirim formulir uji di `/pendaftaran/` → event `lead` muncul di semua platform aktif, data masuk admin dengan `utm_source` yang benar.
- [ ] Klik tombol WhatsApp → event `whatsapp_click` muncul dengan `location`.
- [ ] Halaman `/admin/` tidak terindeks dan tidak memuat pixel.
- [ ] `Kebijakan Privasi` sudah menyebut platform yang dipakai.
- [ ] Tidak ada klaim "dijamin kerja" di teks iklan maupun landing page (cek ulang oleh orang lain).
