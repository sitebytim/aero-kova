import Link from "next/link";
import "./sector-09.css";

export const metadata = {
  title: "Sector-09 — FOIA Vault, Mysteries & Stranger Science",
  description: "Deeper 90s rabbit hole: public FOIA reading rooms, mysteries, stranger science, agencies to watch, and dark-web safety without illicit links. Kova members rabbit hole.",
  robots: { index: false, follow: false },
};

/* Sector-09 (Allen, 2027-01-01) — deeper, tackier, more psychedelic.
   Public records only: official FOIA reading rooms, sourced mysteries,
   agency oversight in public. NO dark-web / .onion links at all — a
   safety guide instead. Counts are real (listed below, subscribers 00). */
const VAULTS = [
  { name: "CIA FOIA Electronic Reading Room", url: "https://www.cia.gov/readingroom/", note: "CREST 25-year archive, STARGATE remote-viewing files, Family Jewels. Search exact phrases in quotes; follow the CIA-RDP document number to neighbouring pages." },
  { name: "FBI Vault", url: "https://vault.fbi.gov/", note: "FOIA library A–Z: COINTELPRO, D.B. Cooper, UFO file in 16 parts, Guy Hottel memo. Check each file's scope — many are logs, not the full case." },
  { name: "NSA FOIA & Declassification", url: "https://www.nsa.gov/Helpful-Links/NSA-FOIA/Declassification-Transparency-Initiatives/", note: "VENONA decrypted Soviet messages, cryptologic histories, Friedman collection, UKUSA agreement." },
  { name: "National Archives Catalog", url: "https://catalog.archives.gov/", note: "JFK/RFK/MLK releases, Project Blue Book, UAP Records Collection. Filter 'Available to access online' for digitised records." },
  { name: "State Department FOIA Library", url: "https://foia.state.gov/Search/Search.aspx", note: "Diplomatic cables and FRUS volumes. 1973–79 telegrams live at the National Archives instead." },
  { name: "DIA FOIA Reading Room", url: "https://www.dia.mil/foia/FOIA-Electronic-Reading-Room/", note: "Defense Intelligence Agency releases by subject, plus monthly open-case status." },
  { name: "DOE OpenNet", url: "https://www.osti.gov/opennet/", note: "Declassified Energy Department records — nuclear testing, radiation experiments, Manhattan Project paper trail." },
  { name: "FOIA.gov", url: "https://www.foia.gov/", note: "The front door: which agency holds what, how to file, and what exemptions they will cite back at you." },
];
const MYSTERIES = [
  { tag: "SIGNALS", title: "Numbers Stations Still Broadcast", body: "Shortwave voices reading number groups — the Lincolnshire Poacher, UVB-76 the Buzzer — widely believed to be one-way agent communications. Nobody official confirms anything; the broadcasts never stopped." },
  { tag: "SKY", title: "The Wow! Signal (1977)", body: "72 seconds of narrowband radio from Sagittarius, 30× background, never repeated. Comet hydrogen clouds are the leading mundane suspect; the file stays open." },
  { tag: "MANUSCRIPT", title: "The Voynich Manuscript", body: "240 vellum pages, unknown script, impossible plants, carbon-dated to the early 1400s. Every decade a new decipherment is announced; none survives peer review." },
  { tag: "CASE FILE", title: "D.B. Cooper", body: "1971: hijacked a 727, collected $200,000, parachuted into a storm over Washington. Some bills surfaced on a riverbank in 1980. The FBI closed the case in 2016, unsolved." },
  { tag: "LIGHTS", title: "Hessdalen Lights", body: "Glowing orbs over a Norwegian valley since the 1980s, measured by university instruments. Ionised air / piezoelectric rock stress are the working theories — measured, real, unexplained." },
  { tag: "DEEP TIME", title: "The Antikythera Mechanism", body: "A geared astronomical computer from ~100 BC, recovered from a shipwreck. Nothing of comparable complexity appears again for over a thousand years." },
];
const SCIENCE = [
  { tag: "PHYSICS", title: "Ball Lightning Is Real (Probably)", body: "Glowing spheres drifting through walls, reported for centuries, filmed spectrally in 2012. Vaporised silicon nanoparticles are the current best model." },
  { tag: "COSMOS", title: "Most of the Universe Is Missing", body: "Dark matter and dark energy make up ~95% of the cosmic budget. We infer them from gravity and expansion; we have never directly detected either." },
  { tag: "MIND", title: "Placebos Work Even When You Know", body: "Open-label placebo trials — patients told the pill is inert — still show real symptom relief. Expectation is a drug the brain manufactures itself." },
  { tag: "EARTH", title: "The Hum", body: "A low-frequency drone heard by ~2–4% of people in places like Taos and Windsor. Industrial machinery, tinnitus, and microseisms all get blamed; no single source fits every case." },
];
const AGENCIES = [
  { name: "CIA", watch: "Covert action findings, drone programme reporting, FOIA litigation losses. Oversight: Senate/House intelligence committees, CIA Inspector General." },
  { name: "NSA", watch: "Bulk collection authorities (Section 702 renewals), encryption standards influence, VENONA-style historical releases. Oversight: FISA Court opinions, PCLOB reports." },
  { name: "FBI", watch: "COINTELPRO's modern echoes: watchlist errors, informant handling, facial-recognition searches. Oversight: DOJ Inspector General audits." },
  { name: "DIA / NRO", watch: "The quiet ones: defence intelligence and spy satellites. Budgets surface in leaks; FOIA reading rooms are the public window." },
  { name: "DHS components", watch: "Border tech, biometric entry/exit, social-media vetting. Oversight: DHS OIG and GAO reports, FOIA library postings." },
];

export default function Sector09Page() {
  return (
    <section className="sector09" aria-label="Sector 09 FOIA vault rabbit hole">
      <div className="s9-hazard" aria-hidden="true" />
      <div className="s9-frame">
        <header className="s9-banner">
          <p className="s9-eyebrow">CYBERZONE &rsquo;99 · DEEPER · KOVA MEMBERS RABBIT HOLE · EST. 1996 (FICTIONAL)</p>
          <h1 className="s9-title">*** SECTOR-09: FOIA &amp; Y2K VAULT ***</h1>
          <p className="s9-sub"><span className="s9-blink">[NEW!]</span> Public records, real mysteries, stranger science —
            hand-coded in Notepad energy. <span className="s9-blink">UNDER CONSTRUCTION!!</span></p>
          <p className="s9-gifs" aria-hidden="true">
            <img src="../../catalogue/gif-ufo.gif" alt="" /><img src="../../catalogue/gif-alien.gif" alt="" />
            <img src="../../catalogue/gif-globe.gif" alt="" /><img src="../../catalogue/gif-starfield.gif" alt="" />
          </p>
          <p className="s9-counts">SUBSCRIBERS: 00 · VAULTS LISTED: {VAULTS.length} · MYSTERIES: {MYSTERIES.length} ·
            SCIENCE FILES: {SCIENCE.length} · AGENCIES WATCHED: {AGENCIES.length} · .ONION LINKS: 0 (BY DESIGN)</p>
        </header>

        <div className="s9-ticker" aria-hidden="true"><span>
          !!! READ THE PRIMARY SOURCE !!! REDACTIONS ARE DATA TOO !!! SIGN THE GUESTBOOK OR BE CURSED WITH 28.8K DIAL-UP !!!
          HOVER NOTHING — EVERY LINK HERE IS PUBLIC AND OFFICIAL !!!
        </span></div>

        <h2 className="s9-h2">🗄️ 01. THE FOIA VAULTS — OFFICIAL READING ROOMS</h2>
        <p className="s9-note">Declassified means the government itself released it. Start with the releasing agency;
          no single archive covers everything, so search several. Checked 1 Jan 2027.</p>
        <div className="s9-grid">
          {VAULTS.map((v) => (
            <article key={v.name} className="s9-card">
              <h3><a href={v.url} target="_blank" rel="noreferrer">{v.name} ↗</a></h3>
              <p>{v.note}</p>
            </article>
          ))}
        </div>

        <h2 className="s9-h2">👁️ 02. MYSTERIES WITH PAPER TRAILS</h2>
        <div className="s9-grid">
          {MYSTERIES.map((m) => (
            <article key={m.title} className="s9-card s9-mystery">
              <p className="s9-tag">★ {m.tag} ★</p><h3>{m.title}</h3><p>{m.body}</p>
            </article>
          ))}
        </div>

        <h2 className="s9-h2">🧪 03. STRANGER SCIENCE</h2>
        <div className="s9-grid">
          {SCIENCE.map((m) => (
            <article key={m.title} className="s9-card s9-science">
              <p className="s9-tag">★ {m.tag} ★</p><h3>{m.title}</h3><p>{m.body}</p>
            </article>
          ))}
        </div>

        <h2 className="s9-h2">🏛️ 04. AGENCIES TO WATCH — IN PUBLIC</h2>
        <p className="s9-note">Watching means reading their inspectors general, oversight committees, court opinions
          and FOIA releases — the lawful paper trail, not rumours.</p>
        <div className="s9-grid">
          {AGENCIES.map((a) => (
            <article key={a.name} className="s9-card s9-agency"><h3>{a.name}</h3><p>{a.watch}</p></article>
          ))}
        </div>

        <h2 className="s9-h2">🧅 05. THE DARK WEB — SAFETY GUIDE, NO LINKS</h2>
        <div className="s9-dossier">
          <p><strong>Why no links:</strong> this vault lists public records only. The dark web (Tor onion services)
            hosts legitimate privacy tools, news mirrors and whistleblower drop boxes — and also scams, malware and
            illegal markets. We link none of it, not even directories, because addresses rot, get cloned, and get
            seized. If an organisation runs an onion service, get the address from its own official clearnet site.</p>
          <ul>
            <li><strong>Deep web ≠ dark web.</strong> Deep web is anything behind a login (your email). Dark web needs special software like Tor.</li>
            <li><strong>Tor Browser only from the Tor Project</strong> (<a href="https://www.torproject.org/download/" target="_blank" rel="noreferrer">torproject.org/download ↗</a>), kept updated, defaults left alone, security level Safer/Safest for unknown sites.</li>
            <li><strong>Privacy is not invisibility.</strong> Logging into personal accounts, reusing usernames, or opening downloaded files while online can identify you.</li>
            <li><strong>Illegal there = illegal anywhere.</strong> Buying, selling or downloading illegal goods/material carries the same law, plus scam and malware risk on top.</li>
            <li><strong>Legitimate uses exist:</strong> journalism, censorship resistance, whistleblowing, and private reading. That is the whole point of the tool.</li>
          </ul>
          <p className="s9-redact-line">FILE NOTE: <span className="s9-redact" title="Mock redaction — nothing is hidden here">[REDACTED]</span> is
            decoration. Everything real on this page is sourced and public.</p>
        </div>

        <h2 className="s9-h2">🔮 06. PSYCHIC FRIENDS DISPATCH — DEEPER STILL</h2>
        <div className="s9-dossier">
          <p><Link href="/retro/sector-09/psychic-friends">★ PSYCHIC FRIENDS DISPATCH ★</Link> — the 1990s
            telepathy-edition hub filed inside Sector-09: psychic bookshop cross-linked to podcast
            dispatches (Kozyrev&rsquo;s mirrors, the Giggle Factor, polygraphed plants), a readings desk
            with clear boundaries, and convention / room-share boards. Neon bevels, pixel type, equalizer bars.</p>
          <p>Readings are for entertainment and reflection only — never medical, legal or financial advice.
            Preview hub: bag, RSVPs and slot requests stay in your browser until the desk opens them.</p>
        </div>

        <p className="s9-note"><Link href="/retro">← Back to Cyberzone &rsquo;99</Link> ·{" "}
          <Link href="/retro/weird-world">🌀 Weird World science</Link> ·{" "}
          <Link href="/retro/hot-links">🔥 Hot Links</Link></p>
        <footer className="s9-footer">FICTIONAL PRE-Y2K PARODY FRAME — REAL PUBLIC ARCHIVES, NO LEAKS, NO MALWARE, NO DARKNET LINKS.
          (C) 1996-1999-2027 SECTOR-09 WEBMASTER</footer>
      </div>
      <div className="s9-hazard" aria-hidden="true" />
    </section>
  );
}
