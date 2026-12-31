import { json } from "../_lib.js";

// GET /api/health — proves the Pages Function runs and reports whether
// the D1/R2 bindings are wired, without exposing any private data.
export async function onRequestGet({ env }) {
  let database = "not_bound";
  if (env.DB) {
    try {
      await env.DB.prepare("SELECT 1 AS ok").first();
      database = "ok";
    } catch {
      database = "bound_but_error";
    }
  }
  return json({
    ok: true,
    service: "aero-kova",
    database,
    media_bucket: env.MEDIA ? "bound" : "not_bound",
    stores_url: env.STORES_URL || "https://aero-kova.stores.jp",
    time: new Date().toISOString(),
  });
}
