import { json, clearCookie } from "../_lib/http.js";

export async function onRequestPost({ request }) {
  return json({ ok: true }, 200, { "Set-Cookie": clearCookie(request) });
}
