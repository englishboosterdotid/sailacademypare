import { json, error, readJson, nowIso } from "../../../_lib/http.js";

const STATUSES = ["baru", "dihubungi", "selesai"];

export async function onRequestPatch({ request, env, params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) return error("ID tidak valid.", 400);
  const body = await readJson(request);
  if (!body || !STATUSES.includes(body.status)) return error("Status tidak valid.", 400);
  const res = await env.DB.prepare("UPDATE registrations SET status = ?, updated_at = ? WHERE id = ?")
    .bind(body.status, nowIso(), id)
    .run();
  if (!res.meta || !res.meta.changes) return error("Data tidak ditemukan.", 404);
  return json({ ok: true });
}

export async function onRequestDelete({ env, params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) return error("ID tidak valid.", 400);
  const res = await env.DB.prepare("DELETE FROM registrations WHERE id = ?").bind(id).run();
  if (!res.meta || !res.meta.changes) return error("Data tidak ditemukan.", 404);
  return json({ ok: true });
}
