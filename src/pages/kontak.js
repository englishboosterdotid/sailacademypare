// Halaman /kontak/.
const site = require("../../site.config.js");
const chrome = require("../../lib/chrome.js");
const schema = require("../../lib/schema.js");
const { icon } = require("../../lib/icons.js");
const { pageHero } = require("../../lib/ui.js");

function kontakPage() {
  const crumbs = [{ name: "Beranda", href: "/" }, { name: "Kontak" }];
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.contact.mapsQuery)}&output=embed`;
  const body = `${pageHero({
    crumbs,
    eyebrow: "Kontak & lokasi",
    h1: "Hubungi SAIL Academy Pare",
    lead: "Tanya program, biaya, jadwal, atau paket sekolah lewat WhatsApp. Untuk kunjungan, buat janji dulu agar admin bisa menyiapkan waktu.",
  })}
<section class="section section-white">
  <div class="container contact-grid">
    <div>
      <p class="eyebrow">Kontak langsung</p>
      <h2>Chat WhatsApp atau buat janji kunjungan</h2>
      <ul class="contact-list" style="margin-top:1.2rem">
        <li>${icon("whatsapp")}<div><strong>WhatsApp</strong><a href="${chrome.waLink()}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kontak">${chrome.esc(
    site.contact.whatsappDisplay
  )}</a><br><span style="font-size:.84rem;color:var(--muted)">Dibalas pada jam kerja</span></div></li>
        ${site.contact.email ? `<li>${icon("mail")}<div><strong>Email</strong><a href="mailto:${chrome.esc(site.contact.email)}">${chrome.esc(site.contact.email)}</a></div></li>` : ""}
        <li>${icon("mapPin")}<div><strong>Alamat</strong>${chrome.esc(site.contact.address.street)}, ${chrome.esc(site.contact.address.city)}, ${chrome.esc(
    site.contact.address.region
  )}${site.contact.address.postalCode ? " " + chrome.esc(site.contact.address.postalCode) : ""}<br><a href="${chrome.esc(
    site.contact.mapsUrl
  )}" target="_blank" rel="noopener">Lihat di Google Maps</a></div></li>
        ${site.contact.hours ? `<li>${icon("clock")}<div><strong>Jam operasional</strong>${chrome.esc(site.contact.hours)}</div></li>` : ""}
      </ul>
      <div class="hero-actions" style="margin-top:1.5rem">
        <a class="btn btn-wa" href="${chrome.waLink("Halo SAIL Academy Pare, saya ingin bertanya.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="kontak_btn">${icon("whatsapp")} Chat WhatsApp</a>
        <a class="btn btn-outline" href="/pendaftaran/">Cek Kelayakan 1 Menit</a>
      </div>
      <div class="info-card" style="margin-top:1.5rem">
        <h3>Cara menuju lokasi</h3>
        <p>Lokasi kami di kawasan Kampung Inggris, Kecamatan Pare, Kabupaten Kediri. Dari pusat Kota Kediri atau stasiun, perjalanan ke Pare sekitar 30–45 menit dengan kendaraan. <a href="${chrome.esc(
          site.contact.mapsUrl
        )}" target="_blank" rel="noopener">Buka lokasi di Google Maps</a> untuk rutenya.</p>
      </div>
    </div>
    <div class="map-wrap">
      <iframe src="${mapSrc}" title="Peta lokasi Kampung Inggris Pare, Kediri" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  </div>
</section>
${chrome.ctaBand({ title: "Mau tanya dulu sebelum mendaftar?", text: "Silakan. Ceritakan latar belakang dan target kerjamu, admin akan menjelaskan program yang cocok, biayanya, dan jadwalnya.", waMsg: "Halo SAIL Academy Pare, saya ingin bertanya sebelum mendaftar." })}`;

  return chrome.layout({
    title: "Kontak & Lokasi | SAIL Academy Pare, Kampung Inggris Kediri",
    description:
      "Hubungi SAIL Academy Pare di Kampung Inggris, Pare, Kediri. Chat WhatsApp untuk tanya program hospitality, kapal pesiar, dan paket sekolah.",
    path: "/kontak/",
    active: "kontak",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

module.exports = { kontakPage };
