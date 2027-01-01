"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { RECIPES } from "@/lib/recipes";
import { assetPath } from "@/lib/site";

/* CYBERZONE '99 — the Retro rabbit hole (Allen, 2027-01-01).
   Full Zine recipes with appetizing photos live here so The Zine keeps
   its dot-matrix immersion. Chill mode is the default: no strobe, no
   scanline flicker; MAX 90s is opt-in only and still respects
   prefers-reduced-motion. Counts are real: subscribers 00, the visit
   counter counts this browser only, guestbook entries stay in this
   browser session until the March moderated guestbook. */
const TABS = [
  { id: "home", label: "🏠 Home" },
  { id: "recipes", label: "🍜 Full Recipes" },
  { id: "links", label: "🌐 Cool Links" },
  { id: "guestbook", label: "📝 Guestbook" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function RetroZone() {
  const [chill, setChill] = useState(true);
  const [tab, setTab] = useState<TabId>("recipes");
  const [visits, setVisits] = useState(0);
  const [toast, setToast] = useState("");
  const [entries, setEntries] = useState<{ name: string; msg: string }[]>([]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    try {
      const n = Number(localStorage.getItem("cyberzone99-browser-visits") || "0") + 1;
      localStorage.setItem("cyberzone99-browser-visits", String(n));
      setVisits(n);
    } catch { setVisits(1); }
    if (window.location.hash) setTab("recipes");
  }, []);

  const showToast = (m: string) => { setToast(m); setTimeout(() => setToast(""), 4000); };
  const copyRecipe = async (r: (typeof RECIPES)[number]) => {
    const text = `${r.name}\n${r.blurb}\n\nIngredients:\n${r.ingredients.map((i) => `- ${i}`).join("\n")}\n\nSteps:\n${r.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`;
    try { await navigator.clipboard.writeText(text); setCopied(r.id); showToast("RECIPE COPIED TO CLIPBOARD ★"); }
    catch { showToast("COPY FAILED — SELECT THE TEXT MANUALLY"); }
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <section className={`retro99${chill ? " chill" : " max90"}`} aria-label="Cyberzone 99 retro rabbit hole">
      <div className="r-marquee" aria-hidden="true"><span>
        ★ WELCOME TO CYBERZONE &rsquo;99!! ★ FULL ZINE RECIPES WITH PHOTOS ★ CHILL MODE BY DEFAULT ★ SIGN THE GUESTBOOK BEFORE U LOG OFF ★ BEST VIEWED AT ANY SIZE, HONESTLY ★
      </span></div>
      <div className="r-shell">
        <div className="r-window">
          <div className="r-titlebar"><span>🌐 CYBERZONE &rsquo;99 — Aero &amp; Kova Retro Rabbit Hole</span><span aria-hidden="true">_ □ ×</span></div>
          <div className="r-menubar" aria-hidden="true"><span>File</span><span>Edit</span><span>View</span><span>Go</span><span>Help</span><span className="r-menubar-right">56K BPS [CONNECTED]</span></div>
          <div className="r-canvas">
            <div className="r-controls">
              <button type="button" className="r-btn" aria-pressed={!chill}
                onClick={() => { setChill(!chill); showToast(chill ? "MAX 90s ENGAGED (reduced-motion still respected)" : "CHILL MODE ON — strobe off"); }}>
                {chill ? "⚡ MAX 90s STROBE: OFF" : "😎 CHILL MODE: ON"}
              </button>
              <span className="r-live">● LIVE</span>
              <span>SUBSCRIBERS: 00 · THIS BROWSER VISITS: {String(visits).padStart(6, "0")}</span>
            </div>

            <header className="r-hero">
              <p className="r-badges"><span>★ NEW! ★</span><span>🔥 HOT SITE 🔥</span><span>FULL RECIPES + PHOTOS</span></p>
              <h1 className="r-title">CYBERZONE &rsquo;99</h1>
              <p className="r-sub">~*~ The Retro Rabbit Hole: full Zine recipes, appetizing photos, zero dot-matrix broken ~*~</p>
              <p>The Zine stays calm e-ink; the full recipe cards — ingredients, steps and a photo worth
                cooking from — live down here. Pescatarian, vegan and vegetarian house table, originals in our own words.</p>
              <p className="r-gifs" aria-hidden="true">
                <img src="../catalogue/gif-cd.gif" alt="" /><img src="../catalogue/gif-email.gif" alt="" />
                <img src="../catalogue/gif-rotating-computer.gif" alt="" /><img src="../catalogue/gif-globe.gif" alt="" />
                <img src="../catalogue/gif-computer.gif" alt="" /><img src="../catalogue/gif-ufo.gif" alt="" />
              </p>
              <div className="r-construction" aria-hidden="true" />
            </header>

            <nav className="r-tabs" aria-label="Cyberzone sections">
              {TABS.map((t) => (
                <button key={t.id} type="button" className={`r-btn${tab === t.id ? " r-btn-active" : ""}`}
                  aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>
              ))}
            </nav>

            {toast && <div className="r-toast" role="status">{toast}<button type="button" className="r-btn" onClick={() => setToast("")}>OK</button></div>}

            <div className="r-layout">
              <div className="r-main">
                {tab === "home" && (
                  <div className="r-panel">
                    <h2>⚡ WELCOME, NETIZEN!!</h2>
                    <p>You followed the link out of The Zine and fell down the rabbit hole. Down here the
                      recipes wear their full colours: Indonesian, Cambodian, seitan and pescatarian lanes,
                      plus the Napoli archive plates.</p>
                    <button type="button" className="r-btn" onClick={() => setTab("recipes")}>▶ OPEN THE FULL RECIPES</button>
                    <p><Link href="/zine">← Back to The Zine (dot-matrix calm)</Link> · <Link href="/library">Cookbook shelf</Link></p>
                  </div>
                )}
                {tab === "recipes" && (
                  <div className="r-recipes">
                    {RECIPES.map((r) => (
                      <article key={r.id} id={r.slug} className="r-recipe">
                        <div className="r-recipe-head"><span>{r.tag}</span><span>{r.serves}</span></div>
                        <h2>{r.name}</h2>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={assetPath(r.image)} alt={r.imageAlt} loading="lazy" decoding="async" />
                        <p className="r-credit">Photo found online via image search — source:{" "}
                          <a href={r.creditUrl} target="_blank" rel="noreferrer">{r.creditName} ↗</a></p>
                        <p>{r.blurb}</p>
                        <h3>Ingredients</h3>
                        <ul>{r.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
                        <h3>Steps</h3>
                        <ol>{r.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                        <button type="button" className="r-btn" onClick={() => void copyRecipe(r)}>
                          {copied === r.id ? "COPIED ✓" : "COPY FULL RECIPE"}
                        </button>
                      </article>
                    ))}
                  </div>
                )}
                {tab === "links" && (
                  <div className="r-panel">
                    <h2>🌐 COOL LINKS &amp; WEB RING</h2>
                    <ul>
                      <li><Link href="/retro/hot-links">🔥 Hot Links — secret members-only catalogue (Kova members, 20+)</Link></li>
                      <li><Link href="/retro/weird-world">🌀 Weird World — high-level science down the rabbit hole (flashy, tacky, psychedelic)</Link></li>
                      <li><Link href="/retro/sector-09">🗄️ Sector-09 — FOIA vault, mysteries, stranger science, agencies to watch (deepest, tackiest)</Link></li>
                      <li><Link href="/zine">★ The Zine — LINE 04 Napoli Archive</Link></li>
                      <li><Link href="/library">★ Library — Indonesian / Cambodian / seitan / pescatarian cookbook shelf</Link></li>
                      <li><Link href="/">★ Gallery Index — back to the catalogue</Link></li>
                    </ul>
                    <p>Free photo-backed hubs: Vegan Punks and PisangSusu.com (Indonesian), Messy Vegan Cook
                      and Vegan Food Quest (Khmer), Yup, It&rsquo;s Vegan and Elephantastic Vegan (seitan).</p>
                    <p className="r-webring">:: MEMBER OF THE AERO &amp; KOVA WEBRING :: [ &lt;&lt; Prev ] [ Random ] [ Next &gt;&gt; ]</p>
                  </div>
                )}
                {tab === "guestbook" && (
                  <div className="r-panel">
                    <h2>📝 SIGN THE GUESTBOOK!!</h2>
                    <p>Honest fine print: entries stay in this browser session only — nothing is published
                      or stored until the March moderated guestbook.</p>
                    <form onSubmit={(e) => { e.preventDefault(); if (!name.trim() || !msg.trim()) return;
                      setEntries([{ name: name.trim(), msg: msg.trim() }, ...entries]); setName(""); setMsg("");
                      showToast("SIGNAL LOGGED (this browser only) ★"); }}>
                      <label>Your handle<input value={name} maxLength={28} required onChange={(e) => setName(e.target.value)} placeholder="CyberSurfer99" /></label>
                      <label>Radical message<textarea value={msg} maxLength={200} required rows={3} onChange={(e) => setMsg(e.target.value)} placeholder="Cooked the nasi goreng, 10/10" /></label>
                      <button type="submit" className="r-btn">🚀 Sign Guestbook!</button>
                    </form>
                    {entries.length === 0
                      ? <p>No entries yet this session — be the first, netizen.</p>
                      : entries.map((e, i) => <div key={i} className="r-entry"><strong>{e.name}</strong><p>{e.msg}</p></div>)}
                  </div>
                )}
              </div>
              <aside className="r-side">
                <div className="r-box">
                  <h3>JOIN THE CYBER LIST!</h3>
                  <p>Newsletter dispatch starts with the March live stack. Subscribers so far: <strong>00</strong> — no invented numbers down this hole.</p>
                  <Link className="r-btn" href="/zine">READ THE ZINE FIRST</Link>
                </div>
                <div className="r-box">
                  <h3>VISITOR COUNTER</h3>
                  <p className="r-counter" aria-label={`${visits} visits from this browser`}>
                    {String(visits).padStart(6, "0").split("").map((d, i) => <span key={i}>{d}</span>)}
                  </p>
                  <p>Counts this browser only. Real numbers or none.</p>
                </div>
                <div className="r-box r-badges-wall" aria-hidden="true">
                  <span>NETSCAPE NOW! 4.0</span><span>MADE WITH NOTEPAD</span><span>GEOCITIES NEIGHBOR</span><span>ANY SIZE OPTIMIZED</span>
                </div>
                <div className="r-box">
                  <p>🚧 UNDER CONSTRUCTION 🚧</p>
                  <p>Always adding recipes. Work in progress, fully operational March 2027.</p>
                </div>
              </aside>
            </div>
            <footer className="r-footer">© 1999–2027 CYBERZONE &rsquo;99 · AERO &amp; KOVA · SEE U IN CYBERSPACE!</footer>
          </div>
          <div className="r-statusbar"><span>Document: Done</span><span>Chill by default</span><span>🔒 CyberZone Online</span></div>
        </div>
      </div>
    </section>
  );
}
