import { verifyToken, getSecret } from "../../_lib/auth.js";
import { getCookie, json } from "../../_lib/http.js";
import { getSessionVersion } from "../../_lib/admin.js";

// Protects every route under /api/admin/*
export async function onRequest(context) {
  const { request, env, next } = context;
  const token = getCookie(request, "sail_admin");
  const version = await getSessionVersion(env);
  const ok = await verifyToken(token, getSecret(env), version);
  if (!ok) return json({ error: "Sesi tidak valid atau sudah berakhir. Silakan masuk kembali." }, 401);
  return next();
}
