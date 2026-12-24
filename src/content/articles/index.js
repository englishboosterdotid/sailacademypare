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
];

// Thumbnail per artikel: foto relevan, bukan ikon generik.
const THUMBS = {
  "cara-jadi-crew-kapal-pesiar": ["hero-kapal-pesiar", "Peserta pelatihan hospitality Indonesia di dek kapal pesiar"],
  "syarat-kerja-di-kapal-pesiar": ["simulasi-interview", "Simulasi interview hospitality dalam bahasa Inggris"],
  "gaji-crew-kapal-pesiar": ["layanan-tamu", "Staf hospitality Indonesia melayani tamu hotel"],
  "posisi-di-kapal-pesiar": ["fb-service", "Praktik F&B Service dan table setup di restoran hotel"],
  "tips-lolos-interview-kapal-pesiar": ["simulasi-interview", "Latihan menjawab pertanyaan interview kapal pesiar"],
  "prospek-kerja-perhotelan": ["front-office", "Staf front office Indonesia menyambut tamu hotel"],
  "biaya-hidup-di-kampung-inggris-pare": ["kelas-english", "Kelas bahasa Inggris hospitality untuk peserta Indonesia"],
  "memilih-lembaga-kursus-kapal-pesiar": ["housekeeping", "Praktik housekeeping merapikan kamar hotel"],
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
