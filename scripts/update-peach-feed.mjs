// Refresh public/peach-feed.xml from Peach news + press pages.
// Peach publishes no official RSS; this republishes headlines only,
// linking back to flypeach.com. Fail-soft: on any error the existing
// feed is left untouched and the script exits 0.
import { writeFile } from "node:fs/promises";

const PAGES = [
  { url: "https://www.flypeach.com/en/news", kind: "news" },
  { url: "https://www.flypeach.com/en/corporate/press", kind: "press" },
];
const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const strip = (s) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

async function headlines({ url, kind }) {
  const res = await fetch(url, { headers: { "user-agent": "AeroTouringFeed/1.0 (+https://sitebytim.github.io/aero-kova/aero/touring/)" } });
  if (!res.ok) throw new Error(`${url} HTTP ${res.status}`);
  const html = await res.text();
  const items = [];
  // Peach list pages render "Mon DD, YYYY" followed by a linked headline.
  const re = /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2}),\s+(\d{4})[\s\S]{0,400}?<a[^>]+href="([^"]+)"[^>]*>([\s\S]{0,300}?)<\/a>/g;
  for (const m of html.matchAll(re)) {
    const title = strip(m[5]);
    if (title.length < 8) continue;
    const date = new Date(Date.UTC(Number(m[3]), MONTHS[m[1]], Number(m[2])));
    const link = new URL(m[4], url).href;
    items.push({ title, link, date, kind });
    if (items.length >= 12) break;
  }
  return items;
}

try {
  const all = (await Promise.all(PAGES.map(headlines))).flat()
    .sort((a, b) => b.date - a.date)
    .filter((item, i, arr) => arr.findIndex((x) => x.title === item.title) === i)
    .slice(0, 15);
  if (all.length < 3) throw new Error(`only ${all.length} headlines parsed; keeping existing feed`);
  const items = all.map((i) => `    <item>
      <title>${esc(i.title)}</title>
      <link>${esc(i.link)}</link>
      <guid isPermaLink="false">peach-${i.kind}-${i.date.toISOString().slice(0, 10)}-${esc(i.title.slice(0, 40).toLowerCase().replace(/[^a-z0-9]+/g, "-"))}</guid>
      <pubDate>${i.date.toUTCString()}</pubDate>
    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="peach-feed.xsl"?>
<rss version="2.0">
  <channel>
    <title>Aero touring — Peach updates</title>
    <link>https://sitebytim.github.io/aero-kova/aero/touring/</link>
    <description>Peach Aviation news and press headlines republished by Aero touring. Peach publishes no official RSS; this feed refreshes daily from flypeach.com. Preview only, no paid Aero bookings yet.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  await writeFile(new URL("../public/peach-feed.xml", import.meta.url), xml);
  console.log(`Peach feed updated: ${all.length} items`);
} catch (error) {
  console.warn(`Peach feed refresh skipped: ${error.message}`);
}
