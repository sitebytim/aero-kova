import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync("src/app/retro/hot-links/page.tsx", "utf8");
const comp = readFileSync("src/components/HotLinksCatalog.tsx", "utf8");
const data = readFileSync("src/lib/hot-links.ts", "utf8");
const retro = readFileSync("src/components/RetroZone.tsx", "utf8");
const chrome = readFileSync("src/components/SiteChrome.tsx", "utf8");
const buildStatic = readFileSync("scripts/build-static.mjs", "utf8");

test("hot links secret catalogue gated members only 20+", () => {
  assert.match(page, /index: false/);
  assert.match(comp, /KOVA MEMBERS ONLY · 20\+/);
  assert.match(comp, /affirmation, not a login/);
  assert.match(comp, /March live stack/);
  assert.match(buildStatic, /"\/retro\/hot-links\/"/);
  assert.match(buildStatic, /hot-links.*noindex|noindex.*hot-links/);
});

test("only navigated from retro hot links link, never main nav", () => {
  assert.match(retro, /Hot Links/);
  assert.match(retro, /\/retro\/hot-links/);
  assert.ok(!chrome.includes("hot-links"), "not in main menu");
  assert.ok(!chrome.includes("Hot Links"), "not in main menu");
});

test("baubles-only cards with original image bundles, no yen or brand link", () => {
  for (const slug of ["hearts-roses", "sweet-melody", "bridal-triangle", "bridal-demi",
    "very-sexy-pushup", "dream-angels-pushup", "dream-angels-balconette", "very-sexy-teddy"]) {
    assert.ok(existsSync(`assets/catalogue/hotlink-${slug}.webp.b64`), slug);
    assert.ok(data.includes(`/catalogue/hotlink-${slug}.webp`), slug);
  }
  assert.ok(!/¥|victoriassecret\.com/i.test(data + comp), "baubles-only, no brand link");
  assert.match(data, /baubles: [12]/);
});
