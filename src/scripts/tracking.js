/* SAIL Academy Pare — advertising & analytics loader with consent gating.
   Pixels only load for platforms configured in site.config.js (window.SAIL_ADS)
   and only after the visitor accepts the cookie banner. */
(function () {
  "use strict";

  var cfg = window.SAIL_ADS || {};
  var KEY = "sail_consent";
  var loaded = false;
  var auto = cfg.consentRequired === false;

  function getConsent() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setConsent(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  function loadGoogle() {
    var first = cfg.ga4Id || cfg.googleAdsId;
    if (!first) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(first);
    document.head.appendChild(s);
    if (cfg.ga4Id) window.gtag("config", cfg.ga4Id, { anonymize_ip: true });
    if (cfg.googleAdsId) window.gtag("config", cfg.googleAdsId);
  }

  function loadMeta() {
    if (!cfg.metaPixelId || window.fbq) return;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", cfg.metaPixelId);
    window.fbq("track", "PageView");
  }

  function loadTikTok() {
    if (!cfg.tiktokPixelId || (window.ttq && window.ttq.load)) return;
    !(function (w, d, t) {
      w.TiktokAnalyticsObject = t;
      var ttq = (w[t] = w[t] || []);
      ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
      ttq.setAndDefer = function (t, e) {
        t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); };
      };
      for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.instance = function (t) {
        var e = ttq._i[t] || [];
        for (var n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
        return e;
      };
      ttq.load = function (e, n) {
        var r = "https://analytics.tiktok.com/i18n/pixel/events.js";
        ttq._i = ttq._i || {};
        ttq._i[e] = [];
        ttq._i[e]._u = r;
        ttq._t = ttq._t || {};
        ttq._t[e] = +new Date();
        ttq._o = ttq._o || {};
        ttq._o[e] = n || {};
        var o = d.createElement("script");
        o.type = "text/javascript";
        o.async = true;
        o.src = r + "?sdkid=" + e + "&lib=" + t;
        var a = d.getElementsByTagName("script")[0];
        a.parentNode.insertBefore(o, a);
      };
      ttq.load(cfg.tiktokPixelId);
      ttq.page();
    })(window, document, "ttq");
  }

  function loadPinterest() {
    if (!cfg.pinterestTagId || window.pintrk) return;
    !(function (e) {
      if (!window.pintrk) {
        window.pintrk = function () { window.pintrk.queue.push(Array.prototype.slice.call(arguments)); };
        var n = window.pintrk;
        n.queue = [];
        n.version = "3.0";
        var t = document.createElement("script");
        t.async = true;
        t.src = e;
        var r = document.getElementsByTagName("script")[0];
        r.parentNode.insertBefore(t, r);
      }
    })("https://s.pinimg.com/ct/core.js");
    window.pintrk("load", cfg.pinterestTagId);
    window.pintrk("page");
  }

  function loadLinkedIn() {
    if (!cfg.linkedinPartnerId) return;
    window._linkedin_partner_id = cfg.linkedinPartnerId;
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(cfg.linkedinPartnerId);
    var s = document.createElement("script");
    s.type = "text/javascript";
    s.async = true;
    s.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
    var f = document.getElementsByTagName("script")[0];
    f.parentNode.insertBefore(s, f);
  }

  function loadAll() {
    if (loaded) return;
    loaded = true;
    loadGoogle();
    loadMeta();
    loadTikTok();
    loadPinterest();
    loadLinkedIn();
  }

  /* Unified conversion events: "lead" (form submitted) and "whatsapp_click" */
  function track(event, params) {
    params = params || {};
    if (!loaded) return;
    try {
      if (typeof window.gtag === "function") {
        if (event === "lead") {
          window.gtag("event", "generate_lead", { event_category: "registration", event_label: params.program || "" });
          if (cfg.googleAdsId && cfg.googleAdsConversionLabel) {
            window.gtag("event", "conversion", { send_to: cfg.googleAdsId + "/" + cfg.googleAdsConversionLabel });
          }
        } else if (event === "whatsapp_click") {
          window.gtag("event", "whatsapp_click", { event_category: "contact", event_label: params.location || "" });
        }
      }
      if (typeof window.fbq === "function") {
        window.fbq("track", event === "lead" ? "Lead" : "Contact", event === "lead" ? { content_name: params.program || "" } : { content_name: params.location || "" });
      }
      if (window.ttq && typeof window.ttq.track === "function") {
        window.ttq.track(event === "lead" ? "SubmitForm" : "Contact", { content_name: event === "lead" ? params.program || "" : params.location || "" });
      }
      if (typeof window.pintrk === "function" && event === "lead") {
        window.pintrk("track", "lead", { lead_type: params.program || "pendaftaran" });
      }
      if (event === "lead" && cfg.linkedinConversionId && typeof window.lintrk === "function") {
        window.lintrk("track", { conversion_id: cfg.linkedinConversionId });
      }
    } catch (e) {}
  }
  window.sailTrack = track;

  function boot() {
    var banner = document.getElementById("consent-banner");
    var c = getConsent();
    if (auto || c === "granted") {
      loadAll();
      if (banner) banner.hidden = true;
      return;
    }
    if (c === "denied") {
      if (banner) banner.hidden = true;
      return;
    }
    if (banner) {
      banner.hidden = false;
      banner.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest("[data-consent]") : null;
        if (!btn) return;
        var v = btn.getAttribute("data-consent");
        setConsent(v);
        banner.hidden = true;
        if (v === "granted") loadAll();
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
