import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { PEACH_ROUTES } from "../src/lib/peach-touring";

test("priced Peach routes sort cheapest to most expensive", () => {
  const fares = PEACH_ROUTES.filter((r) => r.fareYen !== null).map((r) => r.fareYen as number);
  assert.deepEqual(fares, [...fares].sort((a, b) => a - b));
  assert.deepEqual(PEACH_ROUTES.slice(0, 4).map((r) => r.country), ["Korea", "Taiwan", "Thailand", "Hong Kong"]);
});

test("watchlist countries carry no invented fare", () => {
  for (const country of ["Cambodia", "Malaysia", "Indonesia · Java", "Mongolia", "Bhutan", "Macao", "Guam", "Pacific · Fiji", "Pacific · Palau"]) {
    const route = PEACH_ROUTES.find((r) => r.country === country);
    assert.equal(route?.status, "watchlist");
    assert.equal(route?.fareYen, null);
  }
});

test("touring route and RSS feed are registered in the static build", () => {
  const build = readFileSync(new URL("../scripts/build-static.mjs", import.meta.url), "utf8");
  assert.match(build, /"\/aero\/touring\/"/);
  assert.match(build, /peach-feed\.xml/);
  const feed = readFileSync(new URL("../public/peach-feed.xml", import.meta.url), "utf8");
  assert.match(feed, /<rss version="2\.0">/);
  assert.match(feed, /Aero touring — Peach updates/);
  assert.match(feed, /<\?xml-stylesheet type="text\/xsl" href="peach-feed\.xsl"\?>/);
  assert.match(build, /peach-feed\.xsl/);
  const xsl = readFileSync(new URL("../public/peach-feed.xsl", import.meta.url), "utf8");
  assert.match(xsl, /xsl:stylesheet/);
  assert.match(xsl, /rss\/channel\/item/);
});
