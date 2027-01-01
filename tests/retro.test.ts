import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync("src/app/retro/page.tsx", "utf8");
const comp = readFileSync("src/components/RetroZone.tsx", "utf8");
const css = readFileSync("src/app/retro/retro.css", "utf8");
const recipes = readFileSync("src/lib/recipes.ts", "utf8");
const buildStatic = readFileSync("scripts/build-static.mjs", "utf8");

test("retro rabbit hole page with Win95 Cyberzone shell", () => {
  assert.match(page, /RetroZone/);
  assert.match(comp, /CYBERZONE/);
  assert.match(comp, /FULL RECIPES/);
  assert.match(buildStatic, /"\/retro\/"/);
  assert.match(buildStatic, /"\/aero\/touring\/"/); // snapshot route regression guard
  assert.match(buildStatic, /peach-feed\.xml/);
});

test("chill by default, reduced motion wins, honest counts", () => {
  assert.match(comp, /useState\(true\)/); // chill default
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /\.retro99\.max90 \.r-title/); // strobe only opt-in
  assert.match(comp, /SUBSCRIBERS: 00/);
  assert.ok(!comp.includes("004209") && !comp.includes("4209"), "no invented hit counter");
  assert.match(comp, /this browser session only/); // guestbook honest
});

test("star bits twinkle GIF-style, chill gentle, reduced motion wins", () => {
  assert.match(css, /\.retro99::before\{content:"✦/); // sparkle-cross layer A
  assert.match(css, /\.retro99::after\{content:"✧/); // sparkle-cross layer B
  assert.match(css, /@keyframes r-twinkle-a/);
  assert.match(css, /@keyframes r-twinkle-b/);
  assert.match(css, /steps\(2,end\)/); // hard GIF frames, no smooth fade
  assert.match(css, /\.retro99\.max90::before\{animation-duration:\.9s\}/); // faster only opt-in
  assert.match(css, /prefers-reduced-motion:reduce\)\{\s*\.retro99 \*/); // twinkle off too
});

test("every recipe has an appetizing photo bundle and source credit", () => {
  for (const slug of ["nerano", "sfogliatella", "espresso-tonic", "nasi-goreng", "amok", "seitan-satay", "mackerel"]) {
    assert.ok(existsSync(`assets/recipes/${slug}.webp.b64`), slug);
    assert.ok(recipes.includes(`/recipes/${slug}.webp`), slug);
  }
  assert.equal(recipes.match(/creditUrl: "https/g)?.length, 7);
  assert.ok(!/pork/i.test(recipes + comp), "house rule");
});

test("gray file removed, rabbit hole fonts all retro, hot links extra glitter", () => {
  assert.ok(!existsSync("src/app/retro/gray-file/page.tsx"), "gray route gone");
  assert.ok(!existsSync("src/components/GrayFile.tsx"), "gray component gone");
  assert.ok(!comp.includes("gray-file") && !buildStatic.includes("gray-file"), "no gray links/route");
  const sector = readFileSync("src/app/retro/sector-09/page.tsx", "utf8");
  assert.ok(!sector.includes("gray-file"), "no gray link in sector-09");
  const hotCss = readFileSync("src/app/retro/hot-links/hot-links.css", "utf8");
  const hotComp = readFileSync("src/components/HotLinksCatalog.tsx", "utf8");
  const weirdCss = readFileSync("src/app/retro/weird-world/weird-world.css", "utf8");
  const sectorCss = readFileSync("src/app/retro/sector-09/sector-09.css", "utf8");
  const allowedFonts = new Set(["Impact", "Comic Sans MS", "Courier New", "VT323", "DotGothic16", "Silkscreen"]);
  for (const sheet of [css, hotCss, weirdCss, sectorCss]) {
    assert.match(sheet, /DotGothic16/); assert.match(sheet, /VT323/);
    assert.match(sheet, /Silkscreen/); assert.match(sheet, /Courier New/);
    assert.match(sheet, /Impact/); assert.match(sheet, /Comic Sans MS/);
    assert.ok(!/Tahoma|Times New Roman|Quicksand|Comfortaa|Chalkboard|Comic Neue|Arial Black|cursive/i.test(sheet), "no non-retro or script fonts");
    for (const decl of sheet.matchAll(/font-family:([^;}]+)/g)) {
      for (const face of decl[1].split(",")) {
        assert.ok(allowedFonts.has(face.trim().replaceAll('"', "")), `90s digital font only: ${face}`);
      }
    }
  }
  assert.match(hotCss, /hl-twinkle-a/); assert.match(hotCss, /hl-twinkle-b/);
  assert.match(hotCss, /steps\(2,end\)/);
  assert.ok((hotComp.match(/💖|💗|🩷/g) ?? []).length >= 10, "denser glitter hearts");
  assert.match(hotCss, /prefers-reduced-motion:reduce\)\{\.hotlinks::before/);
});

test("weird facts database searchable, flagged, digital fonts", () => {
  const facts = readFileSync("src/components/WeirdFacts.tsx", "utf8");
  const ww = readFileSync("src/app/retro/weird-world/page.tsx", "utf8");
  const wwcss = readFileSync("src/app/retro/weird-world/weird-world.css", "utf8");
  assert.match(ww, /WeirdFacts/);
  assert.match(facts, /WEIRD FACTS DATABASE/);
  assert.match(facts, /Search weird facts/);
  assert.equal(facts.match(/verdict:"/g)?.length, 23);
  for (const s of ["Baader-Meinhof","Mandela Effect","Giggle Factor","Aetherius","MUFON","Torsion Field","Kozyrev","Emoto","PSEUDOSCIENCE","Reducing Valve","Sheep-Goat","Backster","Jaytee","Animal Telepathy Claims"]) assert.ok(facts.includes(s), s);
  assert.ok(!/cursive|Chalkboard|Comic Neue/.test(wwcss));
});

test("psychic friends dispatch rabbit hole inside sector-09", () => {
  const sector = readFileSync("src/app/retro/sector-09/page.tsx", "utf8");
  const page = readFileSync("src/app/retro/sector-09/psychic-friends/page.tsx", "utf8");
  const comp = readFileSync("src/components/PsychicFriends.tsx", "utf8");
  const css = readFileSync("src/app/retro/sector-09/psychic-friends/psychic-friends.css", "utf8");
  assert.match(sector, /\/retro\/sector-09\/psychic-friends/); // linked from Sector-09 only
  assert.match(buildStatic, /"\/retro\/sector-09\/psychic-friends\/"/); // static route registered
  assert.match(page, /index: false/); // noindex rabbit hole
  for (const s of ["PSYCHIC FRIENDS", "BOOKSHOP", "PODCAST HUB", "READINGS DESK", "EVENT BOARDS",
    "Kozyrev", "Giggle Factor", "Jaytee", "Sheep-Goat", "PENDING APPROVAL QUEUE",
    "TRAINING &amp; RESEARCH INSTITUTES", "Arthur Findlay College", "Berkeley Psychic Institute",
    "Rhine Education Center", "Society for Psychical Research", "do not accredit psychic-ability schools",
    "arthurfindlaycollege.org/courses", "berkeleypsychic.com/classes", "rhineedu.org", "spr.ac.uk"]) assert.ok(comp.includes(s), s);
  assert.match(comp, /SUBSCRIBERS: 00/); // honest counts, no invented hit counter
  assert.ok(!comp.includes("001994") && !comp.includes("tailwind"), "no fake counter / CDN");
  assert.match(comp, /entertainment and reflection only/); // readings boundary
  assert.match(comp, /not medical, legal, or financial advice/);
  assert.match(comp, /this browser/); // bag/RSVP/booking preview honesty
  assert.equal(comp.match(/\/audio\/psychic-friends\/ep\d+\.mp3/g)?.length, 4); // real episode audio
  assert.match(comp, /<audio/); assert.match(comp, /Short dispatch cuts play right here/);
  for (const ep of ["ep11","ep12","ep13","ep14"]) assert.ok(existsSync(`assets/audio/psychic-friends/${ep}.mp3.b64`), ep);
  assert.ok(!/\$\d/.test(comp), "provisional lux, no dollar prices");
  assert.match(css, /Press Start 2P/); assert.match(css, /VT323/); assert.match(css, /Courier New/);
  assert.ok(!/Tahoma|Times New Roman|Quicksand|Comfortaa|Chalkboard|Comic Neue|Arial Black|Space Mono|cursive/i.test(css),
    "digital fonts only, no script");
  assert.match(css, /prefers-reduced-motion/);
});

test("lil pc shop in weird world with retro bag checkout", () => {
  const shop = readFileSync("src/components/WeirdPcShop.tsx", "utf8");
  const page = readFileSync("src/app/retro/weird-world/page.tsx", "utf8");
  assert.match(page, /WeirdPcShop/);
  for (const s of ["LIL", "PC SHOP", "13ACCTO1WWJP4", "13AC001TUS", "Core Ultra 5 235",
    "AoQhir", "Tiny5", "Tiny8", "5C50W32107", "230W Slim", "Yeston", "RTX 3050 6GB",
    "RTX A1000 8GB", "rtx-a1000", "Trusted domestic route", "ADD TO BAG", "REQUEST LOGGED (PREVIEW)", "Baubles to confirm"])
    assert.ok(shop.includes(s), s);
  assert.ok(!/¥|amazon\.co\.jp|lenovo\.com/i.test(shop), "baubles-only, no supplier links");
  const css = readFileSync("src/app/retro/weird-world/weird-world.css", "utf8");
  assert.match(css, /ww-bagbar/); assert.match(css, /ww-checkout/);
});

test("lil pc shop every item has seller product image and gpd cards", () => {
  const shop = readFileSync("src/components/WeirdPcShop.tsx", "utf8");
  const slugs = [...shop.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
  const imgs = [...shop.matchAll(/img: "..\/../catalogue\/(lil-pc-[^"]+)\.webp"/g)].map((m) => m[1]);
  assert.equal(imgs.length, slugs.length, "every item imaged");
  for (const img of new Set(imgs)) assert.ok(existsSync(`assets/catalogue/${img}.webp.b64`), img);
  for (const s of ["GPD WIN Mini 2025", "Ryzen AI 9 HX 370", "32GB/2TB", "Ryzen 7 8840U", "16GB/1TB", "専用グリップ"])
    assert.ok(shop.includes(s), s);
});

test("90s gif emoji strips across rabbit holes", () => {
  for (const [file, gif] of [
    ["src/components/RetroZone.tsx", "gif-rotating-computer"],
    ["src/app/retro/sector-09/page.tsx", "gif-ufo"],
    ["src/app/retro/weird-world/page.tsx", "gif-alien"],
    ["src/components/HotLinksCatalog.tsx", "gif-spicy"],
  ] as const) assert.ok(readFileSync(file, "utf8").includes(gif), file);
  for (const g of ["cd","starfield","spicy","email","wee-woman","alien","avatar","gem","rotating-computer","computer","globe","ufo"])
    assert.ok(existsSync(`assets/catalogue/gif-${g}.gif.b64`), g);
});
