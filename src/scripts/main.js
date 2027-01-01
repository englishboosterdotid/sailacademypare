/* SAIL Academy Pare — main interactions (no dependencies) */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Header shadow on scroll ---------- */
  var header = $("#site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = $(".nav-toggle");
  var nav = $("#primary-nav");
  if (toggle && nav) {
    /* Panel fixed: tempelkan tepat di bawah header yang sedang terlihat,
       berapa pun posisi scroll saat hamburger diklik. */
    var syncNavTop = function () {
      if (window.innerWidth <= 1240 && header) {
        nav.style.top = Math.max(0, Math.round(header.getBoundingClientRect().bottom)) + "px";
      } else {
        nav.style.top = "";
      }
    };
    var setNav = function (open) {
      if (open) syncNavTop();
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    };
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1240) setNav(false);
      else if (nav.classList.contains("is-open")) syncNavTop();
    });
  }

  /* ---------- Dropdown navigation ---------- */
  var navItems = $$(".nav-item");
  function closeDropdowns(except) {
    navItems.forEach(function (item) {
      if (item === except) return;
      item.classList.remove("is-open");
      var btn = $(".nav-subtoggle", item);
      if (btn) {
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Buka submenu " + ($("a", item) ? $("a", item).textContent.trim() : ""));
      }
    });
  }
  navItems.forEach(function (item) {
    var btn = $(".nav-subtoggle", item);
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !item.classList.contains("is-open");
      closeDropdowns(item);
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", (open ? "Tutup submenu " : "Buka submenu ") + ($("a", item) ? $("a", item).textContent.trim() : ""));
    });
    item.addEventListener("mouseenter", function () { if (window.innerWidth > 1240) { closeDropdowns(item); item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); } });
    item.addEventListener("mouseleave", function () { if (window.innerWidth > 1240 && !item.contains(document.activeElement)) { item.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } });
    item.addEventListener("focusout", function () { setTimeout(function () { if (!item.contains(document.activeElement)) { item.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } }, 0); });
  });
  document.addEventListener("click", function (e) { if (!e.target.closest || !e.target.closest(".nav-item")) closeDropdowns(null); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openItem = $(".nav-item.is-open");
    if (openItem) { closeDropdowns(null); var b = $(".nav-subtoggle", openItem); if (b) b.focus(); }
  });

  /* ---------- Back to top ---------- */
  var backTop = $(".back-to-top");
  if (backTop) {
    var toggleBackTop = function () { backTop.hidden = window.scrollY < 600; };
    toggleBackTop();
    window.addEventListener("scroll", toggleBackTop, { passive: true });
    backTop.addEventListener("click", function () {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Attribution (UTM / click ids) stored for the session ---------- */
  var ATTR_KEY = "sail_attr";
  var TRACK_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid", "ttclid"];
  function readAttr() {
    try {
      var raw = localStorage.getItem(ATTR_KEY) || sessionStorage.getItem(ATTR_KEY);
      var attr = JSON.parse(raw || "null") || {};
      if (attr._ts && Date.now() - attr._ts > 30 * 864e5) {
        try { localStorage.removeItem(ATTR_KEY); } catch (e) {}
        return {};
      }
      return attr;
    } catch (e) {
      return {};
    }
  }
  function saveAttr(attr) {
    attr._ts = Date.now();
    try { localStorage.setItem(ATTR_KEY, JSON.stringify(attr)); } catch (e) {}
    try { sessionStorage.setItem(ATTR_KEY, JSON.stringify(attr)); } catch (e) {}
  }
  function captureAttribution() {
    var params = new URLSearchParams(window.location.search);
    var attr = {};
    var has = false;
    TRACK_KEYS.forEach(function (k) {
      var v = params.get(k);
      if (v) {
        attr[k] = String(v).slice(0, 180);
        has = true;
      }
    });
    var stored = readAttr();
    if (has) {
      attr.referrer = document.referrer || stored.referrer || "";
      attr.landing_page = window.location.pathname + window.location.search;
      saveAttr(attr);
      return attr;
    }
    if (stored && Object.keys(stored).length) return stored;
    attr.referrer = document.referrer || "";
    attr.landing_page = window.location.pathname + window.location.search;
    saveAttr(attr);
    return attr;
  }
  var attribution = captureAttribution();
  function attrSourceLine() {
    var parts = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
      .filter(function (k) { return attribution[k]; })
      .map(function (k) { return k + "=" + attribution[k]; });
    return parts.length ? "Sumber: " + parts.join(" ") : "";
  }
  // Tempel asal kampanye ke semua tombol WhatsApp supaya admin tahu sumber lead WA.
  (function decorateWa() {
    var line = attrSourceLine();
    if (!line) return;
    $$('a[href*="wa.me/"]').forEach(function (link) {
      try {
        var url = new URL(link.href);
        var text = url.searchParams.get("text") || "";
        if (text.indexOf("Sumber: utm_") === -1) {
          url.searchParams.set("text", text + (text ? "\n" : "") + line);
          link.href = url.toString();
        }
      } catch (e) {}
    });
  })();

  /* ---------- Track WhatsApp clicks (pixels only fire if loaded) ---------- */
  document.addEventListener("click", function (e) {
    var link = e.target.closest ? e.target.closest('[data-track="whatsapp"]') : null;
    if (!link) return;
    if (typeof window.sailTrack === "function") {
      window.sailTrack("whatsapp_click", { location: link.getAttribute("data-track-location") || "unknown" });
    }
  });

  /* ---------- WhatsApp form helpers ---------- */
  function waBase() {
    var wa = $(".wa-float");
    return wa ? wa.getAttribute("href").split("?")[0] : "https://wa.me/6282231050400";
  }
  function waMessage(text) {
    return waBase() + "?text=" + encodeURIComponent(text);
  }
  function markField(input, msg) {
    if (!input) return false;
    var field = input.closest(".field");
    if (field) {
      field.classList.toggle("has-error", Boolean(msg));
      var err = field.querySelector(".error-msg");
      if (err) err.textContent = msg || "";
    }
    if (msg) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
    return !msg;
  }

  /* ---------- Cek Kelayakan 1 Menit ---------- */
  var eligibilityForm = $("#eligibility-form");
  if (eligibilityForm) {
    var presetTrack = new URLSearchParams(window.location.search).get("program");
    var trackSelect = eligibilityForm.elements["track"];
    var TRACK_BY_SLUG = {
      "bahasa-inggris-kapal-pesiar": "Tahap 1 — Bahasa Inggris (4 minggu)",
      "bahasa-inggris-hospitality": "Marlins & Interview Sprint (2–4 minggu)",
      "kapal-pesiar": "Program 12 minggu (3 tahap kelas)",
      "food-beverage": "Program 12 minggu (3 tahap kelas)",
      "housekeeping": "Program 12 minggu (3 tahap kelas)"
    };
    if (presetTrack && TRACK_BY_SLUG[presetTrack]) trackSelect.value = TRACK_BY_SLUG[presetTrack];
    eligibilityForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var fields = ["name", "age", "education", "domicile", "track", "experience", "readiness", "start"];
      var values = {};
      var valid = true;
      fields.forEach(function (name) {
        var input = eligibilityForm.elements[name];
        values[name] = input.value.trim();
        if (!markField(input, values[name] ? "" : "Bagian ini perlu diisi.")) valid = false;
      });
      var age = Number(values.age);
      if (values.age && (!Number.isFinite(age) || age < 15 || age > 60)) {
        markField(eligibilityForm.elements["age"], "Periksa lagi usia yang kamu isi.");
        valid = false;
      }
      if (!valid) {
        var first = eligibilityForm.querySelector(".has-error input, .has-error select");
        if (first) first.focus();
        return;
      }
      var text = [
        "Halo SAIL Academy Pare, saya ingin Cek Kelayakan 1 Menit.",
        "Nama: " + values.name,
        "Usia: " + values.age,
        "Pendidikan terakhir: " + values.education,
        "Domisili: " + values.domicile,
        "Program yang diminati: " + values.track,
        "Pengalaman hotel/restoran: " + values.experience,
        "Kesiapan mengikuti kelas 4 minggu di Pare: " + values.readiness,
        "Rencana mulai: " + values.start
      ].concat(attrSourceLine() ? [attrSourceLine()] : []).join("\n");
      var waInput = eligibilityForm.elements["whatsapp"];
      var consentInput = eligibilityForm.elements["consent"];
      var waNumber = waInput ? waInput.value.trim() : "";
      if (waNumber && consentInput && !consentInput.checked) {
        markField(consentInput, "Centang persetujuan dulu, atau kosongkan nomor WhatsApp.");
        consentInput.focus();
        return;
      }
      if (waNumber && consentInput && consentInput.checked) {
        var slugByTrack = {
          "Tahap 1 — Bahasa Inggris (4 minggu)": "bahasa-inggris-kapal-pesiar",
          "Marlins & Interview Sprint (2–4 minggu)": "bahasa-inggris-hospitality",
          "Program 12 minggu (3 tahap kelas)": "kapal-pesiar"
        };
        var params = new URLSearchParams(window.location.search);
        var attrVal = function (k) { return params.get(k) || attribution[k] || ""; };
        // Simpan lead ke admin (D1 + notifikasi email) tanpa menahan WhatsApp.
        fetch("/api/registrations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            name: values.name,
            whatsapp: waNumber,
            program: slugByTrack[values.track] || "konsultasi",
            message: text,
            consent: true,
            attribution: {
              utm_source: attrVal("utm_source"),
              utm_medium: attrVal("utm_medium"),
              utm_campaign: attrVal("utm_campaign"),
              utm_content: attrVal("utm_content"),
              utm_term: attrVal("utm_term"),
              gclid: attrVal("gclid"),
              fbclid: attrVal("fbclid"),
              ttclid: attrVal("ttclid"),
              referrer: attribution.referrer || document.referrer || "",
              landing_page: attribution.landing_page || window.location.pathname
            }
          })
        }).catch(function () {});
      }
      if (typeof window.sailTrack === "function") window.sailTrack("eligibility_whatsapp", { track: values.track });
      window.open(waMessage(text), "_blank", "noopener");
    });
  }

  /* ---------- School calculator + proposal ---------- */
  var calc = $("#school-calculator");
  if (calc) {
    var calcPackage = calc.elements["package"];
    var calcStudents = calc.elements["students"];
    var calcTotal = $("#calc-total");
    var calcDetail = $("#calc-detail");
    var calcNote = $("#calc-note");
    var calcWa = $("#calc-wa");
    var rupiah = function (n) { return "Rp" + Math.round(n).toLocaleString("id-ID"); };
    var updateCalc = function () {
      var opt = calcPackage.options[calcPackage.selectedIndex];
      var min = Number(opt.getAttribute("data-min"));
      var price = Number(opt.getAttribute("data-price"));
      var unit = opt.getAttribute("data-unit");
      var students = Math.max(0, Number(calcStudents.value) || 0);
      var billable = unit === "rombongan" ? 1 : Math.max(students, min);
      var total = price * billable;
      calcTotal.textContent = rupiah(total);
      calcNote.textContent = unit === "rombongan" ? "Harga per rombongan, minimal " + min + " siswa." : "Minimal " + min + " siswa. Estimasi memakai " + billable + " siswa.";
      calcDetail.textContent = opt.getAttribute("data-name") + " untuk " + (students || min) + " siswa. Ini estimasi awal; rincian akhir ada di proposal.";
      calcWa.href = waMessage("Halo SAIL Academy Pare, kami ingin meminta proposal " + opt.getAttribute("data-name") + " untuk " + (students || min) + " siswa. Estimasi awal di website: " + rupiah(total) + ".");
    };
    calcPackage.addEventListener("change", updateCalc);
    calcStudents.addEventListener("input", updateCalc);
    updateCalc();
  }

  var schoolForm = $("#school-proposal-form");
  if (schoolForm) {
    schoolForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = ["school", "city", "pic", "students"];
      var values = {};
      var valid = true;
      ["school", "city", "pic", "students", "package", "date"].forEach(function (name) {
        values[name] = schoolForm.elements[name].value.trim();
      });
      required.forEach(function (name) {
        if (!markField(schoolForm.elements[name], values[name] ? "" : "Bagian ini perlu diisi.")) valid = false;
      });
      if (!valid) {
        var first = schoolForm.querySelector(".has-error input, .has-error select");
        if (first) first.focus();
        return;
      }
      var text = [
        "Halo SAIL Academy Pare, kami ingin meminta proposal Paket untuk Sekolah.",
        "Nama sekolah: " + values.school,
        "Kota/kabupaten: " + values.city,
        "PIC: " + values.pic,
        "Jumlah siswa: " + values.students,
        "Paket: " + values.package,
        "Rencana tanggal: " + (values.date || "belum ditentukan")
      ].concat(attrSourceLine() ? [attrSourceLine()] : []).join("\n");
      if (typeof window.sailTrack === "function") window.sailTrack("school_proposal_whatsapp", { package: values.package });
      window.open(waMessage(text), "_blank", "noopener");
    });
  }

  /* ---------- Registration form (legacy API, kept intact) ---------- */
  var form = $("#registration-form");
  if (form) {
    var programSelect = form.querySelector('[name="program"]');
    var preset = new URLSearchParams(window.location.search).get("program");
    if (preset && programSelect) {
      var exists = Array.prototype.some.call(programSelect.options, function (o) { return o.value === preset; });
      if (exists) programSelect.value = preset;
    }

    var setError = function (name, msg) {
      var input = form.querySelector('[name="' + name + '"]');
      if (!input) return;
      var field = input.closest(".field");
      if (!field) return;
      field.classList.toggle("has-error", Boolean(msg));
      var err = field.querySelector(".error-msg");
      if (err) err.textContent = msg || "";
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    };

    var normalizePhone = function (raw) {
      var digits = String(raw || "").replace(/[^\d]/g, "");
      if (digits.indexOf("0") === 0) digits = "62" + digits.slice(1);
      else if (digits.indexOf("8") === 0) digits = "62" + digits;
      return digits;
    };

    $$("input, select, textarea", form).forEach(function (el) {
      el.addEventListener("input", function () {
        var field = el.closest(".field");
        if (field && field.classList.contains("has-error")) setError(el.name, "");
      });
    });

    var statusBox = $("#form-status");
    var submitBtn = form.querySelector('[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.innerHTML : "";

    var showStatus = function (type, html) {
      if (!statusBox) return;
      statusBox.className = "form-status is-" + type;
      statusBox.innerHTML = html;
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.elements["name"].value.trim();
      var waRaw = form.elements["whatsapp"].value.trim();
      var wa = normalizePhone(waRaw);
      var email = form.elements["email"].value.trim();
      var program = form.elements["program"].value;
      var message = form.elements["message"].value.trim();
      var consent = form.elements["consent"].checked;
      var honey = form.elements["website"] ? form.elements["website"].value : "";

      var valid = true;
      if (name.length < 2) { setError("name", "Nama minimal 2 karakter."); valid = false; }
      if (wa.length < 10 || wa.length > 15) { setError("whatsapp", "Nomor WhatsApp tidak valid. Contoh: 0812 3456 7890."); valid = false; }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError("email", "Format email belum benar."); valid = false; }
      if (!program) { setError("program", "Pilih program yang diminati."); valid = false; }
      if (message.length > 1000) { setError("message", "Pesan maksimal 1000 karakter."); valid = false; }
      if (!consent) { setError("consent", "Centang persetujuan agar kami bisa menghubungi kamu."); valid = false; }

      if (!valid) {
        var firstErr = form.querySelector(".has-error input, .has-error select, .has-error textarea");
        if (firstErr) firstErr.focus();
        return;
      }

      var payload = {
        name: name,
        whatsapp: wa,
        email: email || "",
        program: program,
        message: message,
        consent: true,
        website: honey,
        attribution: attribution
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Mengirim…";
      }
      if (statusBox) statusBox.className = "form-status";

      fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            return { ok: res.ok, status: res.status, data: data };
          });
        })
        .then(function (r) {
          if (!r.ok) {
            var msg = (r.data && r.data.error) || "Pendaftaran belum bisa diproses. Silakan coba lagi atau hubungi admin via WhatsApp.";
            showStatus("error", escapeText(msg) + ' <a href="' + waFallback() + '" target="_blank" rel="noopener">Chat WhatsApp admin</a>');
            return;
          }
          var safeName = escapeText(name);
          showStatus(
            "success",
            "<strong>Terima kasih, " + safeName + "!</strong> Pendaftaranmu sudah kami terima. Admin akan menghubungi via WhatsApp dalam 1×24 jam kerja. " +
              'Kamu juga bisa langsung <a href="' + waFallback(name) + '" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="form_success">chat admin sekarang</a>.'
          );
          form.reset();
          if (typeof window.sailTrack === "function") {
            window.sailTrack("lead", { program: program });
          }
          if (statusBox && statusBox.scrollIntoView) statusBox.scrollIntoView({ behavior: "smooth", block: "center" });
        })
        .catch(function () {
          showStatus("error", 'Koneksi sedang bermasalah. Silakan coba lagi atau <a href="' + waFallback() + '" target="_blank" rel="noopener">hubungi admin via WhatsApp</a>.');
        })
        .then(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = submitLabel;
          }
        });
    });

    function escapeText(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }
    function waFallback(name) {
      var wa = $(".wa-float");
      var base = wa ? wa.getAttribute("href") : "https://wa.me/";
      if (!name) return base;
      var url = new URL(base);
      url.searchParams.set("text", "Halo SAIL Academy Pare, saya " + name + " sudah mengisi formulir pendaftaran dan ingin konfirmasi.");
      return url.toString();
    }
  }

  /* ---------- Social links from admin settings ---------- */
  var socialSlots = $$("[data-social-links]");
  if (socialSlots.length && window.fetch) {
    fetch("/api/settings", { headers: { Accept: "application/json" } })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data || !data.html) return;
        socialSlots.forEach(function (slot) {
          slot.innerHTML = data.html;
          slot.hidden = false;
          var wrap = slot.closest ? slot.closest("[data-contact-social]") : null;
          if (wrap) wrap.hidden = false;
        });
      })
      .catch(function () {});
  }

  /* ---------- Consent preferences reset ---------- */
  $$("[data-consent-reset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      try { localStorage.removeItem("sail_consent"); } catch (e) {}
      window.location.reload();
    });
  });
})();
