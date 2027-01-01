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
  return (
    <section className="hotlinks" aria-label="Hot Links secret members catalogue">
      <div className="hl-hearts" aria-hidden="true">{["💖","✨","💗","🩶","💜","✨","💖","💙","💗","✨","🩷","💜","💫","💖","⭐","💗","✨","🩶","💜","💙","✨","🩷","💖","💫","💗","✨","⭐","💜"].map((h,i)=>(<span key={i} className={`hl-heart hl-heart-${i%12}`}>{h}</span>))}</div>
      <div className="hl-shell">
        <p className="hl-eyebrow">CYBERZONE &rsquo;99 · HOT LINKS · KOVA MEMBERS ONLY · 20+</p>
        <h1 className="hl-title">🔥 Hot Links</h1>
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
              confirmed by the desk before any exchange; nothing is sold on this page.</p>
            <div className="hl-grid">
              {HOT_LINKS.map((item) => (
                <article key={item.slug} className="hl-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={assetPath(item.image)} alt={item.alt} loading="lazy" decoding="async" />
                  <p className="hl-lane">{item.lane}</p>
                  <h2>{item.name}</h2>
                  <p>{item.note}</p>
                  <p className="hl-baubles">{item.baubles} {item.baubles === 1 ? "bauble" : "baubles"}</p>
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
