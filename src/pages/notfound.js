// Halaman 404.
const chrome = require("../../lib/chrome.js");

function notFoundPage() {
  const body = `<section class="not-found">
  <div class="container">
    <p class="big">404</p>
    <h1>Halaman tidak ditemukan</h1>
    <p>Maaf, halaman yang kamu cari sudah dipindahkan atau alamatnya salah ketik. Kembali ke beranda, atau lihat daftar program di bawah.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="/">Kembali ke Beranda</a>
      <a class="btn btn-outline" href="/program/">Lihat Program</a>
    </div>
  </div>
</section>`;
  return chrome.layout({
    title: "Halaman Tidak Ditemukan | SAIL Academy Pare",
    description: "Halaman yang kamu cari tidak ditemukan di situs SAIL Academy Pare. Kembali ke beranda atau lihat program kursus kapal pesiar dan perhotelan kami.",
    path: "/404.html",
    noindex: true,
    body,
  });
}

module.exports = { notFoundPage };
