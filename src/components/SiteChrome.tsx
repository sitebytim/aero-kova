"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Emblem } from "./Emblem";

function activeArea(pathname: string) {
  if (pathname.startsWith("/aero")) return "aero";
  if (/^\/(kova|vitrine|login|register)(\/|$)/.test(pathname)) return "kova";
  return "shop";
}

const SHELVES: Array<[string, string, string]> = [
  ["Fundraising", "/#fundraising", "#8ecae6"],
  ["Teahouse Tea", "/tea", "#a7c796"],
  ["Service Vitrine", "/vitrine", "#e9c46a"],
  ["Apple", "/#apple", "#dfe8f5"],
  ["Louis Vuitton", "/#louis-vuitton", "#e9c46a"],
  ["Jewelry", "/#jewelry", "#f2c6de"],
  ["Accessories", "/#accessories", "#c4b5fd"],
  ["Men’s Formal", "/#mens-formal", "#a5b4fc"],
  ["Women’s Most Requested", "/#womens-most-requested", "#fda4af"],
  ["Men’s Most Requested", "/#mens-most-requested", "#93c5fd"],
  ["Tokyo Brands", "/#tokyo-brands", "#fca5a5"],
  ["Okayama Brands", "/#okayama-brands", "#a7c796"],
  ["Tech", "/#tech", "#8ecae6"],
  ["Stream Gear", "/#stream-gear", "#67e8f9"],
  ["Media Equipment", "/#media-equipment", "#fbbf24"],
  ["Supermarket · shelf-stable", "/#supermarket", "#86efac"],
  ["Yachts", "/#yachts", "#7dd3fc"],
  ["Wish Gallery", "/#wish-gallery", "#ff7aa8"],
  ["Popularity", "/#popularity", "#fbbf24"],
  ["Urban merch keepers", "/#urban-merch", "#e9c46a"],
];
const SITE_LINKS: Array<[string, string]> = [
  ["Gallery Index", "/"],
  ["Aero touring", "/aero/touring"],
  ["Blog + vlogs", "/blog"],
  ["The Zine", "/zine"],
  ["Join / recruiting", "/join"],
  ["Customer service", "/support"],
  ["Log in", "/login"],
];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const active = activeArea(pathname);
  const isKova = active === "kova";
  const [wishCount,setWishCount]=useState(0);
  const [menuOpen,setMenuOpen]=useState(false);
  const [hash,setHash]=useState("");
  useEffect(()=>{const read=()=>setHash(window.location.hash);read();window.addEventListener("hashchange",read);return()=>window.removeEventListener("hashchange",read)},[]);
  useEffect(()=>{const read=()=>{try{setWishCount(JSON.parse(localStorage.getItem("kova-wishlist")||"[]").length)}catch{}};read();window.addEventListener("kova-wishlist",read);return()=>window.removeEventListener("kova-wishlist",read)},[]);
  useEffect(()=>{setMenuOpen(false)},[pathname]);
  useEffect(()=>{
    if(!menuOpen) return;
    const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenuOpen(false)};
    document.addEventListener("keydown",onKey);
    document.body.style.overflow="hidden";
    return()=>{document.removeEventListener("keydown",onKey);document.body.style.overflow=""};
  },[menuOpen]);
  const onHome = pathname === "/";
  const wishActive = onHome && hash === "#wish-gallery";
  const commentsActive = onHome && hash === "#comments";
  const galleryActive = onHome && !wishActive && !commentsActive;
  const profileActive = /^\/(join|login|register)$/.test(pathname);

  return (
    <>
      <div className="switcher-wrap">
        <div className="top-nav">
          <Link href="/" className="top-brand" aria-label="Aero and Kova home"><Emblem size={30} /> Aero &amp; KovΛ</Link>
          <nav className="top-links" aria-label="Site">
            {SITE_LINKS.slice(1,6).map(([label,href])=>(
              <Link key={href} href={href} className={pathname===href?"active":""} aria-current={pathname===href?"page":undefined}>{label}</Link>
            ))}
          </nav>
          <button type="button" className="menu-button" aria-expanded={menuOpen} aria-controls="site-menu" onClick={()=>setMenuOpen(true)}>
            <span aria-hidden="true">☰</span> Menu
          </button>
        </div>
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
      {menuOpen && (
        <div className="menu-backdrop" onClick={()=>setMenuOpen(false)}>
          <aside id="site-menu" className="menu-drawer" aria-label="Site menu" onClick={(e)=>e.stopPropagation()}>
            <div className="menu-head">
              <span className="menu-brand"><Emblem size={30} /> Aero &amp; KovΛ</span>
              <button type="button" className="menu-close" aria-label="Close menu" onClick={()=>setMenuOpen(false)}>✕</button>
            </div>
            <p className="menu-eyebrow">Shelves</p>
            <nav className="menu-shelves" aria-label="Gallery shelves">
              {SHELVES.map(([label,href,colour])=>(
                <Link key={label} href={href} onClick={()=>setMenuOpen(false)}>
                  <span className="menu-dot" style={{background:colour}} aria-hidden="true" />{label}
                </Link>
              ))}
            </nav>
            <p className="menu-eyebrow">Site</p>
            <nav className="menu-site" aria-label="Site pages">
              {SITE_LINKS.map(([label,href])=>(
                <Link key={href} href={href} className={pathname===href?"active":""} aria-current={pathname===href?"page":undefined} onClick={()=>setMenuOpen(false)}>{label}</Link>
              ))}
              <a href="https://aero-kova.stores.jp/" target="_blank" rel="noreferrer">Temporary sales site ↗</a>
            </nav>
            <p className="menu-note">Gallery Index public · Aero free login · Kova paid membership</p>
          </aside>
        </div>
      )}
      <main id="top">{children}</main>
      {isKova ? <KovaFooter /> : <ShopFooter />}
      <nav className="bottom-bar" aria-label="Gallery quick navigation">
        <Link href="/" aria-current={galleryActive?"page":undefined} className={`bottom-item bottom-item--gallery${galleryActive?" active":""}`}><span className="bottom-icon" aria-hidden="true">◆</span><span className="bottom-label">Gallery Index</span></Link>
        <Link href="/#wish-gallery" aria-current={wishActive?"page":undefined} className={`bottom-item bottom-item--wishlist${wishActive?" active":""}`}><span className="bottom-icon" aria-hidden="true">♥</span><span className="bottom-label">Wishlist{wishCount?<span className="wish-badge" aria-label={`${wishCount} saved`}>{wishCount}</span>:null}</span></Link>
        <Link href="/#comments" aria-current={commentsActive?"page":undefined} className={`bottom-item bottom-item--comments${commentsActive?" active":""}`}><span className="bottom-icon" aria-hidden="true">💬</span><span className="bottom-label">Comments</span></Link>
        <Link href="/join" aria-current={profileActive?"page":undefined} className={`bottom-item bottom-item--profile${profileActive?" active":""}`}><span className="bottom-icon" aria-hidden="true">✦</span><span className="bottom-label">Profile</span></Link>
        <button type="button" className={`bottom-item bottom-item--menu${menuOpen?" active":""}`} aria-expanded={menuOpen} aria-controls="site-menu" onClick={()=>setMenuOpen(!menuOpen)}><span className="bottom-icon" aria-hidden="true">{menuOpen?"✕":"☰"}</span><span className="bottom-label">Menu</span></button>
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
          <Link href="/#media-equipment">Media Equipment</Link>
          <Link href="/#jewelry">Jewelry</Link>
          <Link href="/#teahouse-tea">Teahouse Tea</Link><Link href="/#louis-vuitton">Louis Vuitton</Link><Link href="/#mens-formal">Men’s Formal</Link><Link href="/#yachts">Yachts</Link><Link href="/#wish-gallery">Wish Gallery</Link><Link href="/#urban-merch">Urban merch keepers</Link>
        </section>
        <section>
          <p className="footer-brand footer-brand--sky">Aero</p>
          <h2>Opening soon</h2>
          <Link href="/aero">Stage 1 · Aero preview</Link>
          <Link href="/aero/touring">Aero touring · Peach routes</Link>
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
