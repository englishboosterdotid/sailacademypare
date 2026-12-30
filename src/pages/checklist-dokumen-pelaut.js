// Halaman /checklist-dokumen-pelaut/ — panduan gratis dokumen untuk melamar kapal pesiar.
const site = require("../../site.config.js");
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { pageHero } = require("../../lib/ui.js");

function checklistPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Checklist Dokumen Pelaut" }];
  const pdf = "/downloads/checklist-dokumen-pelaut.pdf";
  const waMsg = "Halo SAIL Academy Pare, saya sudah lihat checklist dokumen pelaut. Saya ingin tanya urutan berkas yang perlu saya siapkan.";

  const pribadi = [
    ["KTP", "Identitas dasar untuk semua pendaftaran", "Dinas Kependudukan dan Pencatatan Sipil", "Pastikan nama dan tanggal lahir sama persis dengan dokumen lain"],
    ["Kartu Keluarga", "Berkas administrasi agen dan perusahaan", "Dinas Kependudukan dan Pencatatan Sipil", "Fotokopi satu lembar, nama kepala keluarga jelas"],
    ["Paspor", "Identitas perjalanan dan syarat utama melamar", "Kantor Imigrasi", "Masa berlaku sebaiknya masih 18–24 bulan saat melamar"],
    ["Ijazah dan transkrip", "Bukti pendidikan terakhir", "Sekolah atau perguruan tinggi", "Legalisir bila diminta agen"],
    ["SKCK", "Surat keterangan catatan kepolisian", "Polres setempat", "Masa berlaku terbatas, urus mendekati waktu melamar"],
    ["Surat keterangan sehat", "Kesehatan umum", "Puskesmas atau klinik", "Beberapa agen meminta hasil laboratorium dasar"],
    ["Foto", "Berkas lamaran dan dokumen pelaut", "Studio foto", "Latar merah dan putih, ukuran 3x4 dan 4x6, pakaian formal"],
  ];

  const pelaut = [
    ["Buku pelaut (seaman book)", "Buku identitas pelaut, wajib untuk bekerja di kapal", "Kantor Kesyahbandaran dan Otoritas Pelabuhan (Kemenhub)", "Alur dan biaya mengikuti kantor setempat; bawa dokumen pribadi lengkap"],
    ["Sertifikat BST/STCW", "Pelatihan keselamatan dasar pelaut", "Lembaga pelatihan yang disetujui", "Masa berlaku terbatas dan perlu diperbarui berkala"],
    ["Sertifikat medis pelaut", "Kelayakan kesehatan untuk bekerja di kapal", "Klinik atau dokter yang ditunjuk", "Periksa daftar klinik yang diterima agen tujuan"],
    ["Sertifikat pelatihan", "Bukti kursus bahasa dan hospitality", "SAIL Academy Pare dan lembaga terkait", "Sertifikat fisik Tahap 1, Tahap 2, Tahap 3, dan Marlins bila diambil"],
  ];

  const biaya = [
    ["Paspor", "Rp650–950 ribu", "Wajib, masa berlaku minimal 6–12 bulan"],
    ["STCW Basic Safety Training (BST)", "Rp1,8–3,5 juta", "Wajib semua kru, berlaku 5 tahun"],
    ["Buku pelaut", "Rp100–300 ribu", "Butuh BST dan ijazah"],
    ["Security Awareness Training (SAT/SDSD)", "Rp600 ribu–1,2 juta", "Sesuai ISPS Code"],
    ["Crowd &amp; Crisis Management (CCM)", "Rp750 ribu–1,5 juta", "Untuk posisi yang berhubungan dengan penumpang"],
    ["Medical check-up (PEME)", "Rp2,5–4,8 juta", "Di klinik yang disetujui perusahaan"],
    ["Visa C1/D (Amerika Serikat)", "± Rp3 juta", "Sekitar USD 185, sering diganti perusahaan setelah on board"],
    ["Visa MCV (Australia)", "Gratis", "Biaya pemerintah AUD 0"],
    ["Dana cadangan transport &amp; penginapan", "Rp1–3 juta", "Untuk ke klinik, pusat pelatihan, dan masa tunggu"],
  ];

  const urutan = [
    "Rapikan KTP, KK, ijazah, dan foto. Ini paling cepat dan tidak bergantung orang lain.",
    "Urus paspor lebih awal; prosesnya butuh waktu dan menjadi syarat dokumen lain.",
    "Urus SKCK dan surat sehat mendekati waktu melamar, karena masa berlakunya terbatas.",
    "Buku pelaut dan BST/STCW diurus setelah ada kepastian agen atau perusahaan yang dituju, supaya jenis dan masa berlakunya sesuai permintaan.",
    "Pemeriksaan medis pelaut dilakukan setelah ada instruksi agen.",
    "Visa dan tiket diurus setelah dinyatakan diterima, biasanya dibantu agen.",
  ];

  const digital = [
    "Scan semua dokumen dalam format PDF, warna, terbaca jelas, ukuran wajar.",
    "Beri nama file yang seragam: NAMA_Dokumen_Tahun.pdf.",
    "Simpan satu folder cadangan di penyimpanan awan, bukan hanya di ponsel.",
    "CV dan surat lamaran disimpan dalam format PDF terpisah, bukan hasil scan.",
  ];

  const waspada = [
    "Jangan menyerahkan dokumen asli ke agen tanpa tanda terima tertulis.",
    "Periksa legalitas agen sebelum membayar biaya apa pun; tanyakan nomor izin dan alamat kantornya.",
    "Lembaga tidak meminta PIN, OTP, atau password. Jangan pernah mengirimkannya.",
    "Biaya dokumen dibayar langsung ke penerbit atau agen resmi, bukan lewat perantara pribadi.",
  ];

  const faq = [
    {
      q: "Apakah checklist ini gratis?",
      a: "Gratis dan tidak perlu daftar. Bisa dibaca di halaman ini atau diunduh sebagai PDF untuk dibawa saat mengurus dokumen.",
    },
    {
      q: "Berapa total biaya yang perlu disiapkan?",
      a: "Tergantung dokumen yang kamu perlukan. Paspor Rp650–950 ribu, BST Rp1,8–3,5 juta, medical Rp2,5–4,8 juta, visa C1/D sekitar Rp3 juta. Hitung sesuai kebutuhanmu di kalkulator biaya.",
    },
    {
      q: "Apakah SAIL menguruskan dokumen pelaut?",
      a: "Tidak. Buku pelaut, BST, SAT, CCM, medical, dan visa diterbitkan pihak lain dan biayanya tidak termasuk biaya program. Pendampingan urutan dan pemeriksaan berkas dilakukan di Tahap 3.",
    },
    {
      q: "Kapan sebaiknya mulai mengurus dokumen?",
      a: "Paspor paling awal karena menjadi syarat dokumen lain. SKCK, surat sehat, dan medical diurus mendekati waktu melamar karena masa berlakunya terbatas. Buku pelaut dan BST setelah ada kepastian agen atau perusahaan yang dituju.",
    },
  ];

  const table = (rows, caption) => `<div class="table-wrap"><table>
        <thead><tr><th scope="col">Dokumen</th><th scope="col">Diterbitkan oleh</th><th scope="col">Catatan</th></tr></thead>
        <tbody>
          ${rows
            .map(
              (r) =>
                `<tr><th scope="row">${r[0]}<br><small style="font-weight:400;color:var(--muted)">${chrome.esc(r[1])}</small></th><td>${chrome.esc(r[2])}</td><td>${chrome.esc(r[3])}</td></tr>`
            )
            .join("\n          ")}
        </tbody>
      </table></div>`;

  const body = `${pageHero({
    crumbs,
    eyebrow: "Panduan gratis",
    h1: "Checklist Dokumen Pelaut",
    lead: "Dokumen apa saja yang perlu disiapkan untuk melamar kerja di kapal pesiar, siapa yang menerbitkan, dan urutan mengurusnya. Bisa dibaca di halaman ini atau diunduh sebagai PDF.",
    extra: `<div class="hero-actions" style="margin-top:1.2rem">
      <a class="btn btn-primary btn-lg" href="${pdf}" download>${icon("file")} Unduh Checklist (PDF)</a>
      <a class="btn btn-wa btn-lg" href="${chrome.waLink(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="checklist_hero">${icon("whatsapp")} Tanya Urutan Berkas</a>
    </div>`,
  })}
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <p>Dokumen untuk melamar ke kapal pesiar dibagi dua: dokumen pribadi yang diurus sendiri, dan dokumen pelaut yang diterbitkan lembaga resmi. Sebagian bisa disiapkan lebih awal, sebagian menunggu kepastian agen. Daftar berikut dipakai admin SAIL saat mendampingi peserta Tahap 3.</p>

      <h2>Dokumen pribadi</h2>
      ${table(pribadi)}

      <h2>Dokumen pelaut</h2>
      ${table(pelaut)}
      <p class="disclaimer-small">Dokumen pelaut, medikal, dan visa diterbitkan pihak lain dan biayanya tidak termasuk biaya program pelatihan.</p>
    </div>
  </div>
</section>
<section class="section section-sand">
  <div class="container narrow">
    <div class="prose">
      <h2>Urutan yang disarankan</h2>
      <ol>
        ${urutan.map((t) => `<li>${chrome.esc(t)}</li>`).join("\n        ")}
      </ol>

      <h2>Berkas digital</h2>
      <ul>
        ${digital.map((t) => `<li>${chrome.esc(t)}</li>`).join("\n        ")}
      </ul>

      <p>CV dan surat lamaran sebaiknya disimpan sebagai file terpisah, bukan digabung dengan hasil scan. Templat CV satu halaman berbahasa Inggris bisa diunduh gratis di <a href="/template-cv-kru-kapal-pesiar/">Template CV Kru Kapal Pesiar</a>.</p>

      <h2>Kewaspadaan</h2>
      <div class="callout">
        <p><strong>Hindari penipuan berkedok agen.</strong></p>
        <ul>
          ${waspada.map((t) => `<li>${chrome.esc(t)}</li>`).join("\n          ")}
        </ul>
      </div>
    </div>
  </div>
</section>
<section class="section section-white">
  <div class="container narrow">
    <div class="prose">
      <h2>Perkiraan biaya dokumen</h2>
      <p>Kisaran pasar 2026, bisa berbeda antar-kantor dan antar-klinik. Angka ini untuk membantu menyiapkan dana, bukan harga resmi.</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Komponen</th><th scope="col">Kisaran 2026</th><th scope="col">Catatan</th></tr></thead>
        <tbody>
          ${biaya.map((r) => `<tr><th scope="row">${r[0]}</th><td style="white-space:nowrap">${chrome.esc(r[1])}</td><td>${chrome.esc(r[2])}</td></tr>`).join("\n          ")}
        </tbody>
      </table></div>
      <p>Mau menghitung sesuai dokumen yang kamu perlukan? Pakai <a href="/kalkulator-biaya/">kalkulator biaya total</a>, hasilnya bisa langsung dikirim ke admin lewat WhatsApp.</p>
    </div>
  </div>
</section>
${chrome.faqBlock(faq, { eyebrow: "FAQ dokumen", title: "Pertanyaan seputar dokumen pelaut", id: "faq" })}
${chrome.ctaBand({
  title: "Berkasmu sudah lengkap?",
  text: "Kirim daftar dokumen yang sudah selesai, admin bantu periksa urutannya dan jadwal terdekat. Konsultasi awal belum berbayar.",
  waMsg: "Halo SAIL Academy Pare, saya sudah cek checklist dokumen pelaut dan ingin tanya urutan berkas yang perlu saya siapkan.",
})}`;

  return chrome.layout({
    title: "Checklist Dokumen Pelaut Kapal Pesiar (Gratis, PDF) | SAIL",
    description:
      "Dokumen pribadi dan dokumen pelaut untuk melamar kapal pesiar: penerbit, urutan mengurus, kewaspadaan agen, dan kisaran biaya. Gratis, ada PDF.",
    path: "/checklist-dokumen-pelaut/",
    active: "biaya",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs), schema.faqPage(faq)],
    body,
  });
}

module.exports = { checklistPage };
