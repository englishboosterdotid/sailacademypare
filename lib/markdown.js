// Minimal Markdown -> HTML renderer tailored for this site's article format.
// Supports: h2/h3, paragraphs, ul/ol, tables, blockquotes (callout), inline bold, links, code, {{cta}}.

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugify(s) {
  return String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function inline(text) {
  let s = escapeHtml(text);
  // inline code
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  // links
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => {
    const external = /^https?:\/\//.test(href);
    const attrs = external ? ' target="_blank" rel="noopener"' : "";
    return `<a href="${href}"${attrs}>${label}</a>`;
  });
  // bold
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return s;
}

function renderMarkdown(md, opts = {}) {
  const lines = String(md).replace(/\r\n/g, "\n").split("\n");
  const html = [];
  const toc = [];
  let i = 0;

  const isBlockStart = (line) =>
    /^##\s+/.test(line) ||
    /^###\s+/.test(line) ||
    /^>\s?/.test(line) ||
    /^[-*]\s+/.test(line) ||
    /^\d+\.\s+/.test(line) ||
    /^\|/.test(line) ||
    /^\{\{cta\}\}$/.test(line.trim()) ||
    /^---+$/.test(line.trim());

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    // CTA placeholder
    if (/^\{\{cta\}\}$/.test(line.trim())) {
      html.push("<!--INLINE_CTA-->");
      i++;
      continue;
    }

    // headings
    if (/^##\s+/.test(line)) {
      const text = line.replace(/^##\s+/, "").trim();
      const id = slugify(text);
      toc.push({ id, text, level: 2 });
      html.push(`<h2 id="${id}">${inline(text)}</h2>`);
      i++;
      continue;
    }
    if (/^###\s+/.test(line)) {
      const text = line.replace(/^###\s+/, "").trim();
      const id = slugify(text);
      html.push(`<h3 id="${id}">${inline(text)}</h3>`);
      i++;
      continue;
    }

    // blockquote / callout
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      html.push(`<blockquote class="callout"><p>${inline(buf.join(" "))}</p></blockquote>`);
      continue;
    }

    // table
    if (/^\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) {
        rows.push(lines[i].trim());
        i++;
      }
      const cells = (r) =>
        r
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
      const header = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      let t = '<div class="table-wrap"><table><thead><tr>';
      header.forEach((h) => (t += `<th scope="col">${inline(h)}</th>`));
      t += "</tr></thead><tbody>";
      body.forEach((r) => {
        t += "<tr>";
        r.forEach((c, idx) => {
          t += idx === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`;
        });
        t += "</tr>";
      });
      t += "</tbody></table></div>";
      html.push(t);
      continue;
    }

    // unordered list
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ""));
        i++;
      }
      html.push(`<ul>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`);
      continue;
    }

    // ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ""));
        i++;
      }
      html.push(`<ol>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`);
      continue;
    }

    // hr
    if (/^---+$/.test(line.trim())) {
      i++;
      continue;
    }

    // paragraph
    const buf = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
      buf.push(lines[i].trim());
      i++;
    }
    html.push(`<p>${inline(buf.join(" "))}</p>`);
  }

  return { html: html.join("\n"), toc };
}

function stripTags(html) {
  return String(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function readingTime(md) {
  const words = stripTags(md).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

module.exports = { renderMarkdown, stripTags, readingTime, slugify, escapeHtml };
