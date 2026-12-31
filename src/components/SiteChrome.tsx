"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";


function activeArea(pathname: string) {
  if (pathname === "/") return "shop";
  if (pathname.startsWith("/aero")) return "aero";
  return "kova";
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const active = activeArea(pathname);
  const isKova = active === "kova";
  const [wishCount,setWishCount]=useState(0);
  useEffect(()=>{const read=()=>{try{setWishCount(JSON.parse(localStorage.getItem("kova-wishlist")||"[]").length)}catch{}};read();window.addEventListener("kova-wishlist",read);return()=>window.removeEventListener("kova-wishlist",read)},[]);

  return (
    <>
      <div className="switcher-wrap">
        <nav className="segment-switcher" aria-label="Aero and Kova areas">
          <Link href="/" className={active === "shop" ? "segment segment--shop active" : "segment segment--shop"} aria-current={active === "shop" ? "page" : undefined}>
            <span className="segment-title">◆ Gallery Index</span>
            <span className="segment-note">Public · browse + react</span>
          </Link>
          <Link href="/aero" className={active === "aero" ? "segment segment--aero active" : "segment segment--aero"} aria-current={active === "aero" ? "page" : undefined}>
            <span className="segment-title">Aero</span>
            <span className="segment-note">Free login · Stage 1 0%</span>
          </Link>
          <Link href="/kova" className={active === "kova" ? "segment segment--kova active" : "segment segment--kova"} aria-current={active === "kova" ? "page" : undefined}>
            <span className="segment-title">✦ Kova</span>
            <span className="segment-note">Paid membership</span>
          </Link>
        </nav>
      </div>
      <main id="top">{children}</main>
      {isKova ? <KovaFooter /> : <ShopFooter />}
      <nav className="bottom-bar" aria-label="Gallery quick navigation">
        <Link href="/" className={pathname==="/"?"active":""}><span>◆</span>Gallery Index</Link>
        <Link href="/#wish-gallery"><span>♥</span>Wishlist{wishCount?` ${wishCount}`:""}</Link>
        <Link href="/#comments"><span>◐</span>Comments</Link>
        <Link href="/join"><span>✦</span>Profile</Link>
        <Link href="/#shelves"><span>☰</span>Menu</Link>
      </nav>
    </>
  );
}

function ShopFooter() {
  return (
    <footer className="site-map-footer">
      <div className="footer-grid">
        <section>
          <p className="footer-brand">◆ Gallery Index</p>
          <h2>Catalogue</h2>
          <Link href="/#apple">Apple</Link>
          <Link href="/#stream-gear">Stream Gear</Link>
          <Link href="/#jewelry">Jewelry</Link>
          <Link href="/#teahouse-tea">Teahouse Tea</Link><Link href="/#louis-vuitton">Louis Vuitton</Link><Link href="/#mens-formal">Men’s Formal</Link><Link href="/#yachts">Yachts</Link><Link href="/#wish-gallery">Wish Gallery</Link><Link href="/#urban-merch">Urban merch keepers</Link>
        </section>
        <section>
          <p className="footer-brand footer-brand--sky">Aero</p>
          <h2>Opening soon</h2>
          <Link href="/aero">Stage 1 · Aero preview</Link>
          <span>¥0 of ¥50,000 raised</span>
          <span>Tokyo first · no paid bookings yet</span>
        </section>
        <section>
          <p className="footer-brand footer-brand--gold">✦ KovΛ</p>
          <h2>Members</h2>
          <Link href="/join">Join / recruiting</Link>
          <Link href="/blog">Blog + vlogs</Link>
          <Link href="/zine">The Zine</Link>
          <Link href="/register">Become a member</Link>
          <Link href="/login">Log in</Link>
          <Link href="/kova">Kova page</Link><Link href="/tea">Teahouse Tea</Link><Link href="/vitrine">Service Vitrine</Link><span>Work in progress · fully operational March 2027</span>
          <a href="https://aero-kova.stores.jp/" target="_blank" rel="noreferrer">Temporary sales site ↗</a><Link href="/support">Customer service / resolution</Link>
          <span>Community fund · pledge threshold set by the desk</span>
        </section>
      </div>
      <div className="footer-bottom">
        <span>Aero &amp; Kova · Gallery Index public · Aero free login · Kova paid membership</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

function KovaFooter() {
  return (
    <footer className="site-map-footer site-map-footer--kova">
      <div className="footer-grid">
        <section>
          <p className="footer-brand footer-brand--gold">✦ KovΛ</p>
          <h2>Kova</h2>
          <Link href="/kova#overview">Overview</Link>
          <Link href="/kova#members">Members</Link>
          <Link href="/kova#member-settings">Member settings</Link>
          <Link href="/register">Register member</Link>
          <Link href="/login">Log in</Link>
        </section>
        <section>
          <p className="footer-eyebrow">Earn &amp; work</p>
          <h2>Contribute</h2>
          <Link href="/kova#contributions">Contributions</Link>
          <Link href="/kova#services-work">Services &amp; Work</Link>
          <Link href="/vitrine">◇ Service Vitrine</Link>
          <Link href="/kova#directory">Kova directory</Link>
        </section>
        <section>
          <p className="footer-eyebrow">Points &amp; prizes</p>
          <h2>Exchange</h2>
          <Link href="/kova#prize-pool">Prize Pool</Link>
          <Link href="/kova#redemptions">Redemptions</Link>
          <Link href="/kova#points-ledger">Points Ledger</Link><Link href="/support">Customer service / resolution</Link>
          <Link href="/">◆ Gallery Index →</Link>
          <Link href="/aero">Aero →</Link>
        </section>
      </div>
      <p className="footer-directory">
        Directory: Kova overview, members, member settings, contributions, services and work,
        the Service Vitrine, prize pool, redemptions and points ledger sit behind the members
        gate. The Gallery Index remains public, Aero remains behind its staged fundraising
        ladder, and member records are never shown in the public catalogue.
      </p>
      <div className="footer-bottom">
        <span>KovΛ · members only</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
