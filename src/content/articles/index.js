const { readingTime } = require("../../../lib/markdown.js");

const raw = [
  require("./01-cara-jadi-crew-kapal-pesiar.js"),
  require("./02-syarat-kerja-di-kapal-pesiar.js"),
  require("./03-gaji-crew-kapal-pesiar.js"),
  require("./04-posisi-di-kapal-pesiar.js"),
  require("./05-tips-lolos-interview-kapal-pesiar.js"),
  require("./06-prospek-kerja-perhotelan.js"),
  require("./07-biaya-hidup-di-kampung-inggris-pare.js"),
  require("./08-memilih-lembaga-kursus-kapal-pesiar.js"),
  require("./09-fb-service-kapal-pesiar.js"),
  require("./10-housekeeping-kapal-pesiar.js"),
  require("./09-biaya-asli-jadi-kru-kapal-pesiar.js"),
  require("./10-sertifikat-stcw-bst-sat-ccm.js"),
  require("./11-berapa-lama-proses-sampai-on-board.js"),
  require("./12-biaya-penempatan-dilarang-mlc-2006.js"),
  require("./13-cara-cek-agensi-resmi-siukak.js"),
  require("./14-modus-penipuan-lowongan-kapal-pesiar.js"),
  require("./15-pertanyaan-interview-kapal-pesiar-dan-jawaban.js"),
  require("./16-apa-itu-marlins-test.js"),
  require("./17-cara-menjawab-tell-me-about-yourself.js"),
  require("./18-latihan-interview-bahasa-inggris-7-cara.js"),
  require("./19-housekeeping-vs-fb-service.js"),
  require("./20-kontrak-kerja-kru-pkl-mlc.js"),
  require("./21-biaya-kursus-kapal-pesiar.js"),
];

// Thumbnail per artikel: foto relevan, bukan ikon generik.
const THUMBS = {
  "cara-jadi-crew-kapal-pesiar": ["hero-kapal-pesiar", "Peserta pelatihan hospitality Indonesia di dek kapal pesiar"],
  "syarat-kerja-di-kapal-pesiar": ["simulasi-interview", "Peserta Indonesia mengikuti simulasi interview hospitality dalam bahasa Inggris"],
  "gaji-crew-kapal-pesiar": ["layanan-tamu", "Staf hospitality Indonesia melayani tamu di area restoran hotel"],
  "posisi-di-kapal-pesiar": ["fb-service", "Peserta pelatihan Indonesia mempraktikkan table setup dan tray service di restoran hotel"],
  "tips-lolos-interview-kapal-pesiar": ["simulasi-interview", "Peserta Indonesia berlatih menjawab pertanyaan interview hospitality dalam bahasa Inggris"],
  "prospek-kerja-perhotelan": ["front-office", "Staf front office Indonesia menyambut tamu hotel"],
  "biaya-hidup-di-kampung-inggris-pare": ["kelas-english", "Peserta Indonesia mengikuti kelas bahasa Inggris untuk layanan hospitality"],
  "fb-service-kapal-pesiar": ["fb-service", "Peserta pelatihan Indonesia mempraktikkan table setup dan tray service untuk layanan restoran"],
  "housekeeping-kapal-pesiar": ["housekeeping-kabin-kapal-pesiar", "Peserta pelatihan Indonesia merapikan tempat tidur kabin dengan trolley housekeeping di sampingnya"],
  "memilih-lembaga-kursus-kapal-pesiar": ["housekeeping", "Peserta pelatihan Indonesia merapikan tempat tidur dan memeriksa kamar hotel"],
  "biaya-asli-jadi-kru-kapal-pesiar": ["kelas-english", "Peserta pelatihan Indonesia belajar bahasa Inggris untuk layanan hospitality"],
  "sertifikat-stcw-bst-sat-ccm": ["hero-kapal-pesiar", "Peserta pelatihan hospitality Indonesia di dek kapal pesiar"],
  "berapa-lama-proses-sampai-on-board": ["simulasi-interview", "Peserta Indonesia mengikuti simulasi interview hospitality dalam bahasa Inggris"],
  "biaya-penempatan-dilarang-mlc-2006": ["hero-kapal-pesiar", "Peserta pelatihan hospitality Indonesia di dek kapal pesiar"],
  "cara-cek-agensi-resmi-siukak": ["front-office", "Staf front office Indonesia menyambut tamu hotel"],
  "modus-penipuan-lowongan-kapal-pesiar": ["simulasi-interview", "Peserta Indonesia berlatih menjawab pertanyaan interview hospitality dalam bahasa Inggris"],
  "pertanyaan-interview-kapal-pesiar-dan-jawaban": ["simulasi-interview", "Peserta Indonesia berlatih menjawab pertanyaan interview hospitality dalam bahasa Inggris"],
  "apa-itu-marlins-test": ["kelas-english", "Peserta pelatihan Indonesia mengikuti kelas bahasa Inggris untuk layanan hospitality"],
  "cara-menjawab-tell-me-about-yourself": ["simulasi-interview", "Peserta Indonesia berlatih memperkenalkan diri dalam interview hospitality berbahasa Inggris"],
  "latihan-interview-bahasa-inggris-7-cara": ["simulasi-interview", "Peserta Indonesia berlatih interview hospitality dalam bahasa Inggris"],
  "housekeeping-vs-fb-service": ["fb-service", "Peserta pelatihan Indonesia mempraktikkan table setup dan tray service di restoran hotel"],
  "kontrak-kerja-kru-pkl-mlc": ["front-office", "Staf front office Indonesia menyiapkan dokumen kedatangan tamu hotel"],
  "biaya-kursus-kapal-pesiar-bandingkan-model": ["layanan-tamu", "Staf hospitality Indonesia melayani tamu di area restoran hotel"],
};

// Tanggal hari ini menurut WIB. Artikel dengan date > hari ini dianggap terjadwal:
// belum ikut build, belum masuk sitemap, dan belum tampil di /blog/ sampai tanggalnya tiba.
const todayWIB = new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);

const enriched = raw
  .map((a) => {
    const t = THUMBS[a.slug] || ["hero-kapal-pesiar", a.title];
    return {
      ...a,
      image: a.image || `/assets/${t[0]}.webp`,
      thumb: `/assets/${t[0]}-thumb.webp`,
      imageAlt: t[1],
      readingTime: readingTime(a.body),
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

const articles = enriched.filter((a) => !a.date || a.date <= todayWIB);
const scheduled = enriched.filter((a) => a.date && a.date > todayWIB).sort((a, b) => (a.date > b.date ? 1 : -1));

function articleBySlug(slug) {
  return articles.find((a) => a.slug === slug);
}

module.exports = { articles, scheduled, articleBySlug, todayWIB };
