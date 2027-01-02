import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { APPLE_SUBFILTERS, CATALOGUE_SEED, publicCatalogue } from "../src/lib/catalogue";

const bySlug = new Map(CATALOGUE_SEED.map((item) => [item.slug, item]));

test("full public catalogue counts and category coverage", () => {
  assert.equal(CATALOGUE_SEED.length, 118);
  const counts = Object.fromEntries(
    ["Apple", "Louis Vuitton", "Jewelry", "Men's Formal", "Yachts", "Teahouse Tea", "Urban Merch"].map((category) => [
      category,
      CATALOGUE_SEED.filter((item) => item.category === category).length,
    ]),
  );
  assert.deepEqual(counts, { Apple: 18, "Louis Vuitton": 11, Jewelry: 7, "Men's Formal": 26, Yachts: 15, "Teahouse Tea": 1, "Urban Merch": 3 });
  assert.deepEqual(CATALOGUE_SEED.filter((i) => i.category === "Urban Merch").map((i) => i.name), ["Ring & Gem Mug", "Ring & Gem Long Glass Cup", "Ring & Gem Keychain"]);
  assert.deepEqual(CATALOGUE_SEED.filter((i) => i.category === "Louis Vuitton").map((i) => i.baubles), [5, 5, 16, 17, 18, 18, 22, 29, 34, 41, 43]);
  assert.equal(bySlug.get("ponam-35sv")?.baubles, 12000);
  assert.equal(bySlug.get("wasteland-snow-bud")?.status, "held");
  assert.deepEqual([...APPLE_SUBFILTERS], ["All", "iPhone", "iPad", "Mac", "AirPods", "Watch", "Pencil", "Home"]);
  for (const subfilter of APPLE_SUBFILTERS.slice(1)) {
    assert.equal(
      CATALOGUE_SEED.some((item) => item.category === "Apple" && item.subcategory === subfilter),
      true,
      `missing Apple subfilter ${subfilter}`,
    );
  }
  assert.equal(new Set(CATALOGUE_SEED.map((item) => item.slug)).size, CATALOGUE_SEED.length);
});

test("key bauble values and variants match the public catalogue", () => {
  assert.equal(bySlug.get("iphone-duo")?.baubles, 36);
  assert.deepEqual(bySlug.get("macbook-neo")?.variants.map((v) => v.baubles), [12, 14]);
  assert.deepEqual(bySlug.get("macbook-pro-14")?.variants.map((v) => v.baubles), [34, 43, 70]);
  assert.deepEqual(bySlug.get("mac-studio")?.variants.map((v) => v.baubles), [42, 95]);
  assert.deepEqual(bySlug.get("ipad-mini")?.variants.map((v) => v.baubles), [12, 14, 17]);
  assert.deepEqual(bySlug.get("apple-watch-series-12")?.variants.map((v) => v.baubles), [7, 8, 9, 10, 13, 13, 16, 17]);
  assert.deepEqual(bySlug.get("snow-luna-ring")?.variants.map((v) => v.baubles), [19, 30, 30]);
  assert.equal(bySlug.get("papillon-mignon-necklace")?.baubles, 5);
  assert.equal(bySlug.get("snaptravel-kit-pro-2")?.baubles, 3);
  assert.equal(bySlug.get("k18-tapered-hoops-held")?.baubles, null);
  assert.equal(bySlug.get("k18-tapered-hoops-held")?.status, "held");
  assert.equal(bySlug.has("berry-celebration-cake"), false);
  assert.equal(bySlug.has("cacao-carat-coffret"), false);
});

test("public seed contains no yen, supplier, product-code or admin fields", () => {
  const serialized = JSON.stringify(publicCatalogue());
  for (const forbidden of [
    "costYen",
    "purchaseUrl",
    "supplierName",
    "productCode",
    "stockNote",
    "tradeNotes",
    "administrator",
    "suzuri.jp",
    "apple.com",
    "gucci.com",
    "bubushine.com",
    "toyota.jp",
    "bizoux.jp",
    "tsutsumishop.jp",
    "muse.ai",
    "twitter",
    "celia",
    "xiangting",
    "¥",
  ]) {
    assert.equal(serialized.toLowerCase().includes(forbidden.toLowerCase()), false, forbidden);
  }
});

test("every catalogue image reference has a materializable asset bundle", () => {
  const refs = new Set(CATALOGUE_SEED.flatMap((item) => item.images.map((image) => image.src)));
  assert.equal(refs.size, 214);
  assert.equal(CATALOGUE_SEED.every((item) => item.images.length > 0), true, "every card has an image");
  for (const ref of refs) {
    assert.match(ref, /^\/catalogue\/[a-z0-9-]+\.webp$/);
    const bundle = path.join(process.cwd(), "assets", "catalogue", `${path.basename(ref)}.b64`);
    assert.equal(existsSync(bundle), true, bundle);
    const bytes = Buffer.from(readFileSync(bundle, "utf8").replace(/\s+/g, ""), "base64");
    assert.equal(bytes.subarray(0, 4).toString("ascii"), "RIFF", ref);
    assert.equal(bytes.subarray(8, 12).toString("ascii"), "WEBP", ref);
    assert.equal(bytes.length > 1000, true, ref);
  }
  assert.equal(bySlug.get("macbook-neo")?.images.length, 9);
  assert.equal(bySlug.get("ipad-mini")?.images.length, 6);
  assert.equal(bySlug.get("snow-luna-ring")?.images.length, 9);
  assert.equal(bySlug.get("snaptravel-kit-pro-2")?.images.length, 4);
  assert.equal(bySlug.get("onitsuka-mexico-66")?.images.length, 2);
  assert.equal(bySlug.get("yamaha-sr330")?.images.length, 5);
  assert.equal(CATALOGUE_SEED.filter((i) => i.category === "Yachts").every((i) => i.images.length === 5), true, "every yacht card has five photos");
  assert.equal(bySlug.get("yamaha-sr330")?.baubles, 6142);
  assert.equal(bySlug.get("apple-studio-display")?.category, "Tech");
  assert.deepEqual(bySlug.get("apple-studio-display")?.variants.map((v) => v.baubles), [27, 27, 32, 32, 34, 39]);
  assert.equal(bySlug.get("apple-studio-display-xdr")?.category, "Tech");
  assert.deepEqual(bySlug.get("apple-studio-display-xdr")?.variants.map((v) => v.baubles), [48, 53, 55, 60]);
  assert.equal(bySlug.get("gucci-mask-frame-sunglasses")?.category, "Women's Most Requested");
  assert.equal(bySlug.get("gucci-mask-frame-sunglasses")?.baubles, 8);
  assert.equal(bySlug.get("first-class-l9")?.category, "Vehicles");
  assert.equal(bySlug.get("first-class-l9")?.baubles, 29);
  assert.match(bySlug.get("first-class-l9")?.specs.join(" ") ?? "", /1000W/);
  assert.equal(bySlug.get("toyota-e-palette")?.category, "Vehicles");
  assert.equal(bySlug.get("toyota-e-palette")?.baubles, 2900);
  assert.equal(bySlug.get("toyota-e-palette")?.images.length, 9);
  assert.match(bySlug.get("toyota-e-palette")?.detail ?? "", /Vitrine/);
});
