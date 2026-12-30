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
};

const articles = raw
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

function articleBySlug(slug) {
  return articles.find((a) => a.slug === slug);
}

module.exports = { articles, articleBySlug };
