// Descriptive Indonesian alt text for the site's informative images.
// Keep these factual and natural; they describe the picture, not a keyword list.
const IMAGE_ALT = {
  "og.jpg": "Enam peserta pelatihan hospitality Indonesia berseragam navy dan merah berdiri di dek kapal pesiar saat matahari terbenam",
  "hero-kapal-pesiar.webp": "Peserta pelatihan hospitality Indonesia mengenakan seragam navy dan merah di dek kapal pesiar",
  "hero-kapal-pesiar-thumb.webp": "Peserta pelatihan hospitality Indonesia mengenakan seragam navy dan merah di dek kapal pesiar",
  "fb-service.webp": "Peserta pelatihan Indonesia mempraktikkan table setup dan tray service di restoran hotel",
  "fb-service-thumb.webp": "Peserta pelatihan Indonesia mempraktikkan table setup dan tray service di restoran hotel",
  "housekeeping.webp": "Peserta pelatihan Indonesia merapikan tempat tidur dan memeriksa kamar hotel",
  "housekeeping-thumb.webp": "Peserta pelatihan Indonesia merapikan tempat tidur dan memeriksa kamar hotel",
  "paket-sekolah.webp": "Rombongan siswa Indonesia belajar table manner bersama instruktur hospitality",
  "paket-sekolah-thumb.webp": "Rombongan siswa Indonesia belajar table manner bersama instruktur hospitality",
  "front-office.webp": "Staf hospitality Indonesia menyambut tamu di meja front office hotel",
  "front-office-thumb.webp": "Staf hospitality Indonesia menyambut tamu di meja front office hotel",
  "kelas-english.webp": "Peserta Indonesia mengikuti kelas bahasa Inggris untuk layanan hospitality",
  "kelas-english-thumb.webp": "Peserta Indonesia mengikuti kelas bahasa Inggris untuk layanan hospitality",
  "simulasi-interview.webp": "Peserta Indonesia mengikuti simulasi interview hospitality dalam bahasa Inggris",
  "simulasi-interview-thumb.webp": "Peserta Indonesia mengikuti simulasi interview hospitality dalam bahasa Inggris",
  "layanan-tamu.webp": "Staf hospitality Indonesia melayani tamu di area restoran hotel",
  "housekeeping-kabin-kapal-pesiar.webp": "Peserta pelatihan Indonesia merapikan tempat tidur kabin dengan trolley housekeeping di sampingnya",
  "housekeeping-kabin-kapal-pesiar-thumb.webp": "Peserta pelatihan Indonesia merapikan tempat tidur kabin dengan trolley housekeeping di sampingnya",
  "layanan-tamu-thumb.webp": "Staf hospitality Indonesia melayani tamu di area restoran hotel",
};

function imageAltFor(src, fallback = "") {
  const clean = String(src || "").split(/[?#]/)[0];
  const file = clean.split("/").filter(Boolean).pop() || "";
  return IMAGE_ALT[file] || String(fallback || "").trim();
}

module.exports = { IMAGE_ALT, imageAltFor };
