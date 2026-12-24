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

const articles = raw
  .map((a) => ({
    ...a,
    readingTime: readingTime(a.body),
  }))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

function articleBySlug(slug) {
  return articles.find((a) => a.slug === slug);
}

module.exports = { articles, articleBySlug };
