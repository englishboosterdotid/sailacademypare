// Validation helpers for blog posts (admin API)

export function slugify(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function stripMd(md) {
  return String(md || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const CATEGORIES = ["Karier Kapal Pesiar", "Karier Perhotelan", "Info Kampung Inggris", "Info Kursus", "Artikel"];

export function cleanPost(body, { partial = false } = {}) {
  const errors = [];
  const data = {};
  const has = (k) => Object.prototype.hasOwnProperty.call(body, k);

  if (!partial || has("title")) {
    const title = String(body.title || "").trim();
    if (title.length < 4) errors.push("Judul minimal 4 karakter.");
    if (title.length > 160) errors.push("Judul maksimal 160 karakter.");
    data.title = title;
  }

  if (!partial || has("content")) {
    const content = String(body.content || "").trim();
    if (content.length < 40) errors.push("Konten artikel minimal 40 karakter.");
    if (content.length > 60000) errors.push("Konten artikel maksimal 60.000 karakter.");
    data.content = content;
  }

  if (!partial || has("slug") || has("title")) {
    let slug = String(body.slug || "").trim().toLowerCase();
    if (!slug) slug = slugify(data.title || body.title || "");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      errors.push("Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.");
    } else if (slug.length < 3 || slug.length > 90) {
      errors.push("Slug harus 3–90 karakter.");
    }
    data.slug = slug;
  }

  if (!partial || has("excerpt")) {
    let excerpt = String(body.excerpt || "").trim();
    if (!excerpt && data.content) excerpt = stripMd(data.content).slice(0, 180).trim();
    if (excerpt.length > 300) errors.push("Ringkasan maksimal 300 karakter.");
    data.excerpt = excerpt;
  }

  if (!partial || has("category")) {
    const category = String(body.category || "Artikel").trim();
    data.category = category || "Artikel";
    if (data.category.length > 60) errors.push("Kategori maksimal 60 karakter.");
  }

  if (has("icon")) {
    const icon = String(body.icon || "").trim();
    data.icon = /^[a-zA-Z]+$/.test(icon) ? icon : "";
  }

  if (has("image") || has("cover_image")) {
    const image = String(body.image != null ? body.image : body.cover_image || "").trim();
    if (image) {
      if (image.length > 600) errors.push("URL gambar maksimal 600 karakter.");
      if (!/^(https?:\/\/|\/)[^\s"'<>]+$/i.test(image)) errors.push("URL gambar harus diawali https:// atau /.");
    }
    data.image = image;
  }

  if (!partial || has("status")) {
    const status = String(body.status || "draft");
    if (!["draft", "published"].includes(status)) errors.push("Status harus draft atau published.");
    data.status = status;
  }

  if (!partial || has("meta_title") || has("metaTitle")) {
    const mt = String(body.meta_title != null ? body.meta_title : body.metaTitle || "").trim();
    if (mt.length > 70) errors.push("Meta title maksimal 70 karakter.");
    data.meta_title = mt;
  }

  if (!partial || has("meta_description") || has("metaDescription")) {
    const md = String(body.meta_description != null ? body.meta_description : body.metaDescription || "").trim();
    if (md.length > 180) errors.push("Meta description maksimal 180 karakter.");
    data.meta_description = md;
  }

  if (has("published_at") || has("publishedAt")) {
    const pa = String(body.published_at != null ? body.published_at : body.publishedAt || "").trim();
    if (pa && isNaN(new Date(pa).getTime())) errors.push("Tanggal publish tidak valid.");
    data.published_at = pa ? new Date(pa).toISOString() : null;
  }

  return { errors, data };
}

export { CATEGORIES };
