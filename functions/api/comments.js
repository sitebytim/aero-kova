import {
  json,
  dbUnavailable,
  readJson,
  validSlug,
  cleanText,
  ipHash,
} from "../_lib.js";

// Gallery comments. Reads return approved comments only; writes land as
// 'pending' for desk moderation. Rate limit: max 5 pending comments per
// hashed IP per hour, enforced with one indexed count query. Add a
// Cloudflare WAF rate-limit rule on /api/* if abuse appears.
export async function onRequestGet({ request, env }) {
  const item = new URL(request.url).searchParams.get("item") || "";
  if (!validSlug(item)) return json({ ok: false, error: "invalid_item" }, 400);
  if (!env.DB) return dbUnavailable();

  const { results } = await env.DB.prepare(
    `SELECT id, display_name, body, created_at
     FROM gallery_comments
     WHERE item_slug = ? AND status = 'approved'
     ORDER BY created_at DESC LIMIT 50`,
  )
    .bind(item)
    .all();
  return json({ ok: true, item, comments: results ?? [] });
}

export async function onRequestPost({ request, env }) {
  const body = await readJson(request);
  if (!body || !validSlug(body.item_slug)) {
    return json({ ok: false, error: "invalid_item" }, 400);
  }
  const displayName = cleanText(body.display_name, 60);
  const text = cleanText(body.body, 1000);
  if (!displayName || !text) {
    return json({ ok: false, error: "invalid_comment" }, 400);
  }
  if (body.website) return json({ ok: true, status: "pending" }); // honeypot
  if (!env.DB) return dbUnavailable();

  const hash = await ipHash(request);
  const recent = await env.DB.prepare(
    `SELECT COUNT(*) AS n FROM gallery_comments
     WHERE ip_hash = ? AND created_at > datetime('now', '-1 hour')`,
  )
    .bind(hash)
    .first();
  if ((recent?.n ?? 0) >= 5) {
    return json({ ok: false, error: "rate_limited" }, 429);
  }

  const inserted = await env.DB.prepare(
    `INSERT INTO gallery_comments (item_slug, display_name, body, ip_hash)
     VALUES (?, ?, ?, ?) RETURNING id`,
  )
    .bind(body.item_slug, displayName, text, hash)
    .first();

  await env.DB.prepare(
    `INSERT INTO admin_queue (kind, ref_id, summary)
     VALUES ('comment', ?, ?)`,
  )
    .bind(inserted?.id ?? null, `Comment pending on ${body.item_slug}`)
    .run();

  return json({ ok: true, status: "pending" }, 201);
}
