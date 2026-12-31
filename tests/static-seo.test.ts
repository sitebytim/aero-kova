import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("SEO minimums point at intended custom domain", () => {
  const robots = readFileSync("public/robots.txt", "utf8");
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/aero-kova\.site\/sitemap\.xml/);
  for (const route of ["/", "/aero/", "/kova/", "/vitrine/", "/login/", "/register/", "/join/", "/blog/", "/zine/", "/tea/"]) {
    assert.ok(sitemap.includes(`https://aero-kova.site${route}`), route);
  }
  assert.equal(/noindex/i.test(robots + sitemap), false);
});

test("static builder and Pages workflow are wired", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(pkg.scripts["build:static"], "node scripts/build-static.mjs");
  const workflow = readFileSync(".github/workflows/deploy-pages.yml", "utf8");
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /STATIC_BASE_PATH: \/aero-kova/);
  assert.match(workflow, /path: dist-static/);
});
