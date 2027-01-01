"use client";
import { useState } from "react";

/* Lil' PC Shop inside Weird World (Allen, 2027-01-02): tiny-PC shelf
   with the retro bag/checkout preview pattern. Baubles-only public;
   supplier names, yen and stock stay desk-side. In-browser preview
   only until the March live stack. */
const ITEMS = [
  { slug: "m90q-gen6-jp", icon: "🖥️", img: "../../catalogue/lil-pc-m90q.webp", lane: "TINY PC · JP DOMESTIC", name: "ThinkCentre M90q Tiny Gen 6 — JP (13ACCTO1WWJP4)", baubles: 16,
    note: "Lenovo Japan direct build: easy local warranty, 100V-ready slim-tip power brick, RAM and SSD customizable before checkout. The Japan-first pick." },
  { slug: "m90q-gen6-us", icon: "🇺🇸", img: "../../catalogue/lil-pc-m90q.webp", lane: "TINY PC · US SKU", name: "ThinkCentre M90q Tiny Gen 6 — US (13AC001TUS)", baubles: null,
    note: "Pre-built with Intel Core Ultra 5 235, 1× 32GB DDR5 and 512GB NVMe SSD. Better for US buyers — import markups make it overpriced for Japan delivery. Baubles to confirm with the desk." },
  { slug: "aoqhir-riser", icon: "🔌", img: "../../catalogue/lil-pc-riser.webp", lane: "GPU KIT · RISER", name: "AoQhir PCIe Riser Adapter Board", baubles: 1,
    note: "Domestic alternative to eBay riser listings, variants for Tiny5 (M720q/M920q), Tiny6 (M90q Gen 1/2) and Tiny8 (M90q Gen 3/P360). Adding a GPU to a Gen 6? You need riser 5C50W32107 — desk confirms exact fit for your generation before exchange." },
  { slug: "lenovo-230w", icon: "⚡", img: "../../catalogue/lil-pc-adapter.webp", lane: "GPU KIT · POWER", name: "Lenovo ThinkPad 230W Slim AC Adapter", baubles: 1,
    note: "Slim-tip 230W brick, constant stock on Lenovo Japan's official store with free shipping. The dependable replacement for stock 65W/90W bricks when a GPU goes in." },
  { slug: "rtx-a1000", icon: "🧠", img: "../../catalogue/lil-pc-a1000.webp", lane: "GPU KIT · WORKSTATION", name: "NVIDIA RTX A1000 8GB GDDR6 Low Profile", baubles: 12,
    note: "Single-slot low-profile workstation card, 50W, PCIe 4.0 x8, 4× mini DisplayPort 1.4a. Trusted domestic route found: major Japanese retailer listing with Japan warranty channels, desk confirms stock (some listings are backorder) and exact baubles before exchange. The CAD/AI pick over the gaming card." },
  { slug: "yeston-3050", icon: "🎮", img: "../../catalogue/lil-pc-yeston.webp", lane: "GPU KIT · GRAPHICS", name: "Yeston GeForce RTX 3050 6GB GDDR6 Low Profile", baubles: 6,
    note: "Single-slot low-profile card that ships domestically with free delivery — the easiest GPU to keep ordering consistently. RTX A1000 8GB below is the workstation alternative." },
  { slug: "gpd-win-mini-hx370", icon: "🎮", img: "../../catalogue/lil-pc-gpd-hx370.webp", lane: "HANDHELD · DOMESTIC GENUINE", name: "GPD WIN Mini 2025 — Ryzen AI 9 HX 370 ブラック 32GB/2TB", baubles: 31,
    note: "7-inch 1920×1080 120Hz clamshell UMPC, about 555g, Radeon 890M, TDP up to 35W, Windows 11. Domestic genuine package with 1-year warranty route; desk confirms stock and exact baubles before exchange." },
  { slug: "gpd-win-mini-8840u", icon: "🕹️", img: "../../catalogue/lil-pc-gpd-8840u.webp", lane: "HANDHELD · DOMESTIC GENUINE", name: "GPD WIN Mini 2025 — Ryzen 7 8840U ブラック 16GB/1TB", baubles: 21,
    note: "Same 7-inch 120Hz clamshell body, Radeon 780M, about 555g. The value pick of the pair; domestic genuine package, desk confirms stock and exact baubles before exchange." },
  { slug: "gpd-win-mini-grip", icon: "✋", img: "../../catalogue/lil-pc-gpd-grip.webp", lane: "HANDHELD · ACCESSORY", name: "GPD WIN Mini 2025 専用グリップ", baubles: 1,
    note: "Dedicated quick-release gaming grip handle for the WIN Mini 2025 — long sessions without claw hands. Desk confirms fit and stock before exchange." },
] as const;

export default function WeirdPcShop() {
  const [bag, setBag] = useState<Record<string, number>>({});
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [checkout, setCheckout] = useState<{ name: string; note: string } | null>(null);
  const bagItems = ITEMS.filter((i) => (bag[i.slug] ?? 0) > 0);
  const bagCount = bagItems.reduce((n, i) => n + (bag[i.slug] ?? 0), 0);
  const bagTotal = bagItems.reduce((n, i) => n + (bag[i.slug] ?? 0) * (i.baubles ?? 0), 0);
  const hasTbc = bagItems.some((i) => i.baubles === null);
  const add = (slug: string, name: string) => {
    setBag((b) => ({ ...b, [slug]: (b[slug] ?? 0) + 1 }));
    setCheckout(null);
    setToast(`🌀 ${name} added to your bag`);
  };
  const setQty = (slug: string, qty: number) => setBag((b) => ({ ...b, [slug]: Math.max(0, qty) }));
  return (
    <section className="ww-shop" aria-label="Lil PC Shop tiny computer shelf">
      <h2 className="ww-shop-title">💾 LIL&rsquo; PC SHOP 💾</h2>
      <p className="ww-shop-sub">Tiny PCs and the GPU kit to make them weirdly powerful. Baubles-only,
        provisional — the desk confirms configuration, compatibility and exact baubles before any
        exchange. Checkout logs a preview request in this browser only; no order or payment is
        taken until the March live stack.</p>
      <p className="ww-shop-warn">⚠️ GPU REMINDER: adding a graphics card needs the riser card
        (5C50W32107 for Gen 6), a 230W slim-tip adapter, and a single-slot low-profile card
        (RTX 3050 6GB LP or RTX A1000 8GB).</p>
      <div className="ww-bagbar">
        <span>🛍️ SHOPPING BAG · {bagCount} {bagCount === 1 ? "item" : "items"} · {bagTotal} {bagTotal === 1 ? "bauble" : "baubles"}{hasTbc ? " + TBC" : ""}</span>
        <button type="button" className="ww-btn" onClick={() => setBagOpen((o) => !o)} aria-expanded={bagOpen}>
          {bagOpen ? "✕ Close bag" : "🛒 View bag / checkout"}
        </button>
      </div>
      {toast ? <p className="ww-toast" role="status">{toast}</p> : null}
      {bagOpen ? (
        <section className="ww-checkout" aria-label="Lil PC Shop bag and checkout">
          <h3>🌀 Your bag</h3>
          {bagItems.length === 0 ? <p>Your bag is empty. Tap ADD TO BAG on any card.</p> : (
            <>
              <ul className="ww-baglist">
                {bagItems.map((item) => (
                  <li key={item.slug}>
                    <span className="ww-bagname">{item.icon} {item.name}</span>
                    <span className="ww-qty">
                      <button type="button" aria-label={`One less ${item.name}`} onClick={() => setQty(item.slug, (bag[item.slug] ?? 0) - 1)}>−</button>
                      <strong>{bag[item.slug]}</strong>
                      <button type="button" aria-label={`One more ${item.name}`} onClick={() => setQty(item.slug, (bag[item.slug] ?? 0) + 1)}>+</button>
                    </span>
                    <span>{item.baubles === null ? "baubles TBC" : `${(bag[item.slug] ?? 0) * item.baubles} ${(bag[item.slug] ?? 0) * item.baubles === 1 ? "bauble" : "baubles"}`}</span>
                    <button type="button" className="ww-remove" onClick={() => setQty(item.slug, 0)}>Remove</button>
                  </li>
                ))}
              </ul>
              <p className="ww-total">TOTAL · {bagTotal} {bagTotal === 1 ? "bauble" : "baubles"}{hasTbc ? " + TBC item" : ""} <span>(provisional — desk confirms build, fit and exact baubles)</span></p>
              {checkout ? (
                <div className="ww-ticket" role="status">
                  <h3>★ REQUEST LOGGED (PREVIEW) ★</h3>
                  <p>{checkout.name}, your {bagCount}-item bag ({bagTotal} baubles{hasTbc ? " + TBC" : ""}) is logged in this browser session only. No order, payment or exchange has been taken — the desk confirms everything when the March live stack opens.</p>
                  {checkout.note ? <p>Build notes for the desk: {checkout.note}</p> : null}
                  <button type="button" className="ww-btn" onClick={() => { setBag({}); setCheckout(null); setToast("Bag cleared — happy tinkering 🌀"); }}>Clear bag &amp; keep browsing</button>
                </div>
              ) : (
                <form className="ww-form" onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  setCheckout({ name: String(fd.get("member") || "Member"), note: String(fd.get("note") || "") });
                }}>
                  <h3>Retro checkout</h3>
                  <label>Member name / handle
                    <input name="member" required autoComplete="nickname" placeholder="Your Kova name" />
                  </label>
                  <label>Build notes for the desk
                    <textarea name="note" rows={3} placeholder="RAM / SSD choices, GPU plans, your Tiny generation…" />
                  </label>
                  <p className="ww-note">Baubles exchange only — never yen, never card payment here. The desk confirms configuration, riser fit and baubles before any exchange.</p>
                  <button type="submit" className="ww-btn ww-checkout-btn">★ CHECKOUT · {bagTotal} {bagTotal === 1 ? "bauble" : "baubles"}{hasTbc ? " + TBC" : ""} ★</button>
                </form>
              )}
            </>
          )}
        </section>
      ) : null}
      <div className="ww-grid">
        {ITEMS.map((item) => (
          <article key={item.slug} className="ww-card ww-shop-card">
            <p className="ww-tag">★ {item.lane} ★</p>
            <img className="ww-shop-img" src={item.img} alt={`${item.name} product photo`} loading="lazy" />
            <h3>{item.name}</h3>
            <p>{item.note}</p>
            <p className="ww-baubles">{item.baubles === null ? "Baubles to confirm" : `${item.baubles} ${item.baubles === 1 ? "bauble" : "baubles"}`}</p>
            <button type="button" className="ww-btn ww-add" onClick={() => add(item.slug, item.name)}>
              🌀 ADD TO BAG{(bag[item.slug] ?? 0) > 0 ? ` · ${bag[item.slug]} in bag` : ""}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
