/* Admin panel — SAIL Academy Pare (vanilla JS SPA, hash routing) */
(function () {
  "use strict";

  var PROGRAMS = {
    "kapal-pesiar": "Kru Kapal Pesiar 12 Minggu (3 tahap kelas)",
    "bahasa-inggris-kapal-pesiar": "Tahap 1 — Bahasa Inggris",
    "housekeeping": "Housekeeping & Cabin Service",
    "food-beverage": "Food & Beverage Service",
    "bahasa-inggris-hospitality": "Marlins & Interview Sprint",
    konsultasi: "Konsultasi dulu",
  };
  var CATEGORIES = ["Karier Kapal Pesiar", "Karier Perhotelan", "Info Kampung Inggris", "Info Kursus", "Artikel"];
  var STATUS_LABEL = { baru: "Baru", dihubungi: "Dihubungi", selesai: "Selesai" };

  var state = {
    user: false,
    route: { name: "dashboard" },
    regs: { items: [], counts: { baru: 0, dihubungi: 0, selesai: 0, total: 0 }, loaded: false },
    posts: { items: [], loaded: false },
    settings: null,
    docs: { index: null, items: {} },
    filter: { status: "all", q: "" },
    modal: null,
    editing: null,
    busy: false,
  };

  var app = document.getElementById("app");

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    try {
      return d.toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return d.toISOString().slice(0, 16).replace("T", " ");
    }
  }
  // Artikel terjadwal = sudah "published" tapi tanggal terbitnya di masa depan.
  // Gerbang tanggalnya ada di functions/_lib/schedule.js (D1) dan build.js (statis).
  function isScheduled(p) {
    if (!p || p.status !== "published" || !p.published_at) return false;
    var d = new Date(p.published_at);
    return !isNaN(d.getTime()) && d.getTime() > Date.now();
  }

  function toLocalInput(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  function fmtDateShort(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    try {
      return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) {
      return String(iso).slice(0, 10);
    }
  }
  function slugify(s) {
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
  function programLabel(slug) {
    return PROGRAMS[slug] || slug || "—";
  }
  function sourceLabel(r) {
    if (r.utm_source) return r.utm_source + (r.utm_medium ? " / " + r.utm_medium : "");
    if (r.referrer) {
      try {
        return new URL(r.referrer).hostname.replace(/^www\./, "");
      } catch (e) {
        return "Referral";
      }
    }
    return "Langsung";
  }
  function waLink(r) {
    var text = "Halo " + r.name + ", terima kasih sudah mendaftar di SAIL Academy Pare. Saya admin yang akan membantu info jadwal dan biaya.";
    return "https://wa.me/" + String(r.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
  }
  function icon(name) {
    var p = {
      grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
      inbox: '<path d="M4 5h16v14H4z"/><path d="M4 13h5l1.5 2.5h3L15 13h5"/>',
      file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
      out: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
      logout: '<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 8l4 4-4 4"/><path d="M19 12H9"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
      download: '<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
      trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>',
      upload: '<path d="M12 16V5"/><path d="m7 10 5-5 5 5"/><path d="M4 19h16"/>',
      image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5L5 20"/>',
      book: '<path d="M4 5a2 2 0 0 1 2-2h11v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 0 2 2h11"/><path d="M8 7h6M8 11h6"/>',
      docs: '<rect x="8" y="3" width="12" height="15" rx="2"/><path d="M16 21H6a2 2 0 0 1-2-2V8"/><path d="M11 8h6M11 12h6"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    };
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (p[name] || "") + "</svg>";
  }

  function toast(msg, type) {
    var wrap = document.querySelector(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    var el = document.createElement("div");
    el.className = "toast " + (type || "");
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3200);
  }

  /* ---------------- API ---------------- */
  function api(path, opts) {
    opts = opts || {};
    var init = { method: opts.method || "GET", credentials: "same-origin", headers: {} };
    if (opts.body) {
      init.headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(opts.body);
    }
    return fetch(path, init).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (res.status === 401 && path !== "/api/login" && path !== "/api/me") {
          state.user = false;
          state.editing = null;
          render();
          throw new Error("Sesi berakhir. Silakan masuk kembali.");
        }
        if (!res.ok) throw new Error((data && data.error) || "Terjadi kesalahan (" + res.status + ").");
        return data;
      });
    });
  }

  function loadRegs() {
    var qs = "status=" + encodeURIComponent(state.filter.status) + "&q=" + encodeURIComponent(state.filter.q);
    return api("/api/admin/registrations?" + qs).then(function (data) {
      state.regs = { items: data.items || [], counts: data.counts || state.regs.counts, loaded: true };
    });
  }
  function loadPosts() {
    return api("/api/admin/posts").then(function (data) {
      state.posts = { items: data.items || [], loaded: true };
    });
  }
  function loadSettings() {
    return api("/api/admin/settings").then(function (data) {
      state.settings = data.settings || {};
    });
  }
  function loadAll() {
    return Promise.all([loadRegs(), loadPosts()]);
  }

  /* ---------------- routing ---------------- */
  function parseHash() {
    var h = (location.hash || "#/").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if (parts[0] === "pendaftaran") return { name: "pendaftaran" };
    if (parts[0] === "pengaturan") return { name: "pengaturan" };
    if (parts[0] === "catatan") return { name: "catatan" };
    if (parts[0] === "dokumen") return parts[1] ? { name: "dokumen-view", id: decodeURIComponent(parts[1]) } : { name: "dokumen" };
    if (parts[0] === "blog") {
      if (parts[1] === "baru") return { name: "post-new" };
      if (parts[1] === "edit" && parts[2]) return { name: "post-edit", id: parts[2] };
      return { name: "blog" };
    }
    return { name: "dashboard" };
  }

  function onRoute() {
    var r = parseHash();
    state.route = r;
    state.modal = null;
    if (r.name === "post-edit") {
      state.editing = null;
      render();
      api("/api/admin/posts/" + r.id)
        .then(function (data) { state.editing = data.item; render(); })
        .catch(function (e) { toast(e.message, "err"); location.hash = "#/blog"; });
      return;
    }
    if (r.name === "dokumen" || r.name === "dokumen-view") {
      state.editing = null;
      loadDocs(r.name === "dokumen-view" ? r.id : null)
        .then(function () { render(); })
        .catch(function (e) { toast(e.message, "err"); render(); });
      return;
    }
    if (r.name === "pengaturan") {
      state.editing = null;
      state.settings = null;
      render();
      loadSettings()
        .then(render)
        .catch(function (e) { toast(e.message, "err"); });
      return;
    }
    state.editing = null;
    render();
  }

  /* ---------------- login ---------------- */
  function loginView() {
    return '<div class="login-wrap"><div class="login-card">' +
      '<div class="login-brand"><img src="/assets/sail-logo.png" width="40" height="40" alt="Logo SAIL Academy Pare"><div><strong>SAIL Academy Pare</strong><span>Panel Admin</span></div></div>' +
      '<h1>Masuk ke panel admin</h1>' +
      '<p class="sub">Kelola pendaftar dan artikel blog.</p>' +
      '<div class="login-err" id="login-err"></div>' +
      '<form data-action="login-form">' +
      '<div class="field"><label for="pw">Password admin</label><input class="input" id="pw" name="password" type="password" autocomplete="current-password" required autofocus></div>' +
      '<button class="btn btn-primary" type="submit" style="width:100%;padding:11px">Masuk</button>' +
      "</form>" +
      '<p class="login-foot">Halaman ini tidak diindeks mesin pencari. Lupa password? Hapus key <code>admin_password_hash</code> di tabel <code>settings</code> D1, lalu masuk memakai secret <code>ADMIN_PASSWORD</code>.</p>' +
      "</div></div>";
  }

  /* ---------------- shell ---------------- */
  function navItem(hash, label, ico, active, badge, badgeZero) {
    return '<a href="' + hash + '" class="' + (active ? "active" : "") + '">' + icon(ico) + "<span>" + label + "</span>" +
      (badge != null ? '<span class="badge' + (badgeZero ? " zero" : "") + '">' + badge + "</span>" : "") + "</a>";
  }

  function shell(title, content) {
    var r = state.route.name;
    var newCount = state.regs.counts.baru || 0;
    var postCount = state.posts.items.length;
    return '<div class="shell">' +
      '<aside class="sidebar">' +
      '<a class="side-brand" href="#/dashboard"><img src="/assets/sail-logo-white.png" width="34" height="34" alt="Logo SAIL Academy Pare"><div><strong>SAIL Academy</strong><span>Admin Panel</span></div></a>' +
      '<nav class="side-nav" aria-label="Navigasi admin">' +
      navItem("#/dashboard", "Dashboard", "grid", r === "dashboard", null) +
      navItem("#/pendaftaran", "Pendaftaran", "inbox", r === "pendaftaran", newCount, newCount === 0) +
      navItem("#/blog", "Artikel", "file", r === "blog" || r === "post-new" || r === "post-edit", postCount, postCount === 0) +
      navItem("#/catatan", "Catatan", "book", r === "catatan", null) +
      navItem("#/dokumen", "Dokumen", "docs", r === "dokumen" || r === "dokumen-view", null) +
      navItem("#/pengaturan", "Pengaturan", "settings", r === "pengaturan", null) +
      "</nav>" +
      '<div class="side-bottom">' +
      '<a href="/" target="_blank" rel="noopener">' + icon("out") + "<span>Lihat situs</span></a>" +
      '<button type="button" data-action="logout">' + icon("logout") + "<span>Keluar</span></button>" +
      "</div>" +
      "</aside>" +
      '<div class="main">' +
      '<div class="topbar"><h1>' + esc(title) + '</h1><div class="spacer"></div><span class="who">Admin · SAIL Academy Pare</span></div>' +
      '<div class="content">' + content + "</div>" +
      "</div></div>";
  }

  /* ---------------- dashboard ---------------- */
  function dashboardView() {
    var c = state.regs.counts;
    var published = state.posts.items.filter(function (p) { return p.status === "published"; }).length;
    var drafts = state.posts.items.length - published;
    var recentRegs = state.regs.items.slice(0, 5);
    var recentPosts = state.posts.items.slice(0, 5);

    var regRows = recentRegs.length
      ? recentRegs.map(function (x) {
          return "<tr>" +
            '<td><div class="name">' + esc(x.name) + '</div><div class="sub">' + esc(x.whatsapp) + "</div></td>" +
            '<td><span class="prog-pill">' + esc(programLabel(x.program)) + "</span></td>" +
            '<td><div class="sub">' + esc(sourceLabel(x)) + "</div></td>" +
            '<td><span class="badge-status st-' + esc(x.status) + '">' + esc(STATUS_LABEL[x.status] || x.status) + "</span></td>" +
            '<td class="sub">' + esc(fmtDateShort(x.created_at)) + "</td>" +
            "</tr>";
        }).join("")
      : '<tr><td colspan="5"><div class="empty"><strong>Belum ada pendaftar</strong>Pendaftaran dari formulir akan muncul di sini.</div></td></tr>';

    var postRows = recentPosts.length
      ? recentPosts.map(function (p) {
          return "<tr>" +
            '<td><div class="name">' + esc(p.title) + '</div><div class="sub">' + esc(p.category || "Artikel") + "</div></td>" +
            '<td><span class="badge-status st-' + esc(p.status) + '">' + (p.status === "published" ? (isScheduled(p) ? "Terjadwal" : "Terbit") : "Draft") + "</span></td>" +
            '<td class="sub">' + esc(fmtDateShort(p.updated_at || p.created_at)) + "</td>" +
            "</tr>";
        }).join("")
      : '<tr><td colspan="3"><div class="empty"><strong>Belum ada artikel</strong>Klik "Tulis Artikel" untuk membuat artikel pertama.</div></td></tr>';

    return shell("Dashboard",
      '<div class="stats">' +
      '<div class="stat accent"><div class="label">Pendaftar baru</div><div class="num">' + (c.baru || 0) + '</div><div class="hint">Belum dihubungi</div></div>' +
      '<div class="stat"><div class="label">Total pendaftar</div><div class="num">' + (c.total || 0) + '</div><div class="hint">' + (c.dihubungi || 0) + " dihubungi · " + (c.selesai || 0) + " selesai</div></div>" +
      '<div class="stat"><div class="label">Artikel terbit</div><div class="num">' + published + '</div><div class="hint">Tampil di /blog/</div></div>' +
      '<div class="stat"><div class="label">Draft</div><div class="num">' + drafts + '</div><div class="hint">Belum dipublikasikan</div></div>' +
      "</div>" +
      '<div class="dash-grid mt-16">' +
      '<div class="card"><div class="card-head"><h2>Pendaftar terbaru</h2><a class="small" href="#/pendaftaran">Lihat semua →</a></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Nama</th><th>Program</th><th>Sumber</th><th>Status</th><th>Tanggal</th></tr></thead><tbody>' + regRows + "</tbody></table></div></div>" +
      '<div class="card"><div class="card-head"><h2>Artikel terbaru</h2><a class="small" href="#/blog">Kelola →</a></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Judul</th><th>Status</th><th>Diubah</th></tr></thead><tbody>' + postRows + "</tbody></table></div></div>" +
      "</div>" +
      '<div class="card card-pad mt-16 row between">' +
      '<div><strong>Butuh bantuan?</strong> <span class="muted small">Panduan lengkap deploy, D1, dan iklan ada di file README.md dan ADS-SETUP.md.</span></div>' +
      '<div class="row"><a class="btn btn-outline btn-sm" href="#/pendaftaran">Lihat pendaftar</a><a class="btn btn-navy btn-sm" href="#/blog/baru">' + icon("plus") + " Tulis Artikel</a></div>" +
      "</div>"
    );
  }

  /* ---------------- registrations ---------------- */
  function regsView() {
    var c = state.regs.counts;
    var tabs = [
      { key: "all", label: "Semua", n: c.total || 0 },
      { key: "baru", label: "Baru", n: c.baru || 0 },
      { key: "dihubungi", label: "Dihubungi", n: c.dihubungi || 0 },
      { key: "selesai", label: "Selesai", n: c.selesai || 0 },
    ].map(function (t) {
      return '<button type="button" class="tab' + (state.filter.status === t.key ? " active" : "") + '" data-action="filter-status" data-status="' + t.key + '">' + t.label + '<span class="n">' + t.n + "</span></button>";
    }).join("");

    var rows = state.regs.items.length
      ? state.regs.items.map(function (x) {
          return "<tr>" +
            '<td><div class="name">' + esc(x.name) + '</div><div class="sub">' + esc(x.email || "—") + "</div></td>" +
            '<td><a href="' + esc(waLink(x)) + '" target="_blank" rel="noopener">' + esc(x.whatsapp) + "</a></td>" +
            '<td><span class="prog-pill">' + esc(programLabel(x.program)) + "</span></td>" +
            '<td><div class="sub">' + esc(sourceLabel(x)) + (x.utm_campaign ? "<br>" + esc(x.utm_campaign) : "") + "</div></td>" +
            '<td class="sub">' + esc(fmtDate(x.created_at)) + "</td>" +
            '<td><select class="select" style="padding:5px 8px;font-size:12px;min-width:118px" data-action="reg-status" data-id="' + x.id + '" aria-label="Ubah status">' +
            ["baru", "dihubungi", "selesai"].map(function (s) { return '<option value="' + s + '"' + (x.status === s ? " selected" : "") + ">" + STATUS_LABEL[s] + "</option>"; }).join("") +
            "</select></td>" +
            '<td class="actions"><button class="btn btn-outline btn-sm" type="button" data-action="reg-detail" data-id="' + x.id + '">Detail</button></td>' +
            "</tr>";
        }).join("")
      : '<tr><td colspan="6"><div class="empty"><strong>Tidak ada data</strong>' + (state.filter.q ? "Tidak ditemukan pendaftar dengan kata kunci tersebut." : "Belum ada pendaftar yang masuk.") + "</div></td></tr>";

    return shell("Pendaftaran",
      '<div class="card">' +
      '<div class="card-head">' +
      '<div class="tabs">' + tabs + "</div>" +
      '<div class="row">' +
      '<div style="position:relative"><input class="input" style="min-width:220px;padding-left:34px" type="search" placeholder="Cari nama, nomor, program…" value="' + esc(state.filter.q) + '" data-action="reg-search" aria-label="Cari pendaftar"><span style="position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--muted);display:flex">' + icon("search") + "</span></div>" +
      '<a class="btn btn-outline" href="/api/admin/registrations?format=csv&status=' + encodeURIComponent(state.filter.status) + "&q=" + encodeURIComponent(state.filter.q) + '" download>' + icon("download") + " Export CSV</a>" +
      "</div>" +
      "</div>" +
      '<div class="table-wrap"><table class="tbl"><thead><tr><th>Nama</th><th>WhatsApp</th><th>Program</th><th>Sumber</th><th>Masuk</th><th>Status</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      "</div>" +
      '<p class="small muted mt-16">Total ' + state.regs.items.length + " data ditampilkan (maks. 500 terbaru). Export CSV berisi seluruh data sesuai filter aktif.</p>"
    );
  }

  function regModal() {
    var x = state.regs.items.filter(function (i) { return String(i.id) === String(state.modal); })[0];
    if (!x) return "";
    var utm = [
      ["utm_source", x.utm_source], ["utm_medium", x.utm_medium], ["utm_campaign", x.utm_campaign],
      ["utm_content", x.utm_content], ["utm_term", x.utm_term], ["gclid", x.gclid], ["fbclid", x.fbclid], ["ttclid", x.ttclid],
    ].filter(function (p) { return p[1]; });

    return '<div class="modal-backdrop" data-action="modal-backdrop">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="Detail pendaftar">' +
      '<div class="modal-head"><h2>' + esc(x.name) + '</h2><button type="button" class="icon-btn" data-action="modal-close" aria-label="Tutup">×</button></div>' +
      '<div class="modal-body">' +
      '<dl class="detail-grid">' +
      "<dt>WhatsApp</dt><dd><a href=\"" + esc(waLink(x)) + '" target="_blank" rel="noopener">' + esc(x.whatsapp) + "</a></dd>" +
      "<dt>Email</dt><dd>" + esc(x.email || "—") + "</dd>" +
      "<dt>Program</dt><dd>" + esc(programLabel(x.program)) + "</dd>" +
      "<dt>Masuk</dt><dd>" + esc(fmtDate(x.created_at)) + "</dd>" +
      "<dt>Status</dt><dd><select class=\"select\" style=\"max-width:200px;padding:6px 10px\" data-action=\"reg-status\" data-id=\"" + x.id + '">' +
      ["baru", "dihubungi", "selesai"].map(function (s) { return '<option value="' + s + '"' + (x.status === s ? " selected" : "") + ">" + STATUS_LABEL[s] + "</option>"; }).join("") +
      "</select></dd>" +
      (x.message ? '<dt>Pesan</dt><dd><div class="msg-box">' + esc(x.message) + "</div></dd>" : "") +
      (utm.length ? "<dt>Sumber iklan</dt><dd>" + utm.map(function (p) { return "<div><strong>" + esc(p[0]) + ":</strong> " + esc(p[1]) + "</div>"; }).join("") + "</dd>" : "") +
      (x.referrer ? "<dt>Referrer</dt><dd>" + esc(x.referrer) + "</dd>" : "") +
      (x.landing_page ? "<dt>Halaman masuk</dt><dd>" + esc(x.landing_page) + "</dd>" : "") +
      "</dl>" +
      "</div>" +
      '<div class="modal-foot">' +
      '<button type="button" class="btn btn-danger" data-action="reg-delete" data-id="' + x.id + '">' + icon("trash") + " Hapus</button>" +
      '<div class="spacer" style="flex:1"></div>' +
      '<button type="button" class="btn btn-outline" data-action="modal-close">Tutup</button>' +
      '<a class="btn btn-wa" href="' + esc(waLink(x)) + '" target="_blank" rel="noopener">Chat WhatsApp</a>' +
      "</div></div></div>";
  }

  /* ---------------- blog list ---------------- */
  function blogView() {
    var rows = state.posts.items.length
      ? state.posts.items.map(function (p) {
          var live = p.status === "published" && !isScheduled(p);
          return "<tr>" +
            '<td><div class="name">' + esc(p.title) + '</div><div class="sub">/blog/' + esc(p.slug) + "/</div></td>" +
            '<td><span class="badge-status st-' + esc(p.status) + '">' + (p.status === "published" ? (isScheduled(p) ? "Terjadwal" : "Terbit") : "Draft") + "</span></td>" +
            "<td>" + esc(p.category || "Artikel") + "</td>" +
            '<td class="sub">' + esc(fmtDateShort(p.published_at || p.created_at)) + "</td>" +
            '<td class="actions">' +
            (live ? '<a class="btn btn-outline btn-sm" href="/blog/' + esc(p.slug) + '/" target="_blank" rel="noopener">Lihat</a>' : "") +
            '<a class="btn btn-navy btn-sm" href="#/blog/edit/' + p.id + '">Edit</a>' +
            '<button type="button" class="btn btn-danger btn-sm" data-action="post-delete" data-id="' + p.id + '" data-title="' + esc(p.title) + '">Hapus</button>' +
            "</td></tr>";
        }).join("")
      : '<tr><td colspan="5"><div class="empty"><strong>Belum ada artikel di database</strong>Artikel bawaan (8 panduan) ada di file statis. Jalankan <code>seed.sql</code> ke D1 agar bisa diedit di sini, atau tulis artikel baru.</div></td></tr>';

    return shell("Artikel",
      '<div class="card">' +
      '<div class="card-head"><h2>Daftar Artikel</h2><a class="btn btn-navy" href="#/blog/baru">' + icon("plus") + " Tulis Artikel</a></div>" +
      '<div class="table-wrap"><table class="tbl"><thead><tr><th>Judul</th><th>Status</th><th>Kategori</th><th>Tanggal</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      "</div>" +
      '<p class="small muted mt-16">Artikel berstatus <strong>Terbit</strong> langsung tampil di /blog/, masuk sitemap.xml, dan bisa diakses di /blog/&lt;slug&gt;/. Kalau <strong>Tanggal terbit</strong> diisi tanggal mendatang, artikel berstatus <strong>Terjadwal</strong> dan baru muncul saat tanggalnya tiba.</p>'
    );
  }

  /* ---------------- blog editor ---------------- */
  function editorView(isNew) {
    var p = isNew ? { title: "", slug: "", category: "Karier Kapal Pesiar", excerpt: "", content: "", status: "draft", meta_title: "", meta_description: "", icon: "", image: "" } : state.editing;
    if (!p) {
      return shell("Memuat artikel…", '<div class="card card-pad"><div class="empty">Memuat data artikel…</div></div>');
    }
    var catOpts = CATEGORIES.indexOf(p.category) === -1 && p.category ? CATEGORIES.concat([p.category]) : CATEGORIES;
    return shell(isNew ? "Tulis Artikel Baru" : "Edit Artikel",
      '<form class="card card-pad" data-action="post-form" data-id="' + (isNew ? "" : p.id) + '">' +
      '<div class="field"><label for="f-title">Judul artikel *</label><input class="input" id="f-title" name="title" value="' + esc(p.title) + '" maxlength="160" required placeholder="Contoh: Panduan Lengkap Menjadi Waiter di Kapal Pesiar"><span class="help">Judul utama (H1). Buat spesifik dan mengandung kata kunci utama.</span></div>' +
      '<div class="grid-2">' +
      '<div class="field"><label for="f-slug">Slug URL</label><input class="input" id="f-slug" name="slug" value="' + esc(p.slug) + '" maxlength="90" placeholder="otomatis-dari-judul" data-slug-input><span class="help">Alamat artikel: /blog/<strong data-slug-preview>' + esc(p.slug || "…") + '</strong>/</span></div>' +
      '<div class="field"><label for="f-category">Kategori</label><select class="select" id="f-category" name="category">' + catOpts.map(function (c) { return '<option value="' + esc(c) + '"' + (c === p.category ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("") + "</select></div>" +
      "</div>" +
      '<div class="field"><label for="f-image">Gambar sampul (cover)</label>' +
      '<div class="cover-box">' +
      '<div class="cover-preview' + (p.image ? " has-image" : "") + '" data-cover-preview>' + (p.image ? '<img src="' + esc(p.image) + '" alt="">' : "<span>Belum ada gambar</span>") + "</div>" +
      '<div class="cover-actions">' +
      '<input type="file" id="f-image-file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" data-action="cover-file" hidden>' +
      '<button type="button" class="btn btn-outline btn-sm" data-action="cover-pick">' + icon("upload") + " Unggah ke ImageKit</button>" +
      '<button type="button" class="btn btn-danger btn-sm" data-action="cover-remove"' + (p.image ? "" : ' style="display:none"') + ">Hapus gambar</button>" +
      '<span class="help" data-cover-status>JPG, PNG, WebP, AVIF, atau GIF. Maks. 5 MB.</span>' +
      "</div>" +
      '<input class="input" id="f-image" name="image" value="' + esc(p.image || "") + '" maxlength="600" placeholder="https://ik.imagekit.io/... (terisi otomatis setelah upload)" data-cover-url>' +
      "</div>" +
      '<span class="help">Tampil di kartu artikel /blog/, header halaman artikel, dan preview saat dibagikan ke media sosial. Bisa juga tempel URL gambar langsung.</span></div>' +
      '<div class="field"><label for="f-excerpt">Ringkasan (excerpt)</label><textarea class="textarea" id="f-excerpt" name="excerpt" maxlength="300" style="min-height:74px" placeholder="Ringkasan 1–2 kalimat yang tampil di kartu artikel dan meta description bila meta description kosong." data-count="300">' + esc(p.excerpt) + '</textarea><div class="counter" data-counter-for="f-excerpt">' + String(p.excerpt || "").length + "/300</div></div>" +
      '<div class="field"><label for="f-content">Konten artikel (Markdown) *</label><textarea class="textarea code" id="f-content" name="content" required data-count="60000">' + esc(p.content) + '</textarea><div class="row between"><span class="help">Mendukung Markdown. Lihat panduan di bawah.</span><span class="counter" data-counter-for="f-content">' + String(p.content || "").length + " karakter</span></div></div>" +
      '<div class="md-help"><strong>Panduan Markdown singkat</strong><ul>' +
      '<li><code>## Subjudul</code> untuk heading bagian (otomatis masuk daftar isi)</li>' +
      '<li><code>**teks tebal**</code>, <code>[teks](https://contoh.com)</code> untuk tautan, <code>[teks](/program/kapal-pesiar/)</code> untuk tautan internal</li>' +
      '<li><code>- poin</code> untuk daftar, <code>1. poin</code> untuk daftar bernomor</li>' +
      '<li><code>| Kolom | Kolom |</code> lalu baris <code>| --- | --- |</code> untuk tabel</li>' +
      '<li><code>&gt; catatan</code> untuk kotak highlight, <code>{{cta}}</code> untuk menyisipkan tombol konsultasi WhatsApp</li>' +
      "</ul></div>" +
      '<div class="grid-2 mt-16">' +
      '<div class="field"><label for="f-mt">Meta title (SEO)</label><input class="input" id="f-mt" name="meta_title" value="' + esc(p.meta_title || "") + '" maxlength="70" placeholder="Kosongkan = judul + | SAIL Academy Pare" data-count="70"><div class="counter" data-counter-for="f-mt">' + String(p.meta_title || "").length + "/70</div><span class=\"help\">Idealnya 50–60 karakter.</span></div>" +
      '<div class="field"><label for="f-status">Status</label><select class="select" id="f-status" name="status"><option value="draft"' + (p.status !== "published" ? " selected" : "") + '>Draft (belum tampil)</option><option value="published"' + (p.status === "published" ? " selected" : "") + '>Terbit (tampil di blog)</option></select><span class="help">Kalau tanggal terbit dibiarkan kosong, tanggal publish diisi otomatis saat pertama kali diterbitkan.</span></div>' +
      "</div>" +
      '<div class="field" style="margin-top:16px"><label for="f-pub">Tanggal terbit</label><input class="input" type="datetime-local" id="f-pub" name="published_at" value="' + esc(toLocalInput(p.published_at)) + '"><span class="help">Isi tanggal di masa depan untuk menjadwalkan artikel. Artikel berstatus Terbit dengan tanggal mendatang tampil sebagai <strong>Terjadwal</strong> dan baru muncul di /blog/, sitemap, dan RSS saat tanggal itu tiba.</span></div>' +
      '<div class="field"><label for="f-md">Meta description (SEO)</label><textarea class="textarea" id="f-md" name="meta_description" maxlength="180" style="min-height:70px" placeholder="Kosongkan = memakai ringkasan. Idealnya 140–155 karakter." data-count="180">' + esc(p.meta_description || "") + '</textarea><div class="counter" data-counter-for="f-md">' + String(p.meta_description || "").length + "/180</div></div>" +
      '<div class="row between mt-16">' +
      '<div class="row">' +
      '<button class="btn btn-primary" type="submit"' + (state.busy ? " disabled" : "") + ">" + (state.busy ? "Menyimpan…" : "Simpan Artikel") + "</button>" +
      '<a class="btn btn-outline" href="#/blog">Batal</a>' +
      "</div>" +
      (isNew ? "" : '<button type="button" class="btn btn-danger" data-action="post-delete" data-id="' + p.id + '" data-title="' + esc(p.title) + '">' + icon("trash") + " Hapus Artikel</button>") +
      "</div>" +
      "</form>"
    );
  }

  /* ---------------- settings ---------------- */
  /* ---------------- catatan internal ---------------- */
  function notesView() {
    var n = window.SAIL_NOTES || { updated: "", intro: "", sections: [] };
    var html = '<div class="card"><div class="card-pad"><p class="muted small">Diperbarui ' + esc(n.updated) + "</p><p>" + esc(n.intro) + "</p></div></div>";
    n.sections.forEach(function (s) {
      var body = "";
      if (s.type === "table") {
        body = '<div class="table-wrap"><table class="tbl"><thead><tr>' +
          s.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") +
          "</tr></thead><tbody>" +
          s.rows.map(function (r) {
            return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
          }).join("") +
          "</tbody></table></div>";
      } else {
        body = '<ul class="note-list">' + s.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
      }
      html += '<div class="card"><div class="card-head"><h2>' + esc(s.title) + "</h2>" +
        (s.note ? '<span class="muted small">' + esc(s.note) + "</span>" : "") +
        '</div><div class="card-pad">' + body + "</div></div>";
    });
    return shell("Catatan internal", html);
  }

  /* ---------------- dokumen ---------------- */
  function fetchJson(url) {
    return fetch(url, { headers: { Accept: "application/json" } }).then(function (res) {
      if (!res.ok) throw new Error("Dokumen tidak bisa dimuat (" + res.status + ").");
      return res.json();
    });
  }

  function loadDocs(id) {
    var jobs = [];
    if (!state.docs.index) {
      jobs.push(fetchJson("/admin/docs/index.json").then(function (d) { state.docs.index = d; }));
    }
    if (id && !state.docs.items[id]) {
      jobs.push(
        fetchJson("/admin/docs/" + encodeURIComponent(id) + ".json").then(function (d) { state.docs.items[id] = d; })
      );
    }
    return jobs.length ? Promise.all(jobs) : Promise.resolve();
  }

  function docsIndexView() {
    var idx = state.docs.index;
    if (!idx) return shell("Dokumen", '<div class="card card-pad"><div class="empty">Memuat dokumen…</div></div>');
    var docs = idx.docs || [];
    var cats = [];
    docs.forEach(function (d) { if (cats.indexOf(d.category) < 0) cats.push(d.category); });
    var html = '<p class="muted small" style="margin-bottom:16px">Dokumen internal: kurikulum, panduan penjualan, SOP, dan bahan pendampingan peserta. Tidak tampil di situs publik. Diperbarui ' + esc(idx.updated || "") + ".</p>";
    cats.forEach(function (c) {
      var items = docs.filter(function (d) { return d.category === c; });
      html +=
        '<div class="card" style="margin-bottom:16px">' +
        '<div class="card-head"><h2>' + esc(c) + '</h2><span class="muted small">' + items.length + " dokumen</span></div>" +
        '<div class="card-pad"><div class="doc-grid">' +
        items
          .map(function (d) {
            return (
              '<a class="doc-card" href="#/dokumen/' + esc(d.id) + '">' +
              '<span class="doc-card-cat">' + esc(d.category) + "</span>" +
              "<strong>" + esc(d.title) + "</strong>" +
              '<span class="doc-card-meta">' + esc(d.meta || "") + "</span>" +
              (d.status === "draf" ? '<span class="doc-badge">draf</span>' : "") +
              "</a>"
            );
          })
          .join("") +
        "</div></div></div>";
    });
    return shell("Dokumen", html);
  }

  function docSection(s) {
    var body = "";
    if (s.type === "table") {
      body =
        '<div class="table-wrap"><table class="tbl"><thead><tr>' +
        (s.head || []).map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") +
        "</tr></thead><tbody>" +
        (s.rows || [])
          .map(function (r) {
            return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
          })
          .join("") +
        "</tbody></table></div>";
    } else if (s.type === "list") {
      body = '<ul class="note-list">' + (s.items || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
    } else if (s.type === "steps") {
      body =
        '<ol class="doc-steps">' +
        (s.items || [])
          .map(function (i) { return "<li><strong>" + esc(i.title) + "</strong><p>" + esc(i.text) + "</p></li>"; })
          .join("") +
        "</ol>";
    } else if (s.type === "callout") {
      return '<div class="doc-callout"><strong>' + esc(s.title || "Catatan") + "</strong><p>" + esc(s.text || "") + "</p></div>";
    } else {
      body = (s.body || []).map(function (p) { return '<p class="doc-para">' + esc(p) + "</p>"; }).join("");
    }
    return (
      '<div class="card" style="margin-bottom:16px">' +
      (s.title
        ? '<div class="card-head"><h3>' + esc(s.title) + "</h3>" + (s.note ? '<span class="muted small">' + esc(s.note) + "</span>" : "") + "</div>"
        : "") +
      '<div class="card-pad">' + body + "</div></div>"
    );
  }

  function docView(id) {
    var d = state.docs.items[id];
    if (!d) {
      return shell(
        "Dokumen",
        '<div class="card card-pad"><div class="empty"><strong>Dokumen tidak ditemukan</strong>Mungkin tautannya salah atau dokumen sudah diganti nama.</div>' +
          '<div class="row" style="justify-content:center"><a class="btn btn-outline" href="#/dokumen">Kembali ke daftar dokumen</a></div></div>'
      );
    }
    var html =
      '<p style="margin-bottom:14px"><a class="btn btn-outline btn-sm" href="#/dokumen">← Semua dokumen</a></p>' +
      '<div class="card" style="margin-bottom:16px"><div class="card-pad">' +
      '<p class="doc-card-cat">' + esc(d.category) + (d.status === "draf" ? " · draf" : "") + "</p>" +
      '<h2 style="margin:4px 0 6px;font-size:22px">' + esc(d.title) + "</h2>" +
      '<p class="muted small">' + esc(d.meta || "") + " · diperbarui " + esc(d.updated || "") + "</p>" +
      (d.summary ? '<p class="doc-para" style="margin-top:12px">' + esc(d.summary) + "</p>" : "") +
      "</div></div>" +
      (d.sections || []).map(docSection).join("");
    return shell(d.title, html);
  }

  function settingsView() {
    var s = state.settings;
    if (!s) {
      return shell("Pengaturan", '<div class="card card-pad"><div class="empty">Memuat pengaturan…</div></div>');
    }
    var social = s.social || {};
    var fields = [
      ["instagram", "Instagram", "https://instagram.com/username"],
      ["tiktok", "TikTok", "https://www.tiktok.com/@username"],
      ["facebook", "Facebook", "https://www.facebook.com/nama-halaman"],
      ["youtube", "YouTube", "https://www.youtube.com/@channel"],
      ["threads", "Threads", "https://www.threads.com/@username"],
      ["pinterest", "Pinterest", "https://id.pinterest.com/username/"],
    ];
    var keyPlaceholder = s.imagekit_private_key_set
      ? esc(s.imagekit_private_key_masked) + " (tersimpan" + (s.imagekit_private_key_source === "env" ? " di secret" : "") + ")"
      : "private_xxxxxxxxxxxxxxxx";

    return shell("Pengaturan",
      '<form class="card card-pad" data-action="settings-imagekit">' +
      '<h2 style="margin-bottom:4px">ImageKit (gambar artikel)</h2>' +
      '<p class="small muted" style="margin-bottom:14px">Dipakai untuk upload gambar sampul artikel dari editor. Private key disimpan di database server dan tidak pernah dikirim ke browser.</p>' +
      '<div class="grid-2">' +
      '<div class="field"><label for="s-ik-key">Private key ImageKit</label><input class="input" id="s-ik-key" name="imagekit_private_key" type="password" autocomplete="new-password" placeholder="' + keyPlaceholder + '"><span class="help">' + (s.imagekit_private_key_set ? "Kosongkan jika tidak ingin mengganti. " : "") + 'Ambil di ImageKit Dashboard → Developer Options → API Keys.</span></div>' +
      '<div class="field"><label for="s-ik-folder">Folder upload</label><input class="input" id="s-ik-folder" name="imagekit_folder" value="' + esc(s.imagekit_folder || "/blog") + '" maxlength="80" placeholder="/blog"><span class="help">Folder di Media Library ImageKit. Default <code>/blog</code>.</span></div>' +
      "</div>" +
      (s.imagekit_private_key_set ? '<label class="check-line"><input type="checkbox" name="imagekit_clear" value="1"> Hapus private key yang tersimpan</label>' : "") +
      '<div class="row" style="margin-top:14px"><button class="btn btn-primary" type="submit">Simpan ImageKit</button></div>' +
      "</form>" +
      '<form class="card card-pad mt-16" data-action="settings-social">' +
      '<h2 style="margin-bottom:4px">Media sosial</h2>' +
      '<p class="small muted" style="margin-bottom:14px">URL akun yang diisi tampil sebagai ikon di footer kolom Kontak, serta masuk ke structured data <code>sameAs</code>. Kosongkan yang belum ada.</p>' +
      '<div class="grid-2">' +
      fields.map(function (f) {
        return '<div class="field"><label for="s-soc-' + f[0] + '">' + f[1] + '</label><input class="input" id="s-soc-' + f[0] + '" name="' + f[0] + '" type="url" value="' + esc(social[f[0]] || "") + '" maxlength="300" placeholder="' + f[2] + '"></div>';
      }).join("") +
      "</div>" +
      '<div class="row" style="margin-top:6px"><button class="btn btn-primary" type="submit">Simpan Media Sosial</button></div>' +
      "</form>" +
      '<form class="card card-pad mt-16" data-action="settings-password">' +
      '<h2 style="margin-bottom:4px">Password admin</h2>' +
      '<p class="small muted" style="margin-bottom:14px">Password untuk masuk ke panel admin. Saat ini memakai ' +
      (s.admin_password_source === "panel" ? "password yang disimpan di panel" : "secret <code>ADMIN_PASSWORD</code> di Cloudflare") +
      ". Setelah disimpan di sini, password panel menggantikan secret tersebut. Semua sesi login lain otomatis keluar.</p>" +
      '<div class="grid-2">' +
      '<div class="field"><label for="s-pw-cur">Password saat ini</label><input class="input" id="s-pw-cur" name="current" type="password" autocomplete="current-password" required></div>' +
      '<div class="field"><label for="s-pw-new">Password baru</label><input class="input" id="s-pw-new" name="next" type="password" autocomplete="new-password" minlength="8" required><span class="help">Minimal 8 karakter. Kombinasikan huruf, angka, dan simbol.</span></div>' +
      '<div class="field"><label for="s-pw-confirm">Ulangi password baru</label><input class="input" id="s-pw-confirm" name="confirm" type="password" autocomplete="new-password" minlength="8" required></div>' +
      "</div>" +
      '<div class="row" style="margin-top:6px"><button class="btn btn-primary" type="submit">Simpan Password</button></div>' +
      "</form>" +
      '<div class="card card-pad mt-16">' +
      '<h2 style="margin-bottom:4px">Notifikasi email pendaftar</h2>' +
      '<p class="small muted" style="margin-bottom:14px">Setiap pendaftar baru dari situs dikirim ke email admin lewat Resend. Pengirim <code>' + esc(s.notify_from || "notif@englishbooster.id") + '</code>, penerima <code>' + esc(s.notify_to || "-") + "</code>.</p>" +
      (s.resend_key_set
        ? '<p class="small" style="margin-bottom:12px"><strong>Status:</strong> aktif. Klik untuk memastikan email benar-benar masuk.</p>' +
          '<div class="row"><button class="btn btn-outline" type="button" data-action="notify-test">Kirim email uji</button></div>'
        : '<p class="small" style="margin-bottom:12px"><strong>Status:</strong> belum aktif. Secret <code>RESEND_API_KEY</code> belum diatur di Cloudflare Pages → Settings → Variables and Secrets, lalu deploy ulang.</p>') +
      "</div>"
    );
  }

  function handleSettingsForm(form) {
    var action = form.getAttribute("data-action");
    if (action === "settings-password") {
      var cur = form.elements["current"].value;
      var nxt = form.elements["next"].value;
      var conf = form.elements["confirm"].value;
      if (!cur) { toast("Password saat ini wajib diisi.", "err"); return; }
      if (nxt.length < 8) { toast("Password baru minimal 8 karakter.", "err"); return; }
      if (nxt !== conf) { toast("Ulangi password baru tidak sama.", "err"); return; }
      var pbtn = form.querySelector('button[type="submit"]');
      if (pbtn) pbtn.disabled = true;
      api("/api/admin/password", { method: "PUT", body: { current: cur, next: nxt } })
        .then(function () {
          toast("Password admin berhasil diubah. Sesi login lain otomatis keluar.", "ok");
          return loadSettings();
        })
        .then(function () { render(); })
        .catch(function (e) {
          toast(e.message, "err");
          if (pbtn) pbtn.disabled = false;
        });
      return;
    }
    var body;
    if (action === "settings-imagekit") {
      body = {
        imagekit_folder: form.elements["imagekit_folder"].value.trim(),
        imagekit_clear: !!(form.elements["imagekit_clear"] && form.elements["imagekit_clear"].checked),
      };
      var key = form.elements["imagekit_private_key"].value.trim();
      if (key) body.imagekit_private_key = key;
    } else {
      body = { social: {} };
      ["instagram", "tiktok", "facebook", "youtube", "threads", "pinterest"].forEach(function (k) {
        body.social[k] = form.elements[k].value.trim();
      });
    }
    var btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    api("/api/admin/settings", { method: "PUT", body: body })
      .then(function () {
        toast("Pengaturan disimpan.", "ok");
        return loadSettings();
      })
      .then(function () { render(); })
      .catch(function (e) {
        toast(e.message, "err");
        if (btn) btn.disabled = false;
      });
  }

  /* ---------------- render ---------------- */
  function render() {
    if (!state.user) {
      app.innerHTML = loginView();
      return;
    }
    var html = "";
    var r = state.route.name;
    if (r === "pendaftaran") html = regsView();
    else if (r === "blog") html = blogView();
    else if (r === "post-new") html = editorView(true);
    else if (r === "post-edit") html = editorView(false);
    else if (r === "catatan") html = notesView();
    else if (r === "dokumen") html = docsIndexView();
    else if (r === "dokumen-view") html = docView(state.route.id);
    else if (r === "pengaturan") html = settingsView();
    else html = dashboardView();

    if (state.modal && r === "pendaftaran") html += regModal();
    app.innerHTML = html;
  }

  /* ---------------- actions ---------------- */
  function setBusy(b) {
    state.busy = b;
    var btn = document.querySelector('[data-action="post-form"] button[type="submit"]');
    if (btn) {
      btn.disabled = b;
      btn.textContent = b ? "Menyimpan…" : "Simpan Artikel";
    }
  }

  function handleLogin(form) {
    var pw = form.elements["password"].value;
    var err = document.getElementById("login-err");
    err.classList.remove("show");
    api("/api/login", { method: "POST", body: { password: pw } })
      .then(function () {
        state.user = true;
        return loadAll();
      })
      .then(function () {
        if (!location.hash || location.hash === "#/") location.hash = "#/dashboard";
        onRoute();
      })
      .catch(function (e) {
        err.textContent = e.message;
        err.classList.add("show");
      });
  }

  function handlePostForm(form) {
    var isNew = !form.getAttribute("data-id");
    var payload = {
      title: form.elements["title"].value.trim(),
      slug: form.elements["slug"].value.trim(),
      category: form.elements["category"].value,
      excerpt: form.elements["excerpt"].value.trim(),
      content: form.elements["content"].value,
      image: form.elements["image"] ? form.elements["image"].value.trim() : "",
      status: form.elements["status"].value,
      meta_title: form.elements["meta_title"].value.trim(),
      meta_description: form.elements["meta_description"].value.trim(),
      published_at: form.elements["published_at"] && form.elements["published_at"].value
        ? new Date(form.elements["published_at"].value).toISOString()
        : "",
    };
    if (!payload.title || !payload.content) {
      toast("Judul dan konten wajib diisi.", "err");
      return;
    }
    setBusy(true);
    var req = isNew
      ? api("/api/admin/posts", { method: "POST", body: payload })
      : api("/api/admin/posts/" + form.getAttribute("data-id"), { method: "PUT", body: payload });
    req
      .then(function (res) {
        toast(isNew ? "Artikel berhasil dibuat." : "Artikel berhasil diperbarui.", "ok");
        state.editing = null;
        return loadPosts().then(function () {
          if (location.hash === "#/blog") onRoute();
          else location.hash = "#/blog";
          if (res && res.slug && payload.status === "published" && isNew) {
            // keep user on list; link is available in the table
          }
        });
      })
      .catch(function (e) {
        toast(e.message, "err");
        setBusy(false);
      });
  }

  function setCoverStatus(msg, type) {
    var el = document.querySelector("[data-cover-status]");
    if (!el) return;
    el.textContent = msg;
    el.className = "help" + (type ? " " + type : "");
  }

  function setCover(url, statusText) {
    var input = document.getElementById("f-image");
    if (input) input.value = url || "";
    var preview = document.querySelector("[data-cover-preview]");
    if (preview) {
      preview.classList.toggle("has-image", !!url);
      preview.innerHTML = url ? '<img src="' + esc(url) + '" alt="">' : "<span>Belum ada gambar</span>";
    }
    var rm = document.querySelector('[data-action="cover-remove"]');
    if (rm) rm.style.display = url ? "" : "none";
    if (statusText) setCoverStatus(statusText, "");
  }

  function handleCoverFile(input) {
    var file = input.files && input.files[0];
    if (!file) return;
    if (!/^image\/(jpeg|png|webp|avif|gif)$/.test(file.type)) {
      toast("Format gambar harus JPG, PNG, WebP, AVIF, atau GIF.", "err");
      input.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast("Ukuran gambar maksimal 5 MB.", "err");
      input.value = "";
      return;
    }
    var btn = document.querySelector('[data-action="cover-pick"]');
    if (btn) btn.disabled = true;
    setCoverStatus("Mengunggah ke ImageKit…", "");
    var fd = new FormData();
    fd.append("file", file, file.name);
    fetch("/api/admin/upload", { method: "POST", credentials: "same-origin", body: fd })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (res.status === 401) {
            state.user = false;
            state.editing = null;
            render();
            throw new Error("Sesi berakhir. Silakan masuk kembali.");
          }
          if (!res.ok) throw new Error((data && data.error) || "Upload gagal (" + res.status + ").");
          return data;
        });
      })
      .then(function (data) {
        setCover(data.url, "Terunggah. Klik Simpan Artikel untuk menyimpan perubahan.");
        toast("Gambar berhasil diunggah.", "ok");
      })
      .catch(function (err) {
        setCoverStatus(err.message, "err");
        toast(err.message, "err");
      })
      .then(function () {
        if (btn) btn.disabled = false;
        input.value = "";
      });
  }

  document.addEventListener("submit", function (e) {
    var form = e.target.closest ? e.target.closest("form[data-action]") : null;
    if (!form) return;
    e.preventDefault();
    var action = form.getAttribute("data-action");
    if (action === "login-form") handleLogin(form);
    else if (action === "post-form") handlePostForm(form);
    else if (action === "settings-imagekit" || action === "settings-social" || action === "settings-password") handleSettingsForm(form);
  });

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-action]") : null;
    if (!el) return;
    var action = el.getAttribute("data-action");

    if (action === "logout") {
      api("/api/logout", { method: "POST" }).catch(function () {}).then(function () {
        state.user = false;
        state.regs.loaded = false;
        state.posts.loaded = false;
        render();
      });
    } else if (action === "filter-status") {
      state.filter.status = el.getAttribute("data-status");
      loadRegs().then(render).catch(function (err) { toast(err.message, "err"); });
    } else if (action === "reg-detail") {
      state.modal = el.getAttribute("data-id");
      render();
    } else if (action === "modal-close") {
      state.modal = null;
      render();
    } else if (action === "modal-backdrop") {
      if (e.target === el) {
        state.modal = null;
        render();
      }
    } else if (action === "reg-delete") {
      var id = el.getAttribute("data-id");
      if (!window.confirm("Hapus data pendaftar ini? Tindakan tidak dapat dibatalkan.")) return;
      api("/api/admin/registrations/" + id, { method: "DELETE" })
        .then(function () {
          state.modal = null;
          toast("Data pendaftar dihapus.", "ok");
          return loadRegs();
        })
        .then(render)
        .catch(function (err) { toast(err.message, "err"); });
    } else if (action === "notify-test") {
      var nbtn = el;
      nbtn.disabled = true;
      nbtn.textContent = "Mengirim…";
      api("/api/admin/notify-test", { method: "POST" })
        .then(function (r) {
          toast("Email uji terkirim ke " + (r && r.to ? r.to.join(", ") : "email admin") + ". Cek kotak masuk atau folder spam.", "ok");
        })
        .catch(function (err) { toast(err.message, "err"); })
        .then(function () {
          nbtn.disabled = false;
          nbtn.textContent = "Kirim email uji";
        });
    } else if (action === "cover-pick") {
      var picker = document.getElementById("f-image-file");
      if (picker) picker.click();
    } else if (action === "cover-remove") {
      setCover("", "Gambar dihapus. Klik Simpan Artikel untuk menyimpan perubahan.");
    } else if (action === "post-delete") {
      var pid = el.getAttribute("data-id");
      var title = el.getAttribute("data-title") || "artikel ini";
      if (!window.confirm('Hapus artikel "' + title + '"? Tindakan tidak dapat dibatalkan.')) return;
      api("/api/admin/posts/" + pid, { method: "DELETE" })
        .then(function () {
          toast("Artikel dihapus.", "ok");
          state.editing = null;
          return loadPosts();
        })
        .then(function () {
          if (location.hash === "#/blog") onRoute();
          else location.hash = "#/blog";
        })
        .catch(function (err) { toast(err.message, "err"); });
    }
  });

  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t && t.getAttribute && t.getAttribute("data-action") === "cover-file") {
      handleCoverFile(t);
      return;
    }
    var el = e.target.closest ? e.target.closest('[data-action="reg-status"]') : null;
    if (!el) return;
    var id = el.getAttribute("data-id");
    var status = el.value;
    api("/api/admin/registrations/" + id, { method: "PATCH", body: { status: status } })
      .then(function () {
        toast("Status diperbarui: " + (STATUS_LABEL[status] || status), "ok");
        return loadRegs();
      })
      .then(function () {
        if (state.modal) render();
        else render();
      })
      .catch(function (err) {
        toast(err.message, "err");
        loadRegs().then(render);
      });
  });

  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;

    // search box (debounced)
    if (t.getAttribute("data-action") === "reg-search") {
      state.filter.q = t.value;
      clearTimeout(state._searchTimer);
      state._searchTimer = setTimeout(function () {
        loadRegs().then(function () {
          // preserve focus & caret
          var cur = document.querySelector('[data-action="reg-search"]');
          var pos = cur ? cur.selectionStart : null;
          render();
          var next = document.querySelector('[data-action="reg-search"]');
          if (next) {
            next.focus();
            if (pos != null) try { next.setSelectionRange(pos, pos); } catch (err) {}
          }
        }).catch(function (err) { toast(err.message, "err"); });
      }, 350);
      return;
    }

    // counters
    if (t.getAttribute("data-count")) {
      var max = Number(t.getAttribute("data-count"));
      var c = document.querySelector('[data-counter-for="' + t.id + '"]');
      if (c) {
        if (t.id === "f-content") c.textContent = t.value.length + " karakter";
        else {
          c.textContent = t.value.length + "/" + max;
          c.classList.toggle("over", t.value.length > max);
        }
      }
    }

    // auto slug for new posts
    if (t.id === "f-title" && !state.route.id && state.route.name === "post-new") {
      var slugInput = document.getElementById("f-slug");
      if (slugInput && slugInput.getAttribute("data-touched") !== "1") {
        slugInput.value = slugify(t.value);
        var prev = document.querySelector("[data-slug-preview]");
        if (prev) prev.textContent = slugInput.value || "…";
      }
    }
    if (t.id === "f-slug") {
      t.setAttribute("data-touched", t.value.trim() ? "1" : "");
      var prev2 = document.querySelector("[data-slug-preview]");
      if (prev2) prev2.textContent = slugify(t.value) || "…";
    }
    if (t.id === "f-image") {
      var imgUrl = t.value.trim();
      var imgOk = /^(https?:\/\/|\/)/.test(imgUrl);
      var coverPrev = document.querySelector("[data-cover-preview]");
      if (coverPrev) {
        coverPrev.classList.toggle("has-image", imgOk);
        coverPrev.innerHTML = imgOk ? '<img src="' + esc(imgUrl) + '" alt="">' : "<span>Belum ada gambar</span>";
      }
      var coverRm = document.querySelector('[data-action="cover-remove"]');
      if (coverRm) coverRm.style.display = imgUrl ? "" : "none";
    }
  });

  /* ---------------- boot ---------------- */
  function boot() {
    state.route = parseHash();
    api("/api/me")
      .then(function () {
        state.user = true;
        return loadAll();
      })
      .then(function () {
        onRoute();
      })
      .catch(function () {
        state.user = false;
        render();
      });
    window.addEventListener("hashchange", onRoute);
  }

  boot();
})();
