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

test("bottom bar Space style: dark glass capsule, white inactive, branch active", () => {
  assert.match(css, /Bottom menu Space parity/);
  assert.match(css, /\.bottom-bar\{[^}]*max-width:448px[^}]*border:1px solid rgba\(255,255,255,\.15\)[^}]*background:rgba\(11,14,19,\.92\)/);
  assert.match(css, /\.bottom-bar\{[^}]*z-index:40/);
  assert.match(css, /bottom:calc\(12px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /@media\(min-width:1024px\)\{\.bottom-bar\{display:none\}/);
  assert.match(css, /\.bottom-item\{[^}]*min-height:52px[^}]*color:#fff[^}]*font-size:clamp\(10px,3vw,12px\)[^}]*font-weight:700/);
  assert.match(css, /\.bottom-icon\{font-size:19px/);
  assert.match(css, /bottom-item--gallery\.active[^}]*background:#fff;color:#14100a/);
  assert.match(css, /bottom-item--wishlist\.active\{background:#f9a8d4;color:#2a0e1c/);
  assert.match(css, /linear-gradient\(135deg,#fbebbe,#f3d98b 30%,#e9c46a 55%,#d9a94a 80%,#f0d488\)/);
  assert.match(css, /bottom-item--profile\.active\{color:#201005\}/);
  for (const cls of ["bottom-item--gallery","bottom-item--wishlist","bottom-item--comments","bottom-item--profile","bottom-item--menu"]) {
    assert.ok(chrome.includes(cls), cls);
  }
  assert.ok(chrome.includes("💬"));
});

test("bottom bar all five buttons fit mobile widths", () => {
  assert.match(css, /\.bottom-item\{flex:1 1 0;min-width:0/);
  assert.match(css, /\.bottom-label\{max-width:100%[^}]*overflow-wrap:anywhere\}/);
  assert.match(css, /@media\(max-width:640px\)\{\.bottom-bar\{[^}]*gap:2px;padding:5px\}/);
});
