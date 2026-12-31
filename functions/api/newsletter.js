import { json, dbUnavailable, readJson, validEmail } from "../_lib.js";

// POST /api/newsletter { email, consent: true, source?: "zine" }
// Writes to D1 when bound; honest 503 until then. Double opt-in email
// dispatch is a later step — signup only records consented interest.
export async function onRequestPost({ request, env }) {
  const body = await readJson(request);
  if (!body || !validEmail(body.email)) {
    return json({ ok: false, error: "invalid_email" }, 400);
  }
  if (body.consent !== true) {
    return json({ ok: false, error: "consent_required" }, 400);
  }
  // Honeypot: real forms leave this empty.
  if (body.website) return json({ ok: true, subscribed: true });

  if (!env.DB) return dbUnavailable();

  const email = body.email.trim().toLowerCase();
  const source =
    typeof body.source === "string" && body.source.length <= 40
      ? body.source
      : "zine";
  const now = new Date().toISOString();

  const inserted = await env.DB.prepare(
    `INSERT INTO newsletter_subscribers (email, source, consent_at)
     VALUES (?, ?, ?)
     ON CONFLICT(email) DO UPDATE SET
       status = 'subscribed', consent_at = excluded.consent_at,
       unsubscribed_at = NULL
     RETURNING id`,
  )
    .bind(email, source, now)
    .first();

  await env.DB.prepare(
    `INSERT INTO admin_queue (kind, ref_id, summary)
     VALUES ('newsletter', ?, ?)`,
  )
    .bind(inserted?.id ?? null, `Newsletter signup via ${source}`)
    .run();

  return json({ ok: true, subscribed: true });
}
