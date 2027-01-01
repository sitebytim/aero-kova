"use client";
import Link from "next/link";
import { useState } from "react";
import { HOT_LINKS } from "@/lib/hot-links";
import { assetPath } from "@/lib/site";

/* Hot Links secret catalogue. Kova members only, 20+. Honest static
   preview: real member login arrives with the March live stack, so this
   gate is an affirmation, not authentication, and no orders are taken.
   Navigated only from the Retro rabbit hole Hot Links link; articles
   may link here. Never in the main menu or Gallery Index. */
export default function HotLinksCatalog() {
  const [entered, setEntered] = useState(false);
  const [bag, setBag] = useState<Record<string, number>>({});
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [checkout, setCheckout] = useState<{ name: string; note: string; discreet: boolean } | null>(null);
  const bagItems = HOT_LINKS.filter((i) => (bag[i.slug] ?? 0) > 0);
  const bagCount = bagItems.reduce((n, i) => n + (bag[i.slug] ?? 0), 0);
  const bagTotal = bagItems.reduce((n, i) => n + (bag[i.slug] ?? 0) * i.baubles, 0);
  const addToBag = (slug: string, name: string) => {
    setBag((b) => ({ ...b, [slug]: (b[slug] ?? 0) + 1 }));
    setCheckout(null);
    setToast(`💖 ${name} added to your bag`);
  };
  const setQty = (slug: string, qty: number) =>
    setBag((b) => ({ ...b, [slug]: Math.max(0, qty) }));
  return (
    <section className="hotlinks" aria-label="Hot Links secret members catalogue">
      <div className="hl-hearts" aria-hidden="true">{["💖","✨","💗","🩶","💜","✨","💖","💙","💗","✨","🩷","💜","💫","💖","⭐","💗","✨","🩶","💜","💙","✨","🩷","💖","💫","💗","✨","⭐","💜"].map((h,i)=>(<span key={i} className={`hl-heart hl-heart-${i%12}`}>{h}</span>))}</div>
      <div className="hl-shell">
        <p className="hl-eyebrow">CYBERZONE &rsquo;99 · HOT LINKS · KOVA MEMBERS ONLY · 20+</p>
        <h1 className="hl-title">🔥 Hot Links</h1>
        <p className="hl-gifs" aria-hidden="true">
          <img src="../../catalogue/gif-spicy.gif" alt="" /><img src="../../catalogue/gif-wee-woman.gif" alt="" />
          <img src="../../catalogue/gif-avatar.gif" alt="" /><img src="../../catalogue/gif-gem.gif" alt="" /><img src="../../catalogue/gif-pastel-hearts.gif" alt="" />
        </p>
        <p className="hl-sub">The ladies&rsquo; special catalogue — lingerie, perfumes, stockings, romance novels, tarot, candles and love-making accessories down the Retro rabbit hole.
          Baubles-only, desk confirms every piece before exchange.</p>
        {!entered ? (
          <div className="hl-gate" role="dialog" aria-labelledby="hl-gate-title">
            <h2 id="hl-gate-title">Members only, 20+</h2>
            <p>Rabbit holes are for Kova members. This static preview gate is an
              affirmation, not a login — real member authentication arrives with
              the March live stack, and no orders are taken here yet.</p>
            <button type="button" className="hl-btn" onClick={() => setEntered(true)}>
              I am 20+ and a Kova member — enter
            </button>
            <p><Link href="/retro">← Back to the Retro rabbit hole</Link> ·{" "}
              <Link href="/join">Not a member yet? Join</Link></p>
          </div>
        ) : (
          <>
            <p className="hl-note">Preview shelf, provisional baubles. Sizes and availability
              confirmed by the desk before any exchange; checkout here logs a preview
              request in this browser only — no order or payment is taken until the
              March live stack.</p>
            <div className="hl-bagbar">
              <span>🛍️ SHOPPING BAG · {bagCount} {bagCount === 1 ? "item" : "items"} · {bagTotal} {bagTotal === 1 ? "bauble" : "baubles"}</span>
              <button type="button" className="hl-btn" onClick={() => setBagOpen((o) => !o)} aria-expanded={bagOpen}>
                {bagOpen ? "✕ Close bag" : "🛒 View bag / checkout"}
              </button>
            </div>
            {toast ? <p className="hl-toast" role="status">{toast}</p> : null}
            {bagOpen ? (
              <section className="hl-checkout" aria-label="Hot Links shopping bag and checkout">
                <h2>💖 Your bag</h2>
                {bagItems.length === 0 ? (
                  <p>Your bag is empty, darling. Tap ADD TO BAG on any card.</p>
                ) : (
                  <>
                    <ul className="hl-baglist">
                      {bagItems.map((item) => (
                        <li key={item.slug}>
                          <span className="hl-bagname">{item.name}</span>
                          <span className="hl-qty">
                            <button type="button" aria-label={`One less ${item.name}`} onClick={() => setQty(item.slug, (bag[item.slug] ?? 0) - 1)}>−</button>
                            <strong>{bag[item.slug]}</strong>
                            <button type="button" aria-label={`One more ${item.name}`} onClick={() => setQty(item.slug, (bag[item.slug] ?? 0) + 1)}>+</button>
                          </span>
                          <span>{(bag[item.slug] ?? 0) * item.baubles} baubles</span>
                          <button type="button" className="hl-remove" onClick={() => setQty(item.slug, 0)}>Remove</button>
                        </li>
                      ))}
                    </ul>
                    <p className="hl-total">TOTAL · {bagTotal} {bagTotal === 1 ? "bauble" : "baubles"} <span>(provisional — desk confirms sizes, availability and exact baubles before exchange)</span></p>
                    {checkout ? (
                      <div className="hl-ticket" role="status">
                        <h3>★ REQUEST LOGGED (PREVIEW) ★</h3>
                        <p>{checkout.name}, your {bagCount}-item bag ({bagTotal} baubles) is logged in this browser session only{checkout.discreet ? ", discreet packaging noted" : ""}. No order, payment or exchange has been taken — the desk confirms everything when the March live stack opens.</p>
                        {checkout.note ? <p>Note for the desk: {checkout.note}</p> : null}
                        <button type="button" className="hl-btn" onClick={() => { setBag({}); setCheckout(null); setToast("Bag cleared — happy browsing 💖"); }}>Clear bag &amp; keep browsing</button>
                      </div>
                    ) : (
                      <form className="hl-form" onSubmit={(e) => {
                        e.preventDefault();
                        const fd = new FormData(e.currentTarget);
                        setCheckout({ name: String(fd.get("member") || "Member"), note: String(fd.get("note") || ""), discreet: fd.get("discreet") === "on" });
                      }}>
                        <h3>Retro checkout</h3>
                        <label>Member name / handle
                          <input name="member" required autoComplete="nickname" placeholder="Your Kova name" />
                        </label>
                        <label>Sizes &amp; notes for the desk
                          <textarea name="note" rows={3} placeholder="Sizes, colours, gift note…" />
                        </label>
                        <label className="hl-check">
                          <input type="checkbox" name="discreet" defaultChecked /> Discreet packaging, please
                        </label>
                        <p className="hl-note">Baubles exchange only — never yen, never card payment here. This preview checkout logs your request in this browser; the desk confirms sizes, availability and baubles before any exchange.</p>
                        <button type="submit" className="hl-btn hl-checkout-btn">★ CHECKOUT · {bagTotal} {bagTotal === 1 ? "bauble" : "baubles"} ★</button>
                      </form>
                    )}
                  </>
                )}
              </section>
            ) : null}
            <div className="hl-grid">
              {HOT_LINKS.map((item) => (
                <article key={item.slug} className="hl-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={assetPath(item.image)} alt={item.alt} loading="lazy" decoding="async" />
                  <p className="hl-lane">{item.lane}</p>
                  <h2>{item.name}</h2>
                  <p>{item.note}</p>
                  <p className="hl-baubles">{item.baubles} {item.baubles === 1 ? "bauble" : "baubles"}</p>
                  <button type="button" className="hl-btn hl-add" onClick={() => addToBag(item.slug, item.name)}>
                    💖 ADD TO BAG{(bag[item.slug] ?? 0) > 0 ? ` · ${bag[item.slug]} in bag` : ""}
                  </button>
                </article>
              ))}
            </div>
            <p className="hl-note"><Link href="/retro">← Back down the rabbit hole</Link> · <Link href="/retro/weird-world">🌀 Deeper: Weird World — high-level science, maximum tacky →</Link></p>
          </>
        )}
      </div>
    </section>
  );
}
