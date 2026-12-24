import { json, error, csvCell } from "../../_lib/http.js";

const STATUSES = ["baru", "dihubungi", "selesai"];

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const status = url.searchParams.get("status") || "all";
  const q = (url.searchParams.get("q") || "").trim();
  const format = url.searchParams.get("format") || "json";

  const where = [];
  const binds = [];
  if (STATUSES.includes(status)) {
    where.push("status = ?");
    binds.push(status);
  }
  if (q) {
    const like = "%" + q.replace(/[%_]/g, "") + "%";
    where.push("(name LIKE ? OR whatsapp LIKE ? OR email LIKE ? OR program LIKE ? OR utm_campaign LIKE ?)");
    binds.push(like, like, like, like, like);
  }
  const whereSql = where.length ? "WHERE " + where.join(" AND ") : "";

  if (format === "csv") {
    const stmt = env.DB.prepare(`SELECT * FROM registrations ${whereSql} ORDER BY created_at DESC`);
    const r = binds.length ? await stmt.bind(...binds).all() : await stmt.all();
    const rows = r.results || [];
    const cols = [
      "id", "created_at", "name", "whatsapp", "email", "program", "message", "status",
      "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
      "gclid", "fbclid", "ttclid", "referrer", "landing_page",
    ];
    const lines = [cols.join(",")];
    for (const row of rows) lines.push(cols.map((c) => csvCell(row[c])).join(","));
    const csv = "\uFEFF" + lines.join("\r\n");
    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="pendaftar-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  const listStmt = env.DB.prepare(`SELECT * FROM registrations ${whereSql} ORDER BY created_at DESC LIMIT 500`);
  const listRes = binds.length ? await listStmt.bind(...binds).all() : await listStmt.all();
  const countsRes = await env.DB.prepare("SELECT status, COUNT(*) AS total FROM registrations GROUP BY status").all();
  const counts = { baru: 0, dihubungi: 0, selesai: 0, total: 0 };
  for (const row of countsRes.results || []) {
    counts[row.status] = row.total;
    counts.total += row.total;
  }
  return json({ items: listRes.results || [], counts });
}
