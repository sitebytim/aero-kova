import Link from "next/link";
import type { Metadata } from "next";
import { PeachFeed } from "@/components/PeachFeed";
import { RouteGlobe } from "@/components/RouteGlobe";
import { PEACH_ROUTES, PEACH_SOURCES, VISA_MATRIX } from "@/lib/peach-touring";

export const metadata: Metadata = {
  title: "Aero touring — Peach routes from Tokyo",
  description: "Peach flights from Tokyo toward Korea, Taiwan, Thailand, Hong Kong and the Cambodia, Malaysia, Java, Mongolia and Bhutan watchlist, cheapest first, with a 3D route globe and live RSS updates. Preview only; no paid Aero bookings yet.",
  alternates: { canonical: "/aero/touring/" },
};

const STATUS_LABEL = {
  "direct-tokyo": "Direct from Tokyo",
  "via-osaka": "Peach via Osaka",
  watchlist: "Watchlist · no Peach yet",
} as const;

export default function AeroTouringPage() {
  return (
    <>
      <section className="touring-hero" aria-labelledby="touring-title">
        <div>
          <p className="eyebrow eyebrow--sky">AERO TOURING · PEACH ROUTES · PREVIEW</p>
          <h1 id="touring-title">From Tokyo,<br />cheapest first.</h1>
          <p className="hero-lede">Korea and Taiwan direct. Thailand and Hong Kong via Osaka. Cambodia, Malaysia, Java, Mongolia, Bhutan, Macao, Guam and the Pacific islands on the watchlist until Peach flies there.</p>
          <p>Minimum one-way Peach fares, 2026 winter schedule (25 Oct 2026 – 27 Mar 2027), checked 1 Jan 2027. Fees extra; fares move with seat availability. Aero preview only — no paid bookings before establishment.</p>
          <p className="touring-actions">
            <Link href="/aero" className="pill pill--sky">← Aero preview</Link>
            <a href="../../peach-feed.xml" className="pill pill--white">RSS updates</a>
          </p>
        </div>
        <RouteGlobe />
      </section>

      <section className="panel" aria-labelledby="routes-title">
        <div className="section-heading">
          <h2 id="routes-title">Peach routes, cheapest → most expensive</h2>
          <span>Drag the globe · solid = direct Tokyo · dashed pink = via Osaka · faint = watchlist</span>
        </div>
        <ol className="touring-routes">
          {PEACH_ROUTES.map((route, i) => (
            <li key={route.country} className={`touring-route touring-route--${route.status}`}>
              <span className="touring-rank">{route.fareYen ? i + 1 : "—"}</span>
              <div>
                <strong>{route.country} · {route.city}</strong>
                <div className="muted">{route.from} → {route.airport} · {STATUS_LABEL[route.status]}</div>
                <div className="muted">{route.note}</div>
              </div>
              <strong className="touring-fare">{route.fareYen ? `from ¥${route.fareYen.toLocaleString("ja-JP")}` : "No fare yet"}</strong>
            </li>
          ))}
        </ol>
        <p className="muted">Watchlist countries cannot be price-ranked: Peach&rsquo;s official route map (as of 1 Oct 2026) lists no Cambodia, Malaysia, Indonesia/Java, Mongolia, Bhutan, Macao, Guam or Pacific-island destination. When Peach announces one, the RSS feed below catches it and the route joins the ranking.</p>
      </section>

      <section className="panel" aria-labelledby="china-group-title">
        <div className="section-heading">
          <h2 id="china-group-title">China group visa applications</h2>
          <span>Group L · general information, not advice · Aero takes no applications yet</span>
        </div>
        <ul className="touring-sources">
          <li><strong>Who needs it:</strong> visa-required passports travelling as one booked tour group — on this itinerary mainly US and Indonesian passport holders. Japanese and Korean passport holders currently enter mainland China visa-free for 30 days*; Chinese passport holders are home.</li>
          <li><strong>Group shape:</strong> usually 5 or more travellers, one receiving agency in China, one roster, one itinerary — the group enters, stays and leaves together. Port group visas for 2 or more exist at some arrival ports when pre-filed by the agency.</li>
          <li><strong>File:</strong> agency invitation/confirmation letter, typed group list, day-by-day itinerary with hotel and flight confirmations, passports in roster order, group application form as the consulate or visa centre requires.</li>
          <li><strong>Where:</strong> Chinese embassy, consulate or visa application centre for the group&rsquo;s place of application. Fees, format (collective sheet vs stickers) and processing vary by mission — confirm before quoting, allow weeks, approval is never guaranteed.</li>
          <li><strong>Alternatives:</strong> individual L tourist visas, 240-hour visa-free transit with onward ticket to a third country/region, Hainan and Hong Kong/Macao–Guangdong tour-group exemptions where they genuinely fit.</li>
        </ul>
        <p className="muted">*Visa-free windows are time-limited policy and can expire or change; verify the current list and end date before promising any group a visa-free entry. Aero is pre-establishment and not yet licensed to file applications.</p>
      </section>

      <section className="panel" aria-labelledby="visa-title">
        <div className="section-heading">
          <h2 id="visa-title">Visa matrix by passport</h2>
          <span>Tourist/general entry · checked 1 Jan 2027 · not advice</span>
        </div>
        <div className="visa-scroll">
          <table className="visa-table">
            <thead><tr><th>Destination</th><th>Japanese</th><th>American</th><th>Chinese</th><th>Korean</th><th>Indonesian</th></tr></thead>
            <tbody>
              {VISA_MATRIX.map((row) => (
                <tr key={row.destination}><th>{row.destination}</th><td>{row.jp}</td><td>{row.us}</td><td>{row.cn}</td><td>{row.kr}</td><td>{row.id}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted">Ordinary passports, short tourist stays. Arrival cards (TDAC, MDAC, e-Arrival, TWAC), passport validity, onward tickets, funds and Sustainable Development Fee (Bhutan) still apply where noted. Rules change without notice — confirm with the destination government, embassy or airline before booking. Sources checked 1 Jan 2027: Passport Index passport pages, Peach route map, and Dec 2026 entry-rule roundups linked in Sources.</p>
      </section>

      <section className="panel" aria-labelledby="feed-title">
        <div className="section-heading">
          <h2 id="feed-title">Live Peach updates · RSS</h2>
          <span>Peach publishes no official RSS, so Aero republishes its news &amp; press headlines as a feed, refreshed daily</span>
        </div>
        <PeachFeed />
      </section>

      <section className="panel" aria-labelledby="sources-title">
        <div className="section-heading"><h2 id="sources-title">Sources</h2><span>Checked 1 Jan 2027</span></div>
        <ul className="touring-sources">
          {PEACH_SOURCES.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a></li>)}
          <li><a href="https://www.passportindex.org/passport/japan/" target="_blank" rel="noreferrer">Passport Index — Japan passport ↗</a></li>
          <li><a href="https://www.passportindex.org/passport/china/" target="_blank" rel="noreferrer">Passport Index — China passport ↗</a></li>
          <li><a href="https://www.passportindex.org/passport/indonesia/" target="_blank" rel="noreferrer">Passport Index — Indonesia passport ↗</a></li>
          <li><a href="https://dateinoz.com/travel/from-usa" target="_blank" rel="noreferrer">US passport Asia entry rules, checked 26 Nov 2026 ↗</a></li>
          <li><a href="https://otcchinatravel.com/visa/group-visas/" target="_blank" rel="noreferrer">China group visas &amp; invitation letters, updated 22 Dec 2026 ↗</a></li>
        </ul>
      </section>
    </>
  );
}
