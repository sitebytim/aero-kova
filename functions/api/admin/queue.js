import { json, dbUnavailable, tokenMatches } from "../../_lib.js";

// GET /api/admin/queue — founder/desk only.
// Requires header `x-admin-token` matching the ADMIN_TOKEN Pages secret
// (set encrypted in the Cloudflare dashboard; never committed). Returns
// moderation/newsletter queue summaries only — no supplier links, yen
// costs, or administrator sourcing records exist in this database.
export async function onRequestGet({ request, env }) {
  if (!env.ADMIN_TOKEN) {
    return json(
      { ok: false, error: "admin_token_not_configured" },
      503,
    );
  }
  if (!tokenMatches(request.headers.get("x-admin-token"), env.ADMIN_TOKEN)) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }
  if (!env.DB) return dbUnavailable();

  const [queue, pending, subscribers] = await env.DB.batch([
    env.DB.prepare(
      `SELECT id, kind, ref_id, summary, created_at FROM admin_queue
       WHERE status = 'open' ORDER BY created_at DESC LIMIT 50`,
    ),
    env.DB.prepare(
      `SELECT id, item_slug, display_name, body, created_at
       FROM gallery_comments WHERE status = 'pending'
       ORDER BY created_at DESC LIMIT 50`,
    ),
    env.DB.prepare(
      `SELECT COUNT(*) AS n FROM newsletter_subscribers
       WHERE status = 'subscribed'`,
    ),
  ]);

  return json({
    ok: true,
    open_queue: queue.results ?? [],
    pending_comments: pending.results ?? [],
    subscriber_count: subscribers.results?.[0]?.n ?? 0,
  });
}
