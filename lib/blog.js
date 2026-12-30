// Blog rendering shared by the static build (seed articles) and Cloudflare Pages Functions (D1 posts).
// Pure JS: uses only chrome, schema, markdown and site config.
const chrome = require("./chrome.js");
const schema = require("./schema.js");
const { renderMarkdown, readingTime } = require("./markdown.js");
const site = require("../site.config.js");
const { imageAltFor } = require("./image-alt.js");

const CATEGORY_IMAGES = {
  "Karier Kapal Pesiar": "hero-kapal-pesiar",
  "Karier Perhotelan": "layanan-tamu",
  "Info Kampung Inggris": "kelas-english",
  "Info Kursus": "simulasi-interview",
  "F&B Service": "fb-service",
  Housekeeping: "housekeeping-kabin-kapal-pesiar",
  "Biaya & Dokumen": "simulasi-interview",
  "Agensi & Legal": "simulasi-interview",
  "Interview & Marlins": "simulasi-interview",
};
const CATEGORY_IMAGE_ALT = {
  "Karier Kapal Pesiar": "Peserta pelatihan hospitality Indonesia mengenakan seragam navy dan merah di dek kapal pesiar",
  "Karier Perhotelan": "Staf hospitality Indonesia melayani tamu di area restoran hotel",
  "Info Kampung Inggris": "Peserta Indonesia mengikuti kelas bahasa Inggris untuk layanan hospitality",
  "Info Kursus": "Peserta Indonesia mengikuti simulasi interview hospitality dalam bahasa Inggris",
  "F&B Service": "Peserta pelatihan Indonesia mempraktikkan table setup dan tray service untuk layanan restoran",
  Housekeeping: "Peserta pelatihan Indonesia merapikan tempat tidur kabin dengan trolley housekeeping di sampingnya",
  "Biaya & Dokumen": "Peserta Indonesia mengikuti simulasi interview hospitality dalam bahasa Inggris",
  "Agensi & Legal": "Peserta Indonesia mengikuti simulasi interview hospitality dalam bahasa Inggris",
  "Interview & Marlins": "Peserta Indonesia mengikuti simulasi interview hospitality dalam bahasa Inggris",
};
const CATEGORY_ICONS = {
  "Karier Kapal Pesiar": "ship",
  "Karier Perhotelan": "hotel",
  "Info Kampung Inggris": "mapPin",
  "Info Kursus": "shield",
  "F&B Service": "utensils",
  Housekeeping: "bed",
  "Biaya & Dokumen": "file",
  "Agensi & Legal": "shield",
  "Interview & Marlins": "message",
};

function normalizePost(p) {
  const date = p.date || p.published_at || "";
  const updated = p.updated || p.updated_at || date;
  const body = p.body || p.content || "";
  return {
    slug: p.slug,
    title: p.title,
    metaTitle: p.metaTitle || p.meta_title || `${p.title} | ${site.name}`,
    metaDescription: p.metaDescription || p.meta_description || p.excerpt || "",
    excerpt: p.excerpt || "",
    image: p.image || p.cover_image || `/assets/${CATEGORY_IMAGES[p.category] || "hero-kapal-pesiar"}.webp`,
    thumb: p.thumb || (p.image || p.cover_image ? "" : `/assets/${CATEGORY_IMAGES[p.category] || "hero-kapal-pesiar"}-thumb.webp`),
    imageAlt: p.imageAlt || p.image_alt || imageAltFor(p.image || p.cover_image, CATEGORY_IMAGE_ALT[p.category] || p.title),
    category: p.category || "Artikel",
    icon: p.icon || CATEGORY_ICONS[p.category] || "book",
    date,
    updated,
    readingTime: p.readingTime || readingTime(body),
    body,
    related: p.related || [],
    faq: Array.isArray(p.faq)
      ? p.faq
      : (() => {
          try {
            const parsed = JSON.parse(p.faq || "[]");
            return Array.isArray(parsed) ? parsed : [];
          } catch (e) {
            return [];
          }
        })(),
  };
}

/**
 * Render a full article page.
 * @param {object} post - normalized or raw post (seed or D1 row)
 * @param {object} opts - { relatedHtml?: string }
 */
function articlePage(post, opts = {}) {
  const p = normalizePost(post);
  const path = `/blog/${p.slug}/`;
  const md = renderMarkdown(p.body);
  const html = md.html.replace(/<!--INLINE_CTA-->/g, chrome.inlineCta());

  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Panduan", href: "/blog/" },
    { name: p.title },
  ];

  const jsonLd = [schema.organization(), schema.article(p, path, p.image || undefined), schema.breadcrumb(crumbs)];
  if (p.faq && p.faq.length) jsonLd.push(schema.faqPage(p.faq));
  const coverHtml = p.image
    ? `<figure class="article-cover"><img src="${chrome.esc(p.image)}" ${p.thumb ? `srcset="${chrome.esc(p.thumb)} 800w, ${chrome.esc(p.image)} 1280w" sizes="(max-width:760px) 100vw, 820px"` : ""} alt="${chrome.esc(p.imageAlt)}" width="1280" height="720" loading="eager" fetchpriority="high" decoding="async"></figure>`
    : "";

  const tocHtml = md.toc.length >= 3
    ? `<aside class="toc" aria-label="Daftar isi">
  <h2>Daftar Isi</h2>
  <ol>
    ${md.toc.map((t) => `<li><a href="#${t.id}">${chrome.esc(t.text)}</a></li>`).join("\n    ")}
  </ol>
  <div class="toc-cta">
    <a class="btn btn-wa btn-sm" href="${chrome.waLink(p.waMsg || "Halo SAIL Academy Pare, saya ingin bertanya tentang program kursus.")}" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="toc">${require("./icons.js").icon("whatsapp")} Tanya Admin</a>
  </div>
</aside>`
    : "";

  const body = `${chrome.breadcrumbs(crumbs)}
<div class="container">
  <div class="article-layout">
    <article>
      <header class="article-header">
        <p class="eyebrow">${chrome.esc(p.category)}</p>
        <h1>${chrome.esc(p.title)}</h1>
        ${p.excerpt ? `<p class="lead">${chrome.esc(p.excerpt)}</p>` : ""}
        <div class="article-meta">
          <span>${require("./icons.js").icon("calendar")} <time datetime="${chrome.esc(p.date)}">${chrome.esc(chrome.formatDate(p.date))}</time></span>
          <span>${require("./icons.js").icon("clock")} ${chrome.esc(String(p.readingTime))} menit baca</span>
          <span>${require("./icons.js").icon("users")} Tim ${chrome.esc(site.name)}</span>
          ${p.updated && p.updated !== p.date ? `<span>${require("./icons.js").icon("checkCircle")} Diperbarui ${chrome.esc(chrome.formatDate(p.updated))}</span>` : ""}
        </div>
      </header>
      ${coverHtml}
      <div class="prose">
${html}
      </div>
      ${opts.relatedHtml || ""}
      ${p.faq && p.faq.length ? `<div class="related"><h2>Pertanyaan yang Sering Diajukan</h2>${p.faq
        .map((f) => `<details class="faq-item"><summary><span>${chrome.esc(f.q)}</span><span class="faq-icon" aria-hidden="true"></span></summary><div class="faq-answer"><p>${chrome.esc(f.a)}</p></div></details>`)
        .join("\n")}</div>` : ""}
    </article>
    ${tocHtml}
  </div>
</div>
${chrome.ctaBand({
  title: "Mau tahu program mana yang cocok?",
  text: "Ceritakan pendidikan dan pengalamanmu ke admin lewat WhatsApp. Kami bantu pilihkan programnya, sekaligus jelaskan biaya dan jadwal terdekat. Konsultasi awal belum berbayar.",
  waMsg: "Halo SAIL Academy Pare, saya membaca artikel dan ingin konsultasi program kursus.",
})}`;

  return chrome.layout({
    title: p.metaTitle,
    description: p.metaDescription,
    path,
    active: "blog",
    ogType: "article",
    image: p.image || undefined,
    imageAlt: p.imageAlt,
    jsonLd,
    body,
    bodyClass: "page-article",
  });
}

/**
 * Render the blog index for a list of posts (seed + D1 merged by caller).
 */
function blogIndexPage(posts) {
  const path = "/blog/";
  const crumbs = [
    { name: "Beranda", href: "/" },
    { name: "Panduan" },
  ];
  const cards = posts.map((p) => chrome.articleCard(normalizePost(p))).join("\n");

  const body = `<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">${chrome.crumbOl(crumbs)}</nav>
    <p class="eyebrow">Artikel &amp; Panduan</p>
    <h1>Panduan Karier Kapal Pesiar, Perhotelan &amp; Info Kampung Inggris Pare</h1>
    <p class="lead">Baca dulu syarat kerja, kisaran gaji, dan biaya hidup di Pare sebelum kamu mendaftar kursus hospitality atau kapal pesiar.</p>
  </div>
</section>
<section class="section">
  <div class="container">
    ${posts.length ? `<div class="grid grid-3">\n${cards}\n    </div>` : `<p>Belum ada artikel. Silakan kembali lagi nanti.</p>`}
  </div>
</section>
${chrome.ctaBand({
  title: "Belum yakin program mana yang cocok?",
  text: "Sebutkan pendidikan terakhir dan rencana kerjamu. Admin akan menjelaskan program yang sesuai dengan pengalamanmu, tanpa kewajiban mendaftar.",
  waMsg: "Halo SAIL Academy Pare, saya ingin konsultasi program kursus.",
})}`;

  return chrome.layout({
    title: "Artikel Karier Kapal Pesiar & Perhotelan | SAIL Academy Pare",
    description:
      "Kumpulan artikel tentang karier kapal pesiar, perhotelan, biaya hidup di Kampung Inggris Pare, dan tips memilih lembaga kursus.",
    path,
    active: "blog",
    jsonLd: [schema.organization(), schema.breadcrumb(crumbs)],
    body,
  });
}

module.exports = { articlePage, blogIndexPage, normalizePost, CATEGORY_ICONS };
