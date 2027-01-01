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
