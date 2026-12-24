// JSON-LD structured data builders (pure JS, shared by build + Pages Functions)
const site = require("../site.config.js");
const chrome = require("./chrome.js");
const { programPrice, priceMin } = require("../src/content/pricing.js");

const ORG_ID = () => chrome.base() + "/#organization";
const SITE_ID = () => chrome.base() + "/#website";

function postalAddress() {
  const a = site.contact.address;
  return {
    "@type": "PostalAddress",
    streetAddress: a.street,
    addressLocality: a.city,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

function organization() {
  const sameAs = Object.values(site.social || {}).filter(Boolean);
  const org = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORG_ID(),
    name: site.name,
    legalName: site.legalName,
    url: chrome.base() + "/",
    logo: chrome.base() + "/assets/apple-touch-icon.png",
    image: chrome.base() + "/assets/og.png",
    description: site.description,
    telephone: "+" + site.contact.whatsapp,
    email: site.contact.email,
    address: postalAddress(),
    areaServed: { "@type": "Country", name: "Indonesia" },
    knowsLanguage: ["id", "en"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: (site.contact.openingHours && site.contact.openingHours.days) || [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
        ],
        opens: (site.contact.openingHours && site.contact.openingHours.opens) || "08:00",
        closes: (site.contact.openingHours && site.contact.openingHours.closes) || "20:00",
      },
    ],
  };
  if (sameAs.length) org.sameAs = sameAs;
  return org;
}

function website() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID(),
    url: chrome.base() + "/",
    name: site.name,
    description: site.description,
    inLanguage: "id-ID",
    publisher: { "@id": ORG_ID() },
  };
}

function course(program, path) {
  const c = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.h1 || program.title,
    description: program.metaDescription,
    url: chrome.absoluteUrl(path),
    inLanguage: "id-ID",
    provider: { "@id": ORG_ID() },
    teaches: program.teaches || [],
    educationalLevel: program.level || "Pemula",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      courseWorkload: program.workload || "P2M",
      location: {
        "@type": "Place",
        name: site.name,
        address: postalAddress(),
      },
    },
  };
  if (programPrice(program.slug).length) {
    c.offers = {
      "@type": "Offer",
      priceCurrency: "IDR",
      price: priceMin(program.slug),
      availability: "https://schema.org/InStock",
      url: chrome.absoluteUrl(path),
    };
  }
  return c;
}

function article(post, path, image) {
  const published = post.date || post.published_at || "";
  const modified = post.updated || post.updated_at || published;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || post.metaDescription || "",
    image: [chrome.absoluteUrl(image || "/assets/og.png")],
    datePublished: published,
    dateModified: modified,
    inLanguage: "id-ID",
    articleSection: post.category || "Artikel",
    author: { "@type": "Organization", name: "Tim " + site.name, url: chrome.base() + "/tentang/" },
    publisher: { "@id": ORG_ID() },
    mainEntityOfPage: { "@type": "WebPage", "@id": chrome.absoluteUrl(path) },
  };
}

function breadcrumb(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: chrome.absoluteUrl(it.href || it.path || "/"),
    })),
  };
}

function faqPage(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

module.exports = { organization, website, course, article, breadcrumb, faqPage, ORG_ID, SITE_ID };
