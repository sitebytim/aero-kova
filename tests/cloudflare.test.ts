import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { onRequestGet as health } from "../functions/api/health.js";
import { onRequestPost as newsletter } from "../functions/api/newsletter.js";
import { onRequestGet as adminQueue } from "../functions/api/admin/queue.js";

test("wrangler config wires Pages, D1 and R2 without secrets", () => {
  const toml = readFileSync("wrangler.toml", "utf8");
  assert.match(toml, /name = "aero-kova-live"/);
  assert.match(toml, /PUBLIC_SITE_URL = "https:\/\/aero-kova-live\.pages\.dev"/);
  assert.match(toml, /pages_build_output_dir = "dist-static"/);
  assert.match(toml, /binding = "DB"/);
  assert.match(toml, /database_name = "aero-kova"/);
  assert.equal(/REPLACE_WITH_D1_DATABASE_ID/.test(toml), false);
  assert.match(toml, /binding = "MEDIA"/);
  assert.match(toml, /bucket_name = "aero-kova-assets"/);
  assert.match(toml, /STORES_URL = "https:\/\/aero-kova\.stores\.jp"/);
  assert.equal(/ADMIN_TOKEN\s*=/.test(toml), false);
});

test("D1 migration creates the live-slice tables", () => {
  const sql = readFileSync("migrations/0001_live_slice.sql", "utf8");
  for (const table of [
    "newsletter_subscribers",
    "gallery_comments",
    "gallery_reactions",
    "admin_queue",
  ]) {
    assert.match(sql, new RegExp(`CREATE TABLE IF NOT EXISTS ${table}`));
  }
  assert.match(sql, /consent_at/);
  assert.match(sql, /'pending', 'approved', 'hidden'/);
});

test("health reports unbound database honestly", async () => {
  const res = await health({ env: {} });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.database, "not_bound");
});

test("newsletter validates input and 503s without D1", async () => {
  const post = (payload: unknown) =>
    newsletter({
      request: new Request("https://aero-kova-live.pages.dev/api/newsletter", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
      env: {},
    });
  assert.equal((await post({ email: "nope", consent: true })).status, 400);
  assert.equal(
    (await post({ email: "a@example.com", consent: false })).status,
    400,
  );
  assert.equal(
    (await post({ email: "a@example.com", consent: true })).status,
    503,
  );
});

test("admin queue refuses without configured token, then wrong token", async () => {
  const req = (token?: string) =>
    new Request("https://aero-kova-live.pages.dev/api/admin/queue", {
      headers: token ? { "x-admin-token": token } : {},
    });
  assert.equal((await adminQueue({ request: req(), env: {} })).status, 503);
  assert.equal(
    (await adminQueue({ request: req("wrong"), env: { ADMIN_TOKEN: "right-token" } })).status,
    401,
  );
});

test("cloudflare docs carry exact dashboard steps and free limits", () => {
  const doc = readFileSync("docs/cloudflare-free-stack.md", "utf8");
  assert.match(doc, /STATIC_BASE_PATH=\/ NEXT_PUBLIC_SITE_URL=https:\/\/aero-kova-live\.pages\.dev npm run build:static/);
  assert.match(doc, /dist-static/);
  assert.match(doc, /aero-kova-live/);
  assert.match(doc, /sitebytim\/aero-kova/);
  assert.match(doc, /100,000/);
  assert.match(doc, /aero-kova\.com/);
  assert.match(doc, /saved\s+for the March release or after he purchases the domains/);
  assert.match(doc, /GitHub Pages is the active public site and canonical/);
});
