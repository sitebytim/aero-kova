// Shared helpers for Aero & Kova Pages Functions.
// Lean by design: Workers Free allows 10 ms CPU per request, so these
// handlers validate cheaply, run at most a couple of D1 queries, and
// never render HTML or touch supplier/yen/administrator private data.

export function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export function dbUnavailable() {
  return json(
    {
      ok: false,
      error: "database_not_bound",
      message:
        "Live database is not bound yet. The static site still works; this endpoint activates once the D1 binding is configured.",
    },
    503,
  );
}

export async function readJson(request) {
  try {
    const body = await request.json();
    return body && typeof body === "object" ? body : null;
  } catch {
    return null;
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function validEmail(value) {
  return (
    typeof value === "string" &&
    value.length <= 254 &&
    EMAIL_RE.test(value.trim())
  );
}

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/;
export function validSlug(value) {
  return typeof value === "string" && SLUG_RE.test(value);
}

export function cleanText(value, max) {
  if (typeof value !== "string") return null;
  const text = value.trim().replace(/\s+/g, " ");
  if (!text || text.length > max) return null;
  return text;
}

// Hash the client IP so rate limiting/dedupe never stores raw addresses.
export async function ipHash(request) {
  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for") ||
    "unknown";
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`aero-kova:${ip}`),
  );
  return [...new Uint8Array(digest)]
    .slice(0, 16)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Constant-time-ish comparison for the admin token header.
export function tokenMatches(given, expected) {
  if (!given || !expected || given.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < given.length; i++) {
    diff |= given.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}
