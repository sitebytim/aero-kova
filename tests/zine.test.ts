import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync("src/app/zine/page.tsx", "utf8");
const comp = readFileSync("src/components/ZineArchive.tsx", "utf8");
const css = readFileSync("src/app/zine/zine.css", "utf8");

test("zine page renders the LINE 04 archive with its own stylesheet", () => {
  assert.match(page, /ZineArchive/);
  assert.match(page, /zine\.css/);
  assert.match(comp, /LINE 04 \/\/ NAPOLI ARCHIVE/);
});

test("one Matrix definition, Kaleido palette kept", () => {
  assert.equal(css.match(/\.zine2\.matrix\{/g)?.length, 1);
  for (const hex of ["#52757f", "#b86b5e", "#6f8065", "#5c4948"]) assert.ok(css.includes(hex), hex);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /margin-bottom:9rem/); // mobile bottom-menu clearance
});

test("tabs, synth and honest counts", () => {
  for (const t of ["DISPATCHES", "RECIPES", "DIGITAL KIT", "SIGNALS"]) assert.ok(comp.includes(t), t);
  assert.match(comp, /SOFT-CLUB FM/);
  assert.match(comp, /SUBSCRIBERS/);
  assert.ok(!comp.includes("06,420"), "no invented readers");
  assert.ok(!comp.includes("004921"), "no invented hit counter");
  assert.ok(!/€\d/.test(comp), "no invented kit prices");
});

test("recipe cards link to the Retro rabbit hole, signals panel well-formed", () => {
  assert.match(comp, /FULL RECIPE \+ PHOTO/);
  assert.match(comp, /\/retro#/);
  const recipes = readFileSync("src/lib/recipes.ts", "utf8");
  assert.match(recipes, /Spaghetti alla Nerano/);
  assert.ok(!/pork/i.test(recipes), "house rule");
  assert.match(comp, /zine-panel-signals/);
  assert.match(comp, /aria-labelledby="zine-tab-signals"/);
});

test("cookbook lanes, policy and library shelf", () => {
  const recipes = readFileSync("src/lib/recipes.ts", "utf8");
  for (const x of ["Midnight Nasi Goreng","Kroeung Mushroom Amok","Seitan Satay","Citrus Mackerel"])
    assert.ok(recipes.includes(x), x);
  for (const x of [
    "The Indonesian Vegetarian Table","The Food & Cooking of Cambodia","Bringing Home the Seitan",
    "Fish-tastic!","LISTED, NOT COPIED","halal ingredients","best chicken dish ever"])
    assert.ok(comp.includes(x), x);
  assert.ok(!/pork/i.test(comp), "house rule");
  const lib = readFileSync("src/app/library/page.tsx", "utf8");
  assert.match(lib, /Cookbook Shelf/);
  assert.match(lib, /Borrow \/ secondhand/);
  assert.ok(!/pork/i.test(lib), "house rule");
});
