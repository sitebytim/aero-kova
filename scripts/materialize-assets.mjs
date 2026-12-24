import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Catalogue photos are stored in Git as base64 text bundles because the
 * GitHub snapshot connector accepts UTF-8 files only, not binary contents.
 * This script materializes them into public/catalogue before dev/build.
 * Generated WebP files are gitignored; the .b64 bundles are the repo source.
 */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "assets", "catalogue");
const targetDir = path.join(root, "public", "catalogue");

await mkdir(targetDir, { recursive: true });
const entries = (await readdir(sourceDir)).filter((name) => name.endsWith(".webp.b64")).sort();

for (const entry of entries) {
  const encoded = await readFile(path.join(sourceDir, entry), "utf8");
  const bytes = Buffer.from(encoded.replace(/\s+/g, ""), "base64");
  const target = path.join(targetDir, entry.replace(/\.b64$/, ""));
  await writeFile(target, bytes);
}

console.log(`Materialized ${entries.length} catalogue images into public/catalogue.`);
