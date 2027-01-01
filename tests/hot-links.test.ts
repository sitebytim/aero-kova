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

test("ladies special lanes, flashy hearts, weird world deeper link", () => {
  for (const slug of ["perfume-jadore","perfume-miss-dior","stockings-lace-garter","stockings-astigu","romance-pride","tarot-my","tarot-kawaii","candle-baies","candle-roses","oil-warming-vanilla","oil-massage-candle","oil-strawberry-cava"]) {
    assert.ok(existsSync(`assets/catalogue/hotlink-${slug}.webp.b64`), slug);
    assert.ok(data.includes(`/catalogue/hotlink-${slug}.webp`), slug);
  }
  for (const lane of ["Perfumes","Stockings","Romance Novels","Tarot Sets","Candles","Love-Making Accessories"]) assert.ok(data.includes(lane), lane);
  const css = readFileSync("src/app/retro/hot-links/hot-links.css", "utf8");
  assert.match(css, /hl-fall/); assert.match(css, /prefers-reduced-motion/);
  assert.ok(!/¥/.test(data + comp), "baubles-only");
  const weird = readFileSync("src/app/retro/weird-world/page.tsx", "utf8");
  assert.match(weird, /WEIRD WORLD/); assert.match(weird, /index: false/);
  assert.match(buildStatic, /"\/retro\/weird-world\/"/);
  assert.match(retro, /\/retro\/weird-world/);
  assert.ok(!chrome.includes("weird-world"), "not in main menu");
});

test("sector-09 deepest rabbit hole: public FOIA, no onion links, not main nav", () => {
  const s9 = readFileSync("src/app/retro/sector-09/page.tsx", "utf8");
  const css9 = readFileSync("src/app/retro/sector-09/sector-09.css", "utf8");
  assert.match(s9, /SECTOR-09/); assert.match(s9, /index: false/);
  for (const u of ["cia.gov/readingroom", "vault.fbi.gov", "nsa.gov", "catalog.archives.gov", "foia.state.gov", "foia.gov"]) assert.ok(s9.includes(u), u);
  assert.ok(!/https?:\/\/[^\s"']*\.onion/i.test(s9), "no onion links");
  assert.match(s9, /SUBSCRIBERS: 00/); assert.match(s9, /SAFETY GUIDE, NO LINKS/);
  assert.match(css9, /prefers-reduced-motion/);
  assert.match(buildStatic, /"\/retro\/sector-09\/"/);
  assert.match(retro, /\/retro\/sector-09/);
  assert.ok(!chrome.includes("sector-09"), "not in main menu");
});

test("retro cart and checkout preview like psychic bookshop bag", () => {
  for (const s of ["ADD TO BAG", "SHOPPING BAG", "Retro checkout", "REQUEST LOGGED (PREVIEW)",
    "Discreet packaging", "no order or payment is taken", "March live stack"]) assert.ok(comp.includes(s), s);
  const css = readFileSync("src/app/retro/hot-links/hot-links.css", "utf8");
  assert.match(css, /hl-bagbar/); assert.match(css, /hl-checkout/);
  assert.ok(!/¥/.test(comp), "baubles-only checkout");
});
