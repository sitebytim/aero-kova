import { json, dbUnavailable, readJson, validSlug, ipHash } from "../_lib.js";

const REACTIONS = ["heart", "gem", "star", "wow"];

// Gallery reactions. Public counts only — never who reacted. One row per
// hashed IP + item + reaction (unique constraint dedupes repeats).
export async function onRequestGet({ request, env }) {
  const item = new URL(request.url).searchParams.get("item") || "";
  if (!validSlug(item)) return json({ ok: false, error: "invalid_item" }, 400);
  if (!env.DB) return dbUnavailable();

  const { results } = await env.DB.prepare(
    `SELECT reaction, COUNT(*) AS n FROM gallery_reactions
     WHERE item_slug = ? GROUP BY reaction`,
  )
    .bind(item)
    .all();
  const counts = Object.fromEntries(REACTIONS.map((r) => [r, 0]));
  for (const row of results ?? []) counts[row.reaction] = row.n;
  return json({ ok: true, item, counts });
}

export async function onRequestPost({ request, env }) {
  const body = await readJson(request);
  if (!body || !validSlug(body.item_slug) || !REACTIONS.includes(body.reaction)) {
    return json({ ok: false, error: "invalid_reaction" }, 400);
  }
  if (!env.DB) return dbUnavailable();

  const hash = await ipHash(request);
  await env.DB.prepare(
    `INSERT OR IGNORE INTO gallery_reactions (item_slug, reaction, ip_hash)
     VALUES (?, ?, ?)`,
  )
    .bind(body.item_slug, body.reaction, hash)
    .run();
  return json({ ok: true });
}
