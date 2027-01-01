import { spawn, spawnSync } from "node:child_process";
import { cp, mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "dist-static");
const normalizeBase = (value) => {
  const clean = (value ?? "/aero-kova").trim().replace(/\/+$/, "");
  if (!clean || clean === "/") return "";
  return clean.startsWith("/") ? clean : `/${clean}`;
};
const basePath = normalizeBase(process.env.STATIC_BASE_PATH);
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (basePath ? `https://sitebytim.github.io${basePath}` : "https://sitebytim.github.io/aero-kova")).replace(/\/+$/, "");
const routes = ["/", "/aero/", "/kova/", "/vitrine/", "/login/", "/register/", "/join/", "/blog/", "/zine/", "/retro/", "/retro/hot-links/", "/retro/weird-world/", "/retro/sector-09/", "/retro/sector-09/psychic-friends/", "/aero/touring/", "/library/", "/tea/", "/support/"];
const env = { ...process.env, STATIC_BASE_PATH: basePath, NEXT_PUBLIC_STATIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl };
const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");

function run(args) {
  const result = spawnSync(process.execPath, [nextBin, ...args], { cwd: root, env, stdio: "inherit" });
  if (result.status !== 0) throw new Error(`next ${args.join(" ")} failed (${result.status})`);
}
async function waitForServer(url, child) {
  for (let i = 0; i < 120; i++) {
    if (child.exitCode !== null) throw new Error(`static snapshot server exited (${child.exitCode})`);
    try { const r = await fetch(url); if (r.ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("Timed out waiting for static snapshot server");
}
function seoHtml(html, route) {
  const canonical = `${siteUrl}${route}`;
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}"/>`);
  if (!html.includes('rel="canonical"')) html = html.replace("</head>", `<link rel="canonical" href="${canonical}"/></head>`);
  if (route.includes("hot-links") || route.includes("weird-world") || route.includes("sector-09")) { html = html.replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="noindex, nofollow"/>`); if (!html.includes('content="noindex')) html = html.replace("</head>", `<meta name="robots" content="noindex, nofollow"/></head>`); }
  else if (!/name="robots"/.test(html)) html = html.replace("</head>", `<meta name="robots" content="index, follow"/></head>`);
  return html;
}

const materialize = spawnSync(process.execPath, [path.join(root, "scripts", "materialize-assets.mjs")], { cwd: root, env, stdio: "inherit" });
if (materialize.status !== 0) throw new Error(`materialize-assets failed (${materialize.status})`);
run(["build"]);
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const port = Number(process.env.STATIC_SNAPSHOT_PORT || 4317);
const child = spawn(process.execPath, [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)], { cwd: root, env, stdio: ["ignore", "pipe", "pipe"] });
child.stdout.on("data", (d) => process.stdout.write(d));
child.stderr.on("data", (d) => process.stderr.write(d));
try {
  await waitForServer(`http://127.0.0.1:${port}${basePath}/`, child);
  for (const route of routes) {
    const response = await fetch(`http://127.0.0.1:${port}${basePath}${route}`);
    if (!response.ok) throw new Error(`${route} snapshot failed: HTTP ${response.status}`);
    const html = seoHtml(await response.text(), route);
    const dir = route === "/" ? out : path.join(out, route);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), html);
  }
} finally {
  child.kill("SIGTERM");
}
await mkdir(path.join(out, "_next"), { recursive: true });
await cp(path.join(root, ".next", "static"), path.join(out, "_next", "static"), { recursive: true });
await cp(path.join(root, "public", "catalogue"), path.join(out, "catalogue"), { recursive: true });
await cp(path.join(root, "public", "concepts"), path.join(out, "concepts"), { recursive: true });
await cp(path.join(root, "public", "recipes"), path.join(out, "recipes"), { recursive: true });
await cp(path.join(root, "public", "audio"), path.join(out, "audio"), { recursive: true });
for (const f of ["peach-feed.xml", "peach-feed.xsl"]) { try { await cp(path.join(root, "public", f), path.join(out, f)); } catch {} }
await writeFile(path.join(out, ".nojekyll"), "");
await writeFile(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
await writeFile(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.filter((r) => !r.includes("hot-links") && !r.includes("weird-world") && !r.includes("sector-09")).map((r) => `  <url><loc>${siteUrl}${r}</loc></url>`).join("\n")}\n</urlset>\n`);
async function count(dir) { let n=0, bytes=0; for (const e of await readdir(dir,{withFileTypes:true})) { const p=path.join(dir,e.name); if(e.isDirectory()){const c=await count(p);n+=c.n;bytes+=c.bytes;}else{n++;bytes+=(await stat(p)).size;} } return {n,bytes}; }
const totals = await count(out);
console.log(`Static bundle: ${totals.n} files, ${(totals.bytes/1024/1024).toFixed(2)} MiB, basePath=${basePath || "/"}, siteUrl=${siteUrl}`);
