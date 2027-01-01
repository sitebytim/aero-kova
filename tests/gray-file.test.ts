import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync("src/app/retro/gray-file/page.tsx", "utf8");
const comp = readFileSync("src/components/GrayFile.tsx", "utf8");
const css = readFileSync("src/app/retro/gray-file/gray-file.css", "utf8");
const buildStatic = readFileSync("scripts/build-static.mjs", "utf8");
const retro = readFileSync("src/components/RetroZone.tsx", "utf8");
const sector = readFileSync("src/app/retro/sector-09/page.tsx", "utf8");

test("gray file plain 1997 archive, real links, honest counts", () => {
  assert.match(page, /GrayFile/);
  assert.match(css, /Times New Roman/);
  assert.match(comp, /cia\.gov\/readingroom/);
  assert.match(comp, /vault\.fbi\.gov/);
  assert.match(comp, /SUBSCRIBERS: 00/);
  assert.match(comp, /this browser/);
  assert.ok(!comp.includes("004192") && !comp.includes("4192"), "no invented hit counter");
  assert.match(buildStatic, /"\/retro\/gray-file\/"/);
  assert.match(buildStatic, /gray-file/); // noindex + sitemap exclusion
  assert.match(retro, /\/retro\/gray-file/); // linked from Retro only
  assert.match(sector, /\/retro\/gray-file/); // and Sector-09
});
