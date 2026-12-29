// Middleware global. Tujuannya satu: alias *.pages.dev tidak ikut terindeks
// mesin pencari, supaya tidak jadi duplikat dari sail.englishbooster.id.
// Domain utama tetap index,follow seperti biasa (lihat lib/chrome.js).
export async function onRequest(context) {
  const res = await context.next();
  try {
    const host = new URL(context.request.url).hostname;
    if (!host.endsWith(".pages.dev")) return res;
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    return out;
  } catch (e) {
    return res;
  }
}
