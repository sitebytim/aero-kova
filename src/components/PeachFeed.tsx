"use client";

import { useCallback, useEffect, useState } from "react";

type Item = { title: string; link: string; date: string };

const SEED: Item[] = [
  { title: "Flight Operations Affected by Heavy snow", link: "https://www.flypeach.com/en/news", date: "30 Dec 2026" },
  { title: "Congestion during long holiday", link: "https://www.flypeach.com/en/news", date: "18 Dec 2026" },
  { title: "Notice: Revision to Rules for Carrying Dangerous Goods on Board (Effective January 1, 2027)", link: "https://www.flypeach.com/en/news/20261208", date: "8 Dec 2026" },
  { title: "Tickets for Select Routes for the 2027 Summer Schedule Now on Sale!!", link: "https://www.flypeach.com/en/corporate/press", date: "19 Nov 2026" },
];

export function PeachFeed() {
  const [items, setItems] = useState<Item[]>(SEED);
  const [state, setState] = useState("Seeded from Peach news, 1 Jan 2027 · live feed loading…");

  const load = useCallback(async () => {
    try {
      const base = process.env.NEXT_PUBLIC_STATIC_BASE_PATH || "";
      const res = await fetch(`${base}/peach-feed.xml`, { cache: "no-cache" });
      if (!res.ok) throw new Error(String(res.status));
      const doc = new DOMParser().parseFromString(await res.text(), "text/xml");
      const parsed = Array.from(doc.querySelectorAll("item")).slice(0, 8).map((n) => ({
        title: n.querySelector("title")?.textContent || "",
        link: n.querySelector("link")?.textContent || "https://www.flypeach.com/en/news",
        date: (n.querySelector("pubDate")?.textContent || "").replace(/^\w+, /, "").replace(/ \d{2}:\d{2}.*$/, ""),
      })).filter((i) => i.title);
      if (!parsed.length) throw new Error("empty");
      setItems(parsed);
      setState(`Live RSS · updated ${new Date().toLocaleString("en-GB", { timeZone: "Asia/Tokyo" })} JST · refreshes daily from Peach news & press releases`);
    } catch {
      setState("Showing seeded Peach headlines · live RSS file not reachable from this copy yet");
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  return (
    <div>
      <p className="touring-feed-state">{state}</p>
      <ul className="touring-feed">
        {items.map((item) => (
          <li key={`${item.date}-${item.title}`}>
            <span>{item.date}</span>
            <a href={item.link} target="_blank" rel="noreferrer">{item.title} ↗</a>
          </li>
        ))}
      </ul>
      <p className="touring-actions">
        <button type="button" className="pill pill--sky" onClick={() => void load()}>Refresh feed</button>
        <a className="pill pill--white" href="../../peach-feed.xml">Subscribe · RSS</a>
      </p>
    </div>
  );
}
