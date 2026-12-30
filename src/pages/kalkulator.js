// Halaman /kalkulator-biaya/.
const site = require("../../site.config.js");
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { pageHero } = require("../../lib/ui.js");

function kalkulatorPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Biaya", href: "/biaya/" }, { name: "Kalkulator Biaya" }];
  const items = [
    { id: "paspor", label: "Paspor", note: "Wajib. Masa berlaku minimal 6–12 bulan.", min: 650000, max: 950000, price: "Rp650–950 rb", checked: true },
    { id: "bst", label: "STCW Basic Safety Training (BST)", note: "Wajib semua kru. Berlaku 5 tahun.", min: 1800000, max: 3500000, price: "Rp1,8–3,5 jt", checked: true },
    { id: "buku-pelaut", label: "Buku pelaut", note: "Butuh BST dan ijazah.", min: 100000, max: 300000, price: "Rp100–300 rb", checked: false },
    { id: "sat", label: "Security Awareness Training (SAT/SDSD)", note: "Sesuai ISPS Code.", min: 600000, max: 1200000, price: "Rp600 rb–1,2 jt", checked: false },
    { id: "ccm", label: "Crowd & Crisis Management (CCM)", note: "Untuk posisi yang berhubungan dengan penumpang.", min: 750000, max: 1500000, price: "Rp750 rb–1,5 jt", checked: false },
    { id: "peme", label: "Medical check-up (PEME)", note: "Di klinik yang disetujui perusahaan.", min: 2500000, max: 4800000, price: "Rp2,5–4,8 jt", checked: true },
    { id: "c1d", label: "Visa C1/D (Amerika Serikat)", note: "Sekitar USD 185. Sering diganti perusahaan setelah on board.", min: 2900000, max: 3250000, price: "± Rp3 jt", checked: false },
    { id: "mcv", label: "Visa MCV (Australia)", note: "Biaya pemerintah AUD 0.", min: 0, max: 0, price: "Gratis", checked: false },
    { id: "cadangan", label: "Dana cadangan transport & penginapan", note: "Untuk ke klinik, pusat pelatihan, dan masa tunggu.", min: 1000000, max: 3000000, price: "Rp1–3 jt", checked: false },
    { id: "tahap1", label: "Tahap 1 — Bahasa Inggris Kru Kapal Pesiar (4 minggu)", note: "Rp1.990.000, camp 4 minggu sudah termasuk.", min: 1990000, max: 1990000, price: "Rp1,99 jt", checked: false },
    { id: "program", label: "Program Kru Kapal Pesiar 12 Minggu (3 tahap kelas)", note: "Rp9.990.000, camp sudah termasuk, dibayar per tahap.", min: 9990000, max: 9990000, price: "Rp9,99 jt", checked: false },
    { id: "marlins", label: "Marlins & Interview Sprint (2–4 minggu)", note: "Kelas singkat untuk yang sudah berpengalaman hotel.", min: 999000, max: 1490000, price: "Rp999 rb–1,49 jt", checked: false },
  ];
  const faq = [
    {
      q: "Apakah estimasi ini harga resmi?",
      a: "Bukan. Ini kisaran pasar 2026 untuk membantu kamu menghitung total sebelum memutuskan. Harga tiap kota, klinik, dan pusat pelatihan bisa berbeda. Biaya program SAIL sendiri mengikuti halaman biaya.",
    },
    {
      q: "Kenapa biaya dokumen tidak termasuk biaya program?",
      a: "Karena paspor, BST, SAT, CCM, medical, dan visa dibayar ke pihak lain, bukan ke lembaga pelatihan. Program pelatihan menyiapkan kamu untuk wawancara, bukan menggantikan biaya dokumen.",
    },
    {
      q: "Apakah visa C1/D pasti diganti perusahaan?",
      a: "Tidak pasti. Banyak perusahaan kapal pesiar mengganti biaya visa setelah on board, tetapi kebijakan tiap perusahaan berbeda. Simpan kuitansi asli dan konfirmasi tertulis.",
    },
    {
      q: "Apakah ada biaya penempatan?",
      a: "Tidak. Agen rekrutmen yang sah tidak memungut biaya penempatan dari pelaut. Kalau ada yang meminta, itu tanda bahaya.",
    },
  ];

  const listHtml = items
    .map(
      (it) => `<label class="cost-item" for="cost-${it.id}">
          <input type="checkbox" id="cost-${it.id}" value="${it.id}" data-min="${it.min}" data-max="${it.max}" data-label="${chrome.esc(it.label)}"${it.checked ? " checked" : ""}>
          <span class="cost-body"><span class="cost-name">${chrome.esc(it.label)}</span><small>${chrome.esc(it.note)}</small></span>
          <span class="cost-price">${chrome.esc(it.price)}</span>
        </label>`
    )
    .join("\n        ");

  const body = `${pageHero({
    crumbs,
    eyebrow: "Kalkulator biaya",
    h1: "Kalkulator Biaya Jadi Kru Kapal Pesiar",
    lead: "Hitung perkiraan total biaya dari nol sampai siap melamar: paspor, BST, SAT, CCM, medical, visa, dan program pelatihan. Centang komponen yang kamu perlukan, lalu kirim estimasinya ke admin lewat WhatsApp.",
  })}
<section class="section section-white">
  <div class="container">
    <div class="cost-grid" id="cost-calculator" data-wa="${chrome.esc(site.contact.whatsapp)}">
      <div>
        <h2>Pilih komponen biaya</h2>
        <p>Centang komponen yang kamu perlukan. Kisaran harga mengikuti pasar 2026; angka tiap kota dan penyedia bisa berbeda.</p>
        <div class="cost-list">
        ${listHtml}
        </div>
      </div>
      <div class="cost-panel">
        <div class="calc-result" aria-live="polite">
          <span>Estimasi total</span><br><strong id="cost-total">Rp4.950.000 – Rp9.250.000</strong>
          <p id="cost-detail">Centang komponen untuk melihat estimasi.</p>
          <p class="cost-note">Belum termasuk biaya hidup selama menunggu jadwal dan pengeluaran pribadi.</p>
        </div>
        <div class="cost-actions">
          <a class="btn btn-wa btn-block" id="cost-wa" href="${chrome.waLink("Halo SAIL Academy Pare, saya sudah hitung estimasi biaya. Saya ingin konsultasi langkah berikutnya.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kalkulator_biaya">${icon("whatsapp")} Kirim Estimasi via WhatsApp</a>
          <a class="btn btn-primary btn-block" href="/pendaftaran/">Cek Kelayakan 1 Menit</a>
        </div>
        <p class="disclaimer-small">Estimasi ini bukan penawaran resmi. Biaya program SAIL Academy Pare dijelaskan di halaman <a href="/biaya/">Biaya</a>.</p>
      </div>
    </div>
  </div>
</section>
<section class="section section-sand">
  <div class="container">
    <div class="section-head">
      <p class="eyebrow">Checklist</p>
      <h2>Checklist dokumen sebelum melamar</h2>
      <p>Siapkan dokumen berikut lebih awal supaya tidak kehilangan jadwal wawancara.</p>
    </div>
    <div class="check-grid">
      <ul class="check-list dark">
        <li>${icon("checkCircle")} Paspor (masa berlaku minimal 6–12 bulan)</li>
        <li>${icon("checkCircle")} STCW Basic Safety Training (BST)</li>
        <li>${icon("checkCircle")} Buku pelaut</li>
        <li>${icon("checkCircle")} Security Awareness Training (SAT/SDSD)</li>
        <li>${icon("checkCircle")} Crowd &amp; Crisis Management (CCM)</li>
        <li>${icon("checkCircle")} Medical check-up (PEME) di klinik yang disetujui</li>
      </ul>
      <ul class="check-list dark">
        <li>${icon("checkCircle")} Visa C1/D (jika akan ke Amerika) atau MCV (Australia)</li>
        <li>${icon("checkCircle")} KTP, KK, ijazah, dan transkrip</li>
        <li>${icon("checkCircle")} Pas foto terbaru</li>
        <li>${icon("checkCircle")} CV bahasa Inggris</li>
        <li>${icon("checkCircle")} Sertifikat pelatihan (jika sudah ada)</li>
        <li>${icon("checkCircle")} Salinan digital semua dokumen</li>
      </ul>
    </div>
    <p class="disclaimer-small">Urutan yang disarankan: paspor, BST, buku pelaut, SAT dan CCM, medical, lalu visa. Baca penjelasannya di <a href="/blog/sertifikat-stcw-bst-sat-ccm/">artikel sertifikat STCW, BST, SAT, dan CCM</a>.</p>
    <p style="margin-top:1.1rem"><a class="btn btn-outline" href="/checklist-dokumen-pelaut/">Buka Checklist Dokumen Pelaut ${icon("file")}</a></p>
  </div>
</section>
${chrome.faqBlock(faq, { eyebrow: "FAQ kalkulator", title: "Pertanyaan seputar estimasi biaya", id: "faq" })}
${chrome.ctaBand({ title: "Sudah tahu total biayamu?", text: "Kirim estimasinya ke admin lewat WhatsApp. Admin akan menjelaskan urutan dokumen, jadwal terdekat, dan apakah program pelatihan cocok untukmu. Konsultasi awal belum berbayar.", waMsg: "Halo SAIL Academy Pare, saya sudah hitung estimasi biaya dan ingin konsultasi langkah berikutnya." })}
<script src="/scripts/kalkulator.js?v=20261230" defer></script>`;

  return chrome.layout({
    title: "Kalkulator Biaya Jadi Kru Kapal Pesiar | SAIL Academy",
    description:
      "Hitung estimasi total biaya jadi kru kapal pesiar: paspor, BST, SAT, CCM, medical, visa, dan program pelatihan. Lengkap dengan checklist dokumen.",
    path: "/kalkulator-biaya/",
    active: "biaya",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(faq)],
    body,
  });
}

module.exports = { kalkulatorPage };
