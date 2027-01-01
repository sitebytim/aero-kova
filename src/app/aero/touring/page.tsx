import Link from "next/link";
import type { Metadata } from "next";
import { PeachFeed } from "@/components/PeachFeed";
import { RouteGlobe } from "@/components/RouteGlobe";
import { PEACH_ROUTES, PEACH_SOURCES } from "@/lib/peach-touring";
import "./touring.css";

export const metadata: Metadata = {
  title: "Aero touring — Peach routes from Tokyo",
  description: "Peach flights from Tokyo toward Korea, Taiwan, Thailand, Hong Kong and the Cambodia, Malaysia, Java, Mongolia and Bhutan watchlist, cheapest first, with a 3D route globe and live RSS updates. Preview only; no paid Aero bookings yet.",
  alternates: { canonical: "/aero/touring/", types: { "application/rss+xml": "/peach-feed.xml" } },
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
          <p className="hero-lede">Korea and Taiwan direct. Thailand and Hong Kong via Osaka. Cambodia, Malaysia, Java, Mongolia and Bhutan on the watchlist until Peach flies there.</p>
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
        <p className="muted">Watchlist countries cannot be price-ranked: Peach's official route map (as of 1 Oct 2026) lists no Cambodia, Malaysia, Indonesia/Java, Mongolia or Bhutan destination. When Peach announces one, the RSS feed below catches it and the route joins the ranking.</p>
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
        </ul>
      </section>
    </>
  );
}
