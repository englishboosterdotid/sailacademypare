// Halaman /pendaftaran/ — Cek Kelayakan 1 Menit.
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { pageHero } = require("../../lib/ui.js");

function pendaftaranPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Cek Kelayakan 1 Menit" }];
  const body = `${pageHero({
    crumbs,
    eyebrow: "Langkah pertama",
    h1: "Cek Kelayakan 1 Menit",
    lead: "Jawab delapan pertanyaan singkat tentang pendidikan, pengalaman, dan rencana mulai. Setelah itu admin menghubungimu lewat WhatsApp untuk konsultasi dan tes speaking singkat. Tahap ini belum berbayar dan belum mewajibkanmu mendaftar.",
  })}
<section class="section section-white">
  <div class="container contact-grid">
    <form class="form-card" id="eligibility-form" novalidate>
      <div class="form-grid">
        <div class="field"><label for="cek-name">Nama <span class="req">*</span></label><input id="cek-name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="Nama kamu" required><span class="error-msg"></span></div>
        <div class="field"><label for="cek-age">Usia <span class="req">*</span></label><input id="cek-age" name="age" type="number" min="15" max="60" inputmode="numeric" placeholder="Contoh: 21" required><span class="error-msg"></span></div>
        <div class="field"><label for="cek-education">Pendidikan terakhir <span class="req">*</span></label><select id="cek-education" name="education" required><option value="">Pilih pendidikan</option><option>SMA</option><option>SMK</option><option>D3</option><option>S1</option><option>Lainnya</option></select><span class="error-msg"></span></div>
        <div class="field"><label for="cek-domicile">Domisili <span class="req">*</span></label><input id="cek-domicile" name="domicile" type="text" maxlength="80" placeholder="Kota/kabupaten" required><span class="error-msg"></span></div>
        <div class="field field-full"><label for="cek-track">Program yang diminati <span class="req">*</span></label><select id="cek-track" name="track" required><option value="">Pilih program</option><option>Tahap 1 — Bahasa Inggris (4 minggu)</option><option>Marlins &amp; Interview Sprint (2–4 minggu)</option><option>Program 12 minggu (3 tahap kelas)</option><option>Belum tahu</option></select><span class="error-msg"></span></div>
        <div class="field field-full"><label for="cek-experience">Pengalaman hotel/restoran <span class="req">*</span></label><select id="cek-experience" name="experience" required><option value="">Pilih pengalaman</option><option>Belum ada</option><option>Kurang dari 6 bulan</option><option>6–12 bulan</option><option>Lebih dari 1 tahun</option></select><span class="error-msg"></span></div>
        <div class="field field-full"><label for="cek-readiness">Kesiapan mengikuti kelas 4 minggu di Pare <span class="req">*</span></label><select id="cek-readiness" name="readiness" required><option value="">Pilih kesiapan</option><option>Siap</option><option>Masih mempertimbangkan</option><option>Belum siap</option></select><span class="error-msg"></span></div>
        <div class="field field-full"><label for="cek-start">Rencana mulai <span class="req">*</span></label><input id="cek-start" name="start" type="text" maxlength="60" placeholder="Contoh: Januari 2027 / secepatnya" required><span class="error-msg"></span></div>
        <div class="field field-full"><label for="cek-whatsapp">Nomor WhatsApp kamu (opsional)</label><input id="cek-whatsapp" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" maxlength="20" placeholder="Contoh: 0812 3456 7890"><span class="error-msg"></span></div>
        <div class="field field-full"><label class="consent-check"><input id="cek-consent" name="consent" type="checkbox"> Saya setuju jawaban dan nomor WhatsApp saya disimpan agar admin SAIL Academy Pare bisa menghubungi saya soal konsultasi dan jadwal kelas.</label><span class="error-msg"></span></div>
      </div>
      <div class="form-actions">
        <button class="btn btn-wa btn-lg" type="submit">${icon("whatsapp")} Kirim &amp; Konsultasi via WhatsApp</button>
      </div>
      <div class="form-status" id="eligibility-status" role="status" aria-live="polite"></div>
      <p class="disclaimer-small">Jawabanmu disusun menjadi pesan WhatsApp. Kamu tetap bisa mengubahnya sebelum mengirim. Kalau kamu mengisi nomor WhatsApp dan mencentang persetujuan, jawabanmu juga tersimpan di sistem admin supaya tidak hilang bila pesan WhatsApp belum terkirim. Setelah itu admin mengirim <a href="/checklist-dokumen-pelaut/">checklist dokumen pelaut</a> dan perkiraan biayanya, gratis.</p>
    </form>
    <aside class="form-aside">
      <div class="info-card">
        <h3>Urutan prosesnya</h3>
        <ol style="margin:0;padding-left:1.1em;font-size:.92rem;color:var(--muted)">
          <li>Cek kelayakan 1 menit.</li>
          <li>Admin kirim checklist dokumen pelaut dan perkiraan biaya lewat WhatsApp.</li>
          <li>Konsultasi soal program, jadwal, dan biaya.</li>
          <li>Tes speaking singkat.</li>
          <li>DP Rp500.000 bila kamu memutuskan mendaftar Tahap 1.</li>
        </ol>
      </div>
      <div class="info-card">
        <h3>Program yang bisa kamu mulai</h3>
        <p>Tahap 1 — Bahasa Inggris Kru Kapal Pesiar, 4 minggu di Pare, maksimal 12 peserta. Biaya Rp1.990.000, camp sudah termasuk.</p>
        <p style="margin-bottom:0"><a href="/program/bahasa-inggris-kapal-pesiar/">Lihat Tahap 1 →</a><br><a href="/biaya/">Lihat rincian biaya →</a><br><a href="/program/">Lihat semua program →</a></p>
      </div>
      <div class="info-card">
        <h3>Untuk rombongan sekolah</h3>
        <p>Guru atau staf sekolah tidak perlu mengisi form ini. Lihat paket kegiatan dan minta proposal khusus sekolah.</p>
        <a class="btn btn-primary btn-block" href="/paket-sekolah/">Paket untuk Sekolah</a>
      </div>
    </aside>
  </div>
</section>`;

  return chrome.layout({
    title: "Cek Kelayakan 1 Menit | SAIL Academy Pare",
    description:
      "Cek kelayakan 1 menit untuk Tahap 1 Bahasa Inggris Kru Kapal Pesiar di SAIL Academy Pare, lalu konsultasi WhatsApp dan tes speaking singkat.",
    path: "/pendaftaran/",
    active: "pendaftaran",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

module.exports = { pendaftaranPage };
