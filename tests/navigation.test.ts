import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const chrome = readFileSync("src/components/SiteChrome.tsx", "utf8");
const css = readFileSync("src/app/globals.css", "utf8");
const builder = readFileSync("scripts/build-static.mjs", "utf8");

test("menu drawer carries shelves and site links", () => {
  assert.match(chrome, /menu-drawer/);
  assert.match(chrome, /aria-controls="site-menu"/);
  for (const shelf of ["Fundraising", "Teahouse Tea", "Louis Vuitton", "Men’s Formal", "Yachts", "Wish Gallery"]) {
    assert.ok(chrome.includes(shelf), shelf);
  }
  for (const href of ["/blog", "/zine", "/join", "/support", "/login"]) {
    assert.ok(chrome.includes(`"${href}"`), href);
  }
});

test("bottom bar keeps Gallery Index, Wishlist, Comments, Profile, Menu", () => {
  for (const label of ["Gallery Index", "Wishlist", "Comments", "Profile", "Menu"]) {
    assert.ok(chrome.includes(label), label);
  }
});

test("navigation aesthetics: sticky glass, honey focus, reduced motion", () => {
  assert.match(css, /\.switcher-wrap\{position:sticky/);
  assert.match(css, /@media\(max-width:640px\)\{[\s\S]*\.switcher-wrap\{position:relative/);
  assert.match(css, /\.dialog-backdrop \{[^}]*z-index: 90/);
  assert.match(css, /scroll-margin-top:5\.25rem/);
  assert.match(css, /focus-visible\{outline:2px solid var\(--gold\)/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /\.menu-drawer\{/);
});

test("support page is registered in the static snapshot routes", () => {
  assert.ok(builder.includes('"/support/"'));
  assert.match(readFileSync("src/app/support/page.tsx", "utf8"), /Customer Service/);
});

test("no X mention in navigation chrome", () => {
  assert.equal(/twitter|x\.com/i.test(chrome), false);
});
