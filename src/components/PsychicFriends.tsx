"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";

/* Psychic Friends Dispatch (Allen, 2027-01-01) — rabbit hole inside
   Sector-09. Adapted from Allen's supplied 1990s hub: bookshop, podcast
   hub, readings desk and event boards, cross-linked. Honest static
   preview: bag, RSVPs, booking requests and event submissions live in
   this browser session only; no orders, bookings or listings are taken
   until the desk opens them with the March live stack. Podcast episodes
   are real short dispatch cuts (about a minute each) with working audio;
   full-length episodes arrive with the March live stack. Prices are
   provisional lux (1 lux = ¥100), desk confirms. Readings are for
   entertainment and reflection only — never medical, legal or
   financial advice. Counts are real: subscribers 00. */

type Book = { id: string; title: string; author: string; category: string; format: string; lux: number; episodeId: string; episodeNum: string; coverBg: string; glyph: string };
type Episode = { id: string; num: string; title: string; date: string; duration: string; durationSec: number; audio: string; tags: string[]; summary: string; timestamps: string[]; transcript: string; bookIds: string[] };
type Resource = { id: string; title: string; category: string; source: string; sourceUrl: string; detail: string; lux: number; coverBg: string; glyph: string };
type Reader = { id: string; name: string; lane: "live" | "async"; specialty: string; length: string; turnaround: string; lux: number; boundaries: string; bio: string };
type PEvent = { id: string; title: string; dates: string; location: string; org: string; type: string; status: string; official: boolean };

const BOOKS: Book[] = [
  { id: "b1", title: "The Reducing Valve Handbook", author: "C. Broad & Friends", category: "Consciousness & Skepticism", format: "Print", lux: 18, episodeId: "ep14", episodeNum: "14", coverBg: "linear-gradient(135deg,#240046,#ff00ff)", glyph: "🧠" },
  { id: "b2", title: "Stargate & The Giggle Factor", author: "Archive Collective", category: "Field Guides & Lore", format: "PDF", lux: 12, episodeId: "ep13", episodeNum: "13", coverBg: "linear-gradient(135deg,#003566,#00ffff)", glyph: "👁️" },
  { id: "b3", title: "Retro Astral Tarot Deck", author: "Zine Studio 94", category: "Decks & Divination", format: "Print", lux: 28, episodeId: "ep11", episodeNum: "11", coverBg: "linear-gradient(135deg,#3c096c,#ffff00)", glyph: "🃏" },
  { id: "b4", title: "Primary Perception: Plants & Psi", author: "Dr. C. Vance", category: "Consciousness & Skepticism", format: "Audio", lux: 15, episodeId: "ep12", episodeNum: "12", coverBg: "linear-gradient(135deg,#004b23,#00ff66)", glyph: "🌿" },
  { id: "b5", title: "Zine Issue #07: Alien Cults", author: "Dispatch Editors", category: "Back Issues / Zines", format: "Print", lux: 9, episodeId: "ep11", episodeNum: "11", coverBg: "linear-gradient(135deg,#590d22,#ff00ff)", glyph: "🛸" },
  { id: "b6", title: "MUFON Field Investigator Manual", author: "Midwest Research Press", category: "Field Guides & Lore", format: "PDF", lux: 22, episodeId: "ep13", episodeNum: "13", coverBg: "linear-gradient(135deg,#10002b,#00ffff)", glyph: "📡" },
];

/* Resource shelf (Allen, 2027-01-02): Arthur Findlay College shop
   categories — Books, Crystals, Jewellery, CDs, Incense, Oils. AFC
   sells these in-store; online selection redirects to the SNU shop,
   so books are real SNU listings and the rest are real products from
   reputable UK spiritual shops (The Psychic Tree, Sacred Essence,
   HolisticTree, MJ Dobson). Provisional lux ~ seller price, desk
   confirms stock/shipping before anything is sold. No health claims:
   objects for ritual, reflection and gift. */
const RESOURCES: Resource[] = [
  { id: "res-book-1", title: "On the Edge of the Etheric — Arthur Findlay", category: "Books", source: "SNU Shop (AFC online route)", sourceUrl: "https://www.snu.org.uk/shop", detail: "Findlay's classic survival account, £10.50 at SNU.", lux: 21, coverBg: "linear-gradient(135deg,#240046,#00ffff)", glyph: "📖" },
  { id: "res-book-2", title: "Pathway to Mediumship — Jackie Wright", category: "Books", source: "SNU Shop (AFC online route)", sourceUrl: "https://www.snu.org.uk/shop", detail: "Development pathway guide, £10.00 at SNU.", lux: 20, coverBg: "linear-gradient(135deg,#3c096c,#ff00ff)", glyph: "🕯️" },
  { id: "res-crystal-1", title: "Amethyst Rough 'n' Tumble Crystal Pack", category: "Crystals", source: "The Psychic Tree", sourceUrl: "https://www.thepsychictree.co.uk/", detail: "One rough, one polished amethyst in organza bag with guide, £3.99.", lux: 8, coverBg: "linear-gradient(135deg,#5a189a,#c77dff)", glyph: "🔮" },
  { id: "res-crystal-2", title: "Rose Aura Quartz Energy Point", category: "Crystals", source: "The Psychic Tree", sourceUrl: "https://www.thepsychictree.co.uk/", detail: "Polished point for desk or altar shelf, from £8.49.", lux: 17, coverBg: "linear-gradient(135deg,#590d22,#ff8fab)", glyph: "💎" },
  { id: "res-jewel-1", title: "Amethyst Angel Wing Pendant with Chain", category: "Jewellery", source: "The Psychic Tree", sourceUrl: "https://www.thepsychictree.co.uk/", detail: "Carved wing pendant on chain, £8.49.", lux: 17, coverBg: "linear-gradient(135deg,#10002b,#9d4edd)", glyph: "🪽" },
  { id: "res-jewel-2", title: "Amethyst Evil Eye Charm Bracelet", category: "Jewellery", source: "The Psychic Tree", sourceUrl: "https://www.thepsychictree.co.uk/", detail: "Beaded charm bracelet, £6.99.", lux: 14, coverBg: "linear-gradient(135deg,#003566,#00ffff)", glyph: "🧿" },
  { id: "res-cd-1", title: "Meditations for Breaking the Habit — 2 CD Set", category: "CDs", source: "HolisticTree (Hay House)", sourceUrl: "https://holistictree.co.uk/products/meditations-for-breaking-the-habit-of-being-yourself", detail: "Two guided meditation CDs, four-week companion, £16.95.", lux: 34, coverBg: "linear-gradient(135deg,#004b23,#00ff66)", glyph: "💿" },
  { id: "res-cd-2", title: "Meet Your Guardian Angel — Guided Meditation CD", category: "CDs", source: "MJ Dobson", sourceUrl: "https://mjdobson.co.uk/shop/guardian-angels-meditation-free-postage/", detail: "30-minute guided meditation on audio CD, £14.95.", lux: 30, coverBg: "linear-gradient(135deg,#7f4f24,#ffd60a)", glyph: "🎧" },
  { id: "res-incense-1", title: "Satya Nag Champa Incense Sticks 100g", category: "Incense", source: "Sacred Essence", sourceUrl: "https://www.sacredessence.co.uk/sale/satya-incense-m51?page=3", detail: "Original classic Nag Champa, 100g box, £7.48.", lux: 15, coverBg: "linear-gradient(135deg,#370617,#faa307)", glyph: "🪔" },
  { id: "res-incense-2", title: "Satya Frankincense Incense Sticks 15g", category: "Incense", source: "Sacred Essence", sourceUrl: "https://www.sacredessence.co.uk/sale/satya-incense-m51?page=3", detail: "Frankincense sticks for quiet reflection, £1.25.", lux: 3, coverBg: "linear-gradient(135deg,#212529,#adb5bd)", glyph: "🌫️" },
  { id: "res-oil-1", title: "Bergamot Essential Oil 10ml", category: "Oils", source: "The Psychic Tree", sourceUrl: "https://www.thepsychictree.co.uk/", detail: "Single-note diffuser oil, £4.49. Fragrance only.", lux: 9, coverBg: "linear-gradient(135deg,#386641,#a7c957)", glyph: "🍋" },
  { id: "res-oil-2", title: "Sandalwood Essential Oil 10ml", category: "Oils", source: "The Psychic Tree", sourceUrl: "https://www.thepsychictree.co.uk/", detail: "Warm wood diffuser oil, £8.49. Fragrance only.", lux: 17, coverBg: "linear-gradient(135deg,#582f0e,#dda15e)", glyph: "🪵" },
];
const RESOURCE_CATS = ["All", "Books", "Crystals", "Jewellery", "CDs", "Incense", "Oils"];
const SHOP_ITEMS: { id: string; title: string; lux: number }[] = [...BOOKS, ...RESOURCES];

const EPISODES: Episode[] = [
  { id: "ep14", num: "14", title: "Kozyrev's Mirrors & Telepathic Armor", date: "1994-10-31", duration: "1:23", audio: "/audio/psychic-friends/ep14.mp3", durationSec: 83, tags: ["Remote Viewing", "Zine Companion"], summary: "We unpack Siberian aluminum cylinder experiments, Aldous Huxley's \"reducing valve\" theory, and why skepticism might be an evolutionary firewall against telepathic overload.", timestamps: ["00:00 Intro & Zine Dispatch", "08:40 The Reducing Valve Concept", "19:15 Kozyrev's Mirrors in Siberia", "34:10 Listener Q&A"], transcript: "\"If the conscious mind is really a filter designed for survival, then laughing off remote viewing might not be ignorance—it might be armor...\"", bookIds: ["b1"] },
  { id: "ep13", num: "13", title: "The Giggle Factor & Soviet Cranes", date: "1994-10-14", duration: "1:03", audio: "/audio/psychic-friends/ep13.mp3", durationSec: 63, tags: ["Remote Viewing"], summary: "Inside the Stargate Project: how Pat Price described a giant crane at Semipalatinsk, and why intelligence officers joked about being \"found dead next to a psychic.\"", timestamps: ["00:00 Cold Open", "06:20 Operation Semipalatinsk (1974)", "22:00 MUFON Volunteer Training", "33:45 Wrap-Up"], transcript: "\"Even the people signing the checks for remote viewing sessions had a nickname for the embarrassment it caused in Pentagon briefings...\"", bookIds: ["b2", "b6"] },
  { id: "ep12", num: "12", title: "Polygraphed Plants & Jaytee the Dog", date: "1994-09-29", duration: "1:06", audio: "/audio/psychic-friends/ep12.mp3", durationSec: 66, tags: ["Biology & Psi"], summary: "Do plants feel thoughts? We revisit Cleve Backster's 1966 houseplant polygraph test alongside Rupert Sheldrake's videotaped dog anticipation trials.", timestamps: ["00:00 Welcome", "09:10 Cleve Backster & The Dracaena", "24:30 Electroreception in Sharks", "38:00 Jaytee Experiments"], transcript: "\"Nature already runs invisible channels—infrasound, magnetic fields, airborne plant alarms. Where does biology end and psi begin?\"", bookIds: ["b4"] },
  { id: "ep11", num: "11", title: "Prayer Batteries & Retro Tarot", date: "1994-09-12", duration: "1:00", audio: "/audio/psychic-friends/ep11.mp3", durationSec: 60, tags: ["Alien Cults", "Zine Companion"], summary: "From the Aetherius Society's red robes and blue lights to printing our very own 1990s-inspired Tarot deck for Issue #07.", timestamps: ["00:00 Intro", "07:55 Operation Prayer Power", "18:20 Raëlism & 2002 Claims", "29:00 Designing the Deck"], transcript: "\"In 1954 a London cab driver claimed contact with Master Aetherius—and built a surprisingly organized movement around storing spiritual energy...\"", bookIds: ["b3", "b5"] },
];

const READERS: Reader[] = [
  { id: "r1", name: "Nova Starlight", lane: "live", specialty: "Tarot & Intuitive Q&A", length: "45 mins", turnaround: "Real-Time", lux: 45, boundaries: "No medical/legal", bio: "Classic 3-card & Celtic Cross spreads with zero fluff and practical grounding." },
  { id: "r2", name: "Agent K (RV)", lane: "live", specialty: "Remote Viewing Prep & Coaching", length: "60 mins", turnaround: "Real-Time", lux: 60, boundaries: "Target practice only", bio: "Guided coordinate remote viewing drills inspired by 1970s–90s protocol archives." },
  { id: "r3", name: "Celeste 94", lane: "live", specialty: "Natal Astrology & Transits", length: "40 mins", turnaround: "Real-Time", lux: 50, boundaries: "No financial timing", bio: "Retro-styled birth chart walkthroughs focused on creative cycles and timing." },
  { id: "r4", name: "Cassette Oracle", lane: "async", specialty: "Recorded Tarot Audio Tape", length: "20 min MP3", turnaround: "48 Hours", lux: 25, boundaries: "Reflection only", bio: "Receive a private downloadable audio dispatch answering up to 2 focused questions." },
  { id: "r5", name: "Ink & Pendulum", lane: "async", specialty: "Written Zine-Style Spread", length: "2-Page PDF", turnaround: "72 Hours", lux: 20, boundaries: "No third-party spying", bio: "Formatted like a classic mini-zine page with custom notes on your current crossroads." },
  { id: "r6", name: "Echo Resonance", lane: "async", specialty: "Dream Symbol Dispatch", length: "15 min MP3", turnaround: "24–48 Hours", lux: 22, boundaries: "Creative interpretation", bio: "Send up to 3 recurring dreams for symbolic and pop-psychology breakdown." },
];

const EVENTS: PEvent[] = [
  { id: "e1", title: "Midwest Psi & Zine Expo 2027", dates: "May 15–17, 2027", location: "Chicago, IL", org: "Dispatch HQ", type: "Convention", status: "Upcoming", official: true },
  { id: "e2", title: "Indie Readers Alley — Call for Booths", dates: "Jun 20–21, 2027", location: "Seattle, WA", org: "Pacific Fringe Guild", type: "Vendor-Reader Call", status: "Open Booths", official: true },
  { id: "e3", title: "Hotel Room-Share Thread (Expo Weekend)", dates: "May 14–18, 2027", location: "Downtown Chicago", org: "Member @CRT_Vibes", type: "Attendee Meetup", status: "Room-Share", official: false },
  { id: "e4", title: "Late-Night Sheep-Goat Salon", dates: "Every Friday 9PM EST", location: "Online (Voice Chat)", org: "Dispatch Study Circle", type: "Attendee Meetup", status: "Online Salon", official: true },
  { id: "e5", title: "1994 Autumn Remote Viewing Workshop", dates: "Oct 22, 1994", location: "Archive / PDF Notes", org: "Dispatch HQ", type: "Convention", status: "Archived", official: true },
];

const BOOK_CATS = ["All", "Field Guides & Lore", "Decks & Divination", "Consciousness & Skepticism", "Back Issues / Zines"];
const EP_TAGS = ["All", "Remote Viewing", "Alien Cults", "Biology & Psi", "Zine Companion"];
const EVENT_STATUSES = ["All", "Upcoming", "Open Booths", "Room-Share", "Online Salon", "Archived"];
type Tab = "all" | "bookshop" | "resources" | "podcast" | "readings" | "events" | "institutes";
type Institute = { name: string; kind: string; accent: string; blurb: string; links: { label: string; url: string }[] };

/* Institutes directory (Allen, 2027-01-01 additional links). Note kept
   verbatim in spirit: traditional government/academic accreditors do not
   accredit psychic-ability schools — these are established training
   colleges and research-backed centers, linked to their official sites. */
const INSTITUTES: Institute[] = [
  { name: "Arthur Findlay College (UK)", kind: "TRAINING", accent: "cyan",
    blurb: "Over 100 years of spiritual training in mediumship, psychic development, healing, trance, and spirit art, with online and residential courses.",
    links: [{ label: "Home ↗", url: "https://www.arthurfindlaycollege.org/" },
            { label: "Online & Residential Courses ↗", url: "https://www.arthurfindlaycollege.org/courses/" }] },
  { name: "Berkeley Psychic Institute (USA)", kind: "TRAINING", accent: "magenta",
    blurb: "Offering psychic training since 1973, with online meditation, spiritual healing, and clairvoyant training programs.",
    links: [{ label: "Classes & Locations ↗", url: "https://www.berkeleypsychic.com/classes" },
            { label: "Berkeley BPI ↗", url: "https://www.berkeleybpi.com/" }] },
  { name: "Rhine Education Center / Rhine Research Center (USA)", kind: "RESEARCH", accent: "lime",
    blurb: "Structured online courses and certificates of completion in scientific parapsychology, remote viewing, ethics, and consciousness studies.",
    links: [{ label: "Current Courses ↗", url: "https://www.rhineedu.org/index.php/current-courses-at-the-rhine-education-center" },
            { label: "Course Portal ↗", url: "https://moodle.rhine.org/course/index.php" }] },
  { name: "Society for Psychical Research (UK)", kind: "ARCHIVE", accent: "gold",
    blurb: "Research body and online library/archive of psychical research publications, investigations, and recordings.",
    links: [{ label: "Official Site ↗", url: "https://www.spr.ac.uk/" }] },
];

const fmt = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

export default function PsychicFriends() {
  const [tab, setTab] = useState<Tab>("all");
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2800);
  };

  const [bookCat, setBookCat] = useState("All");
  const [resCat, setResCat] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => sum + (SHOP_ITEMS.find((b) => b.id === id)?.lux ?? 0) * qty, 0);
  const addToCart = (id: string) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
    showToast(`Added "${SHOP_ITEMS.find((b) => b.id === id)?.title}" to bag!`);
  };
  const changeQty = (id: string, delta: number) =>
    setCart((c) => { const next = { ...c, [id]: (c[id] ?? 0) + delta }; if (next[id] <= 0) delete next[id]; return next; });

  const [epTag, setEpTag] = useState("All");
  const [openEp, setOpenEp] = useState<string | null>(null);
  const [activeEp, setActiveEp] = useState<Episode>(EPISODES[0]);
  const [playing, setPlaying] = useState(false);
  const [playSec, setPlaySec] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const basePath = (process.env.NEXT_PUBLIC_STATIC_BASE_PATH || "").replace(/\/+$/, "");
  const togglePlay = () => {
    const a = audioRef.current; if (!a) return;
    if (a.paused) { void a.play(); } else { a.pause(); }
  };
  const loadEpisode = (ep: Episode, autoplay: boolean) => {
    setActiveEp(ep); setPlaySec(0);
    requestAnimationFrame(() => {
      const a = audioRef.current; if (!a) return;
      a.load();
      if (autoplay) void a.play();
    });
  };
  const jumpToEpisode = (epId: string) => {
    setTab("podcast"); setEpTag("All"); setOpenEp(epId);
    setTimeout(() => document.getElementById(`pf-ep-${epId}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
  };

  const [lane, setLane] = useState<"live" | "async">("live");
  const [bookingReader, setBookingReader] = useState<Reader | null>(null);
  const [ticket, setTicket] = useState<{ code: string; name: string; format: string; tz: string } | null>(null);

  const [eventStatus, setEventStatus] = useState("All");
  const [rsvps, setRsvps] = useState<Set<string>>(new Set());
  const [pending, setPending] = useState<PEvent[]>([]);
  const [eventFormOpen, setEventFormOpen] = useState(false);

  const resources = useMemo(() => (resCat === "All" ? RESOURCES : RESOURCES.filter((r) => r.category === resCat)), [resCat]);
  const books = useMemo(() => (bookCat === "All" ? BOOKS : BOOKS.filter((b) => b.category === bookCat)), [bookCat]);
  const episodes = useMemo(() => (epTag === "All" ? EPISODES : EPISODES.filter((e) => e.tags.includes(epTag))), [epTag]);
  const readers = READERS.filter((r) => r.lane === lane);
  const events = useMemo(() => (eventStatus === "All" ? EVENTS : EVENTS.filter((e) => e.status === eventStatus)), [eventStatus]);
  const show = (t: Tab) => tab === "all" || tab === t;

  return (
    <section className="pfriends" aria-label="Psychic Friends Dispatch 1990s retro hub">
      <div className="pf-scanlines" aria-hidden="true" />
      <div className="pf-marquee" aria-hidden="true"><span>
        ★ WELCOME TO THE PSYCHIC FRIENDS DISPATCH ★ LATEST DISPATCH: &ldquo;KOZYREV&rsquo;S MIRRORS &amp; TELEPATHIC ARMOR&rdquo; ★
        1990s TELEPATHY EDITION ★ CONVENTIONS &amp; ROOM-SHARES BOARD OPEN ★ NO MEDICAL/LEGAL/FINANCIAL ADVICE ★
        BROWSE THE BOOKSHOP &amp; CROSS-LINKED EPISODES ★
      </span></div>

      <div className="pf-wrap">
        <header className="pf-banner pf-bevel-magenta">
          <div className="pf-banner-top">
            <span className="pf-badge pf-badge-lime pf-blink">★ ONLINE NOW!</span>
            <span className="pf-hub-tag">[ ZINE &amp; ORG COMPANION HUB v2.4 ]</span>
            <button type="button" className="pf-btn pf-btn-gold" onClick={() => setCartOpen(true)}>🛒 BAG ({cartCount})</button>
          </div>
          <h1 className="pf-title">PSYCHIC FRIENDS <span>DISPATCH</span></h1>
          <p className="pf-sub">&gt;&gt; Bookshop • Podcast Hub • Readings Desk • Convention &amp; Event Boards &lt;&lt;</p>
          <p className="pf-counts">SECTOR-09 RABBIT HOLE · KOVA MEMBERS · SUBSCRIBERS: 00 · BOOKS: {BOOKS.length} · RESOURCES: {RESOURCES.length} ·
            EPISODES: {EPISODES.length} · READERS: {READERS.length} · EVENTS: {EVENTS.length} · INSTITUTES: {INSTITUTES.length}</p>
        </header>

        <nav className="pf-tabs" aria-label="Dispatch modules">
          {([["all", "★ OVERVIEW / ALL"], ["bookshop", "📚 BOOKSHOP"], ["resources", "✨ RESOURCES"], ["podcast", "🎙️ PODCAST HUB"], ["readings", "🔮 READINGS DESK"], ["events", "🎪 EVENT BOARDS"], ["institutes", "🏛️ INSTITUTES"]] as [Tab, string][]).map(([t, label]) => (
            <button key={t} type="button" aria-pressed={tab === t}
              className={`pf-btn pf-tab ${tab === t ? "pf-tab-active" : ""}`} onClick={() => setTab(t)}>{label}</button>
          ))}
        </nav>

        {toast && <div className="pf-toast" role="status">{toast}</div>}

        {show("bookshop") && (
          <section className="pf-module pf-bevel-cyan" aria-label="Psychic bookshop">
            <div className="pf-module-head pf-head-cyan">
              <div><h2 className="pf-h2 pf-glow-cyan">📚 PSYCHIC BOOKSHOP</h2>
                <p>Curated lore, field guides, decks, and zine back issues — cross-linked to podcast episodes.
                  Provisional lux, desk confirms before anything is stocked.</p></div>
              <span className="pf-badge pf-badge-magenta pf-blink">HOT!</span>
            </div>
            <div className="pf-filters">
              {BOOK_CATS.map((c) => (
                <button key={c} type="button" aria-pressed={bookCat === c}
                  className={`pf-btn pf-filter pf-filter-cyan ${bookCat === c ? "pf-filter-active-cyan" : ""}`}
                  onClick={() => setBookCat(c)}>{c}</button>
              ))}
            </div>
            <div className="pf-grid pf-grid-3">
              {books.map((book) => (
                <article key={book.id} className="pf-card pf-inset">
                  <div className="pf-cover" style={{ background: book.coverBg }}>
                    <span className="pf-glyph">{book.glyph}</span>
                    <span className="pf-format">{book.format.toUpperCase()}</span>
                  </div>
                  <div className="pf-card-row"><h3>{book.title}</h3><span className="pf-price">{book.lux} lux</span></div>
                  <p className="pf-author">by {book.author}</p>
                  <span className="pf-chip pf-chip-gold">{book.category}</span>
                  <div className="pf-card-foot">
                    <button type="button" className="pf-jump" onClick={() => jumpToEpisode(book.episodeId)}>
                      ↳ Referenced in Ep. #{book.episodeNum} (Jump!)</button>
                    <button type="button" className="pf-btn pf-btn-cyan pf-btn-wide" onClick={() => addToCart(book.id)}>+ ADD TO CART</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {show("resources") && (
          <section className="pf-module pf-bevel-gold" aria-label="Psychic resources shelf">
            <div className="pf-module-head pf-head-gold">
              <div><h2 className="pf-h2 pf-glow-gold">✨ RESOURCE SHELF</h2>
                <p>Books, crystals, jewellery, CDs, incense &amp; oils — the Arthur Findlay College
                  shop categories. AFC sells in-store and routes online orders to the SNU shop;
                  these are real listings from SNU and reputable UK spiritual shops, desk confirms
                  stock before sale. Objects for ritual, reflection &amp; gift — no health claims. 20+.</p></div>
              <span className="pf-badge pf-badge-magenta pf-blink">NEW!</span>
            </div>
            <div className="pf-filters">
              {RESOURCE_CATS.map((c) => (
                <button key={c} type="button" aria-pressed={resCat === c}
                  className={`pf-btn pf-filter pf-filter-gold ${resCat === c ? "pf-filter-active-gold" : ""}`}
                  onClick={() => setResCat(c)}>{c}</button>
              ))}
            </div>
            <div className="pf-grid pf-grid-3">
              {resources.map((item) => (
                <article key={item.id} className="pf-card pf-inset">
                  <div className="pf-cover" style={{ background: item.coverBg }}>
                    <span className="pf-glyph">{item.glyph}</span>
                    <span className="pf-format">{item.category.toUpperCase()}</span>
                  </div>
                  <div className="pf-card-row"><h3>{item.title}</h3><span className="pf-price">{item.lux} lux</span></div>
                  <p className="pf-author">{item.detail}</p>
                  <span className="pf-chip pf-chip-gold">{item.category}</span>
                  <div className="pf-card-foot">
                    <a className="pf-jump" href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                      ↳ Source: {item.source} ↗</a>
                    <button type="button" className="pf-btn pf-btn-gold pf-btn-wide" onClick={() => addToCart(item.id)}>+ ADD TO CART</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {show("podcast") && (
          <section className="pf-module pf-bevel-magenta" aria-label="Podcast hub">
            <div className="pf-module-head pf-head-magenta">
              <div><h2 className="pf-h2 pf-glow-magenta">🎙️ PODCAST HUB</h2>
                <p>Audio dispatches, timestamps, transcripts &amp; direct bookshop shelves.
                  Short dispatch cuts play right here — full-length episodes arrive with the March live stack.</p></div>
              <span className="pf-badge pf-badge-lime pf-blink">LIVE!</span>
            </div>
            <div className="pf-player pf-inset">
              <div className="pf-player-main">
                <div className="pf-player-meta">
                  <span className="pf-badge pf-badge-magenta">LATEST EPISODE</span>
                  <span className="pf-epnum">EP. {activeEp.num}</span>
                  <span className="pf-epdate">• {activeEp.date}</span>
                </div>
                <h3>{activeEp.title}</h3>
                <div className="pf-player-controls">
                  <button type="button" className={`pf-btn ${playing ? "pf-btn-gold" : "pf-btn-lime"}`}
                    onClick={togglePlay}>{playing ? "❚❚ PAUSE" : "▶ PLAY"}</button>
                  <audio ref={audioRef} src={`${basePath}${activeEp.audio}`} preload="metadata"
                    onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
                    onEnded={() => { setPlaying(false); setPlaySec(0); }}
                    onTimeUpdate={(e) => setPlaySec(Math.floor(e.currentTarget.currentTime))} />
                  <div className="pf-scrub">
                    <input type="range" min={0} max={100} aria-label="Episode position (preview)"
                      value={Math.floor((playSec / activeEp.durationSec) * 100)}
                      onChange={(e) => { const sec = Math.floor((Number(e.target.value) / 100) * activeEp.durationSec);
                        setPlaySec(sec); if (audioRef.current) audioRef.current.currentTime = sec; }} />
                    <div className="pf-times"><span>{fmt(playSec)}</span><span>{activeEp.duration}</span></div>
                  </div>
                </div>
              </div>
              <div className={`pf-eq ${playing ? "pf-eq-playing" : ""}`} aria-hidden="true">
                {[12, 24, 16, 32, 20, 28, 12].map((h, i) => <div key={i} className="pf-eq-bar" style={{ height: h }} />)}
              </div>
            </div>
            <div className="pf-filters">
              {EP_TAGS.map((t) => (
                <button key={t} type="button" aria-pressed={epTag === t}
                  className={`pf-btn pf-filter pf-filter-magenta ${epTag === t ? "pf-filter-active-magenta" : ""}`}
                  onClick={() => setEpTag(t)}>{t === "All" ? "All Topics" : t}</button>
              ))}
            </div>
            <div className="pf-episodes">
              {episodes.map((ep) => (
                <article key={ep.id} id={`pf-ep-${ep.id}`} className="pf-card pf-inset pf-ep-card">
                  <div className="pf-ep-head">
                    <div>
                      <div className="pf-player-meta">
                        <span className="pf-badge pf-badge-magenta">EP. {ep.num}</span>
                        <span className="pf-epdate">{ep.date} • {ep.duration}</span>
                        {ep.tags.map((t) => <span key={t} className="pf-chip pf-chip-gold">#{t}</span>)}
                      </div>
                      <h3>{ep.title}</h3>
                    </div>
                    <div className="pf-ep-actions">
                      <button type="button" className="pf-btn pf-btn-lime"
                        onClick={() => { loadEpisode(ep, true); showToast(`Now playing Ep. ${ep.num}!`); }}>▶ PLAY</button>
                      <button type="button" className="pf-btn pf-btn-ghost-magenta" aria-expanded={openEp === ep.id}
                        onClick={() => setOpenEp(openEp === ep.id ? null : ep.id)}>{openEp === ep.id ? "▲ HIDE" : "▼ NOTES"}</button>
                    </div>
                  </div>
                  {openEp === ep.id && (
                    <div className="pf-ep-details">
                      <p>{ep.summary}</p>
                      <div className="pf-grid pf-grid-2">
                        <div className="pf-note-box pf-note-cyan"><h4>FULL-EPISODE CHAPTERS</h4>
                          <ul>{ep.timestamps.map((ts) => <li key={ts}>• {ts}</li>)}</ul></div>
                        <div className="pf-note-box pf-note-gold"><h4>TRANSCRIPT EXCERPT</h4>
                          <p className="pf-transcript">{ep.transcript}</p></div>
                      </div>
                      <div className="pf-ref-box"><h4>📚 REFERENCED IN THIS EPISODE</h4>
                        <div className="pf-filters">
                          {BOOKS.filter((b) => ep.bookIds.includes(b.id)).map((b) => (
                            <button key={b.id} type="button" className="pf-btn pf-btn-cyan" onClick={() => addToCart(b.id)}>
                              + {b.title} ({b.lux} lux)</button>
                          ))}
                        </div></div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {show("readings") && (
          <section className="pf-module pf-bevel-lime" aria-label="Readings desk">
            <div className="pf-module-head pf-head-lime">
              <div><h2 className="pf-h2 pf-glow-lime">🔮 READINGS DESK</h2>
                <p>Transparent modalities, turnaround windows, and clear boundaries before checkout.
                  Preview roster — the desk confirms readers before bookings open. 20+.</p></div>
              <span className="pf-badge pf-badge-gold">VETTED READERS</span>
            </div>
            <div className="pf-filters">
              <button type="button" aria-pressed={lane === "live"}
                className={`pf-btn pf-lane ${lane === "live" ? "pf-btn-lime" : "pf-btn-ghost-lime"}`}
                onClick={() => setLane("live")}>⚡ LIVE SESSIONS</button>
              <button type="button" aria-pressed={lane === "async"}
                className={`pf-btn pf-lane ${lane === "async" ? "pf-btn-lime" : "pf-btn-ghost-lime"}`}
                onClick={() => setLane("async")}>📼 ASYNC / RECORDED READINGS</button>
            </div>
            <div className="pf-grid pf-grid-3">
              {readers.map((r) => (
                <article key={r.id} className="pf-card pf-inset pf-reader">
                  <div className="pf-card-row"><h3 className="pf-reader-name">{r.name}</h3><span className="pf-price">{r.lux} lux</span></div>
                  <p className="pf-specialty">{r.specialty}</p>
                  <p>{r.bio}</p>
                  <div className="pf-chips">
                    <span className="pf-chip pf-chip-lime">⏱ {r.length}</span>
                    <span className="pf-chip pf-chip-cyan">📬 {r.turnaround}</span>
                    <span className="pf-chip pf-chip-magenta">⚠ {r.boundaries}</span>
                  </div>
                  <button type="button" className="pf-btn pf-btn-lime pf-btn-wide"
                    onClick={() => { setBookingReader(r); setTicket(null); }}>★ BOOK SLOT</button>
                </article>
              ))}
            </div>
          </section>
        )}

        {show("events") && (
          <section className="pf-module pf-bevel-gold" aria-label="Convention and event boards">
            <div className="pf-module-head pf-head-gold">
              <div><h2 className="pf-h2 pf-glow-gold">🎪 CONVENTION &amp; EVENT BOARDS</h2>
                <p>Conventions, vendor/reader calls, room-shares &amp; online salons.
                  Preview board — listings go live once the desk verifies them.</p></div>
              <button type="button" className="pf-btn pf-btn-magenta" onClick={() => setEventFormOpen(true)}>+ SUBMIT AN EVENT</button>
            </div>
            <div className="pf-filters">
              {EVENT_STATUSES.map((s) => (
                <button key={s} type="button" aria-pressed={eventStatus === s}
                  className={`pf-btn pf-filter pf-filter-gold ${eventStatus === s ? "pf-filter-active-gold" : ""}`}
                  onClick={() => setEventStatus(s)}>{s}</button>
              ))}
            </div>
            <div className="pf-grid pf-grid-2">
              {events.map((ev) => {
                const joined = rsvps.has(ev.id);
                return (
                  <article key={ev.id} className="pf-card pf-inset pf-event">
                    <div className="pf-card-row">
                      <span className={`pf-badge ${ev.official ? "pf-badge-lime" : "pf-badge-orange"}`}>
                        {ev.official ? "✔ DISPATCH LISTING" : "★ MEMBER-SUBMITTED"}</span>
                      <span className="pf-chip pf-chip-gold">{ev.status.toUpperCase()}</span>
                    </div>
                    <h3>{ev.title}</h3>
                    <p className="pf-event-when">📅 {ev.dates} • 📍 {ev.location}</p>
                    <p>Host: <strong>{ev.org}</strong> • Type: {ev.type}</p>
                    <div className="pf-card-foot pf-event-foot">
                      <span className="pf-interested">{joined ? "You + the board" : "Board preview"} interested</span>
                      <button type="button" aria-pressed={joined}
                        className={`pf-btn ${joined ? "pf-btn-lime" : "pf-btn-magenta"}`}
                        onClick={() => {
                          setRsvps((prev) => { const next = new Set(prev); if (next.has(ev.id)) next.delete(ev.id); else next.add(ev.id); return next; });
                          showToast(joined ? "RSVP removed." : "RSVP noted in this browser! Thread bookmarked.");
                        }}>{joined ? "✔ RSVP'D" : "+ RSVP / THREAD"}</button>
                    </div>
                  </article>
                );
              })}
            </div>
            {pending.length > 0 && (
              <div className="pf-pending pf-inset">
                <div className="pf-card-row"><h3>⏳ PENDING APPROVAL QUEUE (THIS BROWSER)</h3>
                  <span className="pf-badge pf-badge-orange">{pending.length}</span></div>
                {pending.map((ev, i) => (
                  <p key={i}><strong>{ev.title}</strong> • {ev.dates} • {ev.location} ({ev.org}) <span className="pf-awaiting">[AWAITING MOD]</span></p>
                ))}
              </div>
            )}
          </section>
        )}

        {show("institutes") && (
          <section className="pf-module pf-bevel" aria-label="Training and research institutes directory">
            <div className="pf-module-head pf-head-violet">
              <div><h2 className="pf-h2 pf-glow-violet">🏛️ TRAINING &amp; RESEARCH INSTITUTES</h2>
                <p>Note: Traditional government and academic accreditors do not accredit psychic-ability schools.
                  These are established training colleges and research-backed centers.</p></div>
              <span className="pf-badge pf-badge-cyan">DIRECTORY</span>
            </div>
            <div className="pf-grid pf-grid-2">
              {INSTITUTES.map((inst) => (
                <article key={inst.name} className={`pf-card pf-inset pf-institute pf-inst-${inst.accent}`}>
                  <div className="pf-card-row"><h3>{inst.name}</h3>
                    <span className={`pf-chip pf-chip-${inst.accent}`}>{inst.kind}</span></div>
                  <p>{inst.blurb}</p>
                  <div className="pf-inst-links">
                    {inst.links.map((l, i) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer"
                        className={`pf-btn ${i === 0 ? `pf-btn-${inst.accent}` : `pf-btn-ghost-${inst.accent}`}`}>{l.label}</a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <p className="pf-backlinks">
          <Link href="/retro/sector-09">← Back to Sector-09</Link> ·{" "}
          <Link href="/retro/weird-world">🌀 Weird World</Link> ·{" "}
          <Link href="/retro">Cyberzone &rsquo;99</Link>
        </p>
        <footer className="pf-footer pf-bevel">
          <div className="pf-footer-badges">
            <span className="pf-counter">SUBSCRIBERS: <strong>00</strong></span>
            <span className="pf-badge pf-badge-ghost-gold">★ BEST VIEWED IN 1024x768 ★</span>
            <span className="pf-badge pf-badge-ghost-magenta">MADE WITH HTML &amp; PSI</span>
          </div>
          <p>© 1994-2027 PSYCHIC FRIENDS DISPATCH • COMPANION HUB FOR THE ZINE &amp; ORGANIZATION •
            READINGS ARE FOR ENTERTAINMENT &amp; REFLECTION ONLY.</p>
        </footer>
      </div>

      {cartOpen && (
        <div className="pf-modal-backdrop" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <div className="pf-modal pf-bevel-cyan">
            <div className="pf-modal-head pf-head-cyan"><h3>🛒 YOUR SHOPPING BAG</h3>
              <button type="button" className="pf-btn pf-btn-magenta" onClick={() => setCartOpen(false)}>X</button></div>
            <div className="pf-modal-body">
              {cartCount === 0 ? <p className="pf-empty">Your bag is empty! Add a book, crystal, CD or incense.</p> :
                Object.entries(cart).map(([id, qty]) => {
                  const item = SHOP_ITEMS.find((b) => b.id === id)!;
                  return (
                    <div key={id} className="pf-cart-row">
                      <div><div className="pf-cart-title">{item.title}</div>
                        <div className="pf-price">{item.lux} lux × {qty}</div></div>
                      <div className="pf-qty">
                        <button type="button" aria-label={`Remove one ${item.title}`} onClick={() => changeQty(id, -1)}>−</button>
                        <button type="button" aria-label={`Add one ${item.title}`} onClick={() => changeQty(id, 1)}>+</button>
                      </div>
                    </div>
                  );
                })}
            </div>
            <div className="pf-modal-foot pf-head-cyan">
              <div className="pf-card-row pf-subtotal"><span>SUBTOTAL:</span><span>{cartTotal} lux</span></div>
              <button type="button" className="pf-btn pf-btn-lime pf-btn-wide"
                onClick={() => { if (cartCount === 0) { showToast("Add an item first!"); return; } showToast("Checkout opens when the desk stocks these titles — bag kept in this browser."); setCartOpen(false); }}>
                ★ STORES CHECKOUT PREVIEW</button>
              <p className="pf-modal-note">Preview mode: bag lives in this browser session only, nothing is charged.</p>
            </div>
          </div>
        </div>
      )}

      {bookingReader && (
        <div className="pf-modal-backdrop" role="dialog" aria-modal="true" aria-label="Book a reading">
          <div className="pf-modal pf-bevel-lime">
            <div className="pf-modal-head pf-head-lime"><h3>🔮 BOOK A READING</h3>
              <button type="button" className="pf-btn pf-btn-magenta" onClick={() => setBookingReader(null)}>X</button></div>
            {!ticket ? (
              <form className="pf-form" onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                setTicket({ code: `#PSI-${Math.floor(1000 + Math.random() * 9000)}`,
                  name: String(fd.get("name") ?? ""), format: String(fd.get("format") ?? ""), tz: String(fd.get("tz") ?? "") });
              }}>
                <div className="pf-booking-who"><div>{bookingReader.name}</div>
                  <p>{bookingReader.specialty} • {bookingReader.length} • {bookingReader.lux} lux</p></div>
                <label>YOUR NAME / HANDLE *
                  <input name="name" required placeholder="e.g. AstralTraveler94" /></label>
                <label>QUESTION / FOCUS *
                  <textarea name="question" required rows={3} placeholder="What would you like to explore?" /></label>
                <div className="pf-form-grid">
                  <label>PREFERRED FORMAT
                    <select name="format"><option>Live Audio / Call</option><option>Live Video</option>
                      <option>Recorded MP3</option><option>Written Dispatch</option></select></label>
                  <label>TIME ZONE
                    <select name="tz"><option>EST (UTC-5)</option><option>CST (UTC-6)</option><option>PST (UTC-8)</option>
                      <option>GMT (UTC+0)</option><option>JST (UTC+9)</option></select></label>
                </div>
                <label className="pf-disclaimer"><input type="checkbox" required />
                  <span>I understand readings are for reflection, entertainment, or spiritual perspective—not medical, legal, or financial advice.</span></label>
                <button type="submit" className="pf-btn pf-btn-lime pf-btn-wide">★ CONFIRM SLOT REQUEST</button>
              </form>
            ) : (
              <div className="pf-ticket">
                <div className="pf-ticket-box">
                  <div className="pf-ticket-head pf-blink">★ REQUEST LOGGED (PREVIEW) ★</div>
                  <div className="pf-ticket-code">{ticket.code}</div>
                  <p><strong>Reader:</strong> {bookingReader.name} ({bookingReader.lux} lux)</p>
                  <p><strong>Client:</strong> {ticket.name}</p>
                  <p><strong>Format:</strong> {ticket.format} • {ticket.tz}</p>
                  <p className="pf-ticket-status">Status: held in this browser — the desk confirms slots once bookings open.</p>
                </div>
                <button type="button" className="pf-btn pf-btn-cyan" onClick={() => setBookingReader(null)}>DONE</button>
              </div>
            )}
          </div>
        </div>
      )}

      {eventFormOpen && (
        <div className="pf-modal-backdrop" role="dialog" aria-modal="true" aria-label="Submit an event">
          <div className="pf-modal pf-bevel-gold">
            <div className="pf-modal-head pf-head-gold"><h3>🎪 SUBMIT AN EVENT</h3>
              <button type="button" className="pf-btn pf-btn-magenta" onClick={() => setEventFormOpen(false)}>X</button></div>
            <form className="pf-form" onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              setPending((p) => [{ id: `pending-${Date.now()}`, title: String(fd.get("title") ?? ""),
                dates: String(fd.get("dates") ?? ""), location: String(fd.get("location") ?? ""),
                org: String(fd.get("org") ?? ""), type: String(fd.get("type") ?? ""), status: String(fd.get("status") ?? ""), official: false }, ...p]);
              setEventFormOpen(false);
              showToast("Event sent to Pending Approval Queue (this browser)!");
            }}>
              <label>EVENT TITLE *<input name="title" required placeholder="e.g. Pacific NW Zine & Psi Meetup" /></label>
              <div className="pf-form-grid">
                <label>DATES *<input name="dates" required placeholder="e.g. Nov 14-16, 2027" /></label>
                <label>CITY / ONLINE *<input name="location" required placeholder="e.g. Portland, OR" /></label>
              </div>
              <div className="pf-form-grid">
                <label>ORGANIZER *<input name="org" required placeholder="Your name or group" /></label>
                <label>LISTING TYPE
                  <select name="type"><option>Attendee Meetup</option><option>Vendor-Reader Call</option><option>Convention</option></select></label>
              </div>
              <label>STATUS BADGE
                <select name="status"><option>Upcoming</option><option>Open Booths</option><option>Room-Share</option><option>Online Salon</option></select></label>
              <p className="pf-form-note">Note: New submissions enter the Pending Approval Queue for moderator review before going live.</p>
              <button type="submit" className="pf-btn pf-btn-gold pf-btn-wide">★ SEND TO APPROVAL QUEUE</button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
