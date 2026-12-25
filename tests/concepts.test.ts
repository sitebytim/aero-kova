import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

test("member page carries Hall, Lodge and Vitrine concept images", () => {
  const page = readFileSync("src/app/kova/page.tsx", "utf8");
  for (const name of ["kova-hall-chapel", "kova-lodge-retreat", "kova-vitrine", "kova-lodge-exterior", "kova-lodge-service-desk", "kova-lodge-lounge"]) {
    assert.ok(page.includes(`/concepts/${name}.webp`), name);
    assert.ok(existsSync(`assets/concepts/${name}.webp.b64`), name);
  }
  assert.match(page, /Places we are learning to build/);
  assert.match(readFileSync("scripts/build-static.mjs", "utf8"), /"concepts"/);
  assert.match(readFileSync("scripts/materialize-assets.mjs", "utf8"), /"concepts"/);
});
