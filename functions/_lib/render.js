// Shared helpers for Pages Functions that render site chrome
import chrome from "../../lib/chrome.js";
import site from "../../site.config.js";
import programsModule from "../../src/content/programs.js";

export function initSite(env, request) {
  let base = "";
  if (env && env.SITE_URL) base = String(env.SITE_URL);
  else {
    try {
      base = new URL(request.url).origin;
    } catch (e) {
      base = site.siteUrl;
    }
  }
  chrome.setBaseUrl(String(base).replace(/\/+$/, ""));
  // Deploy preview: env.SITE_NOINDEX="1" -> halaman yang dirender Function
  // (blog, rss, sitemap) ikut membawa meta robots noindex.
  chrome.setNoindex(Boolean(env && String(env.SITE_NOINDEX || "") === "1"));
  // footer program links need the program list
  site.__programs = programsModule.programs;
  return chrome.base();
}

export function htmlResponse(html, status = 200, cache = "public, max-age=0, must-revalidate") {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": cache,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  });
}
