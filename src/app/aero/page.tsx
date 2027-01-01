import Link from "next/link";
import { ClubBackground } from "@/components/ClubBackground";
import { fundraisingState } from "@/lib/fundraising";
import { getPool, query } from "@/lib/db";

import type { Metadata } from "next";
export const metadata: Metadata = { title: 'Aero — Japan travel preview', description: 'Aero is the travel side of Aero & Kova: Japan, gently, Tokyo first. Preview only behind the staged fundraising ladder; no paid bookings yet.', alternates: { canonical: '/aero/' }, openGraph: { title: 'Aero — Japan travel preview', description: 'Aero is the travel side of Aero & Kova: Japan, gently, Tokyo first. Preview only behind the staged fundraising ladder; no paid bookings yet.', url: '/aero/' } };
export const dynamic = "force-dynamic";

async function raisedYen(): Promise<number> {
  if (!getPool()) return 0;
  const rows = await query<{ raised_yen: number }>("SELECT raised_yen FROM fundraising WHERE id = 1").catch(() => []);
  return rows[0]?.raised_yen ?? 0;
}

export default async function AeroPage() {
  const state = fundraisingState(await raisedYen());
  const stageOne = state.stages[0];
  const percent = Math.min(100, Math.round((state.raisedYen / stageOne.targetYen) * 100));

  return (
    <>
      <section className="aero-hero" aria-labelledby="aero-title">
        <div className="aero-hero-scene" aria-hidden="true"><ClubBackground variant="aero" /></div>
        <div className="aero-hero-copy">
          <p className="eyebrow eyebrow--sky">AERO · OPENING SOON · STAGE 1 {percent}%</p>
          <h1 id="aero-title">Aero</h1>
          <p className="hero-lede">Japan, gently. Tokyo first.</p>
          <p>Aero is locked behind the staged fundraising ladder until Stage 1 is reached. Preview only for now; no paid bookings.</p>
          <p className="stage-total">¥{state.raisedYen.toLocaleString("ja-JP")} of ¥{stageOne.targetYen.toLocaleString("ja-JP")} raised</p>
          <div className="progress progress--sky" aria-label={`Aero Stage 1 progress ${percent} percent`}><span style={{ width: `${percent}%` }} /></div>
          <div className="hero-actions">
            <Link href="/" className="pill pill--white">◆ Shop</Link>
            <Link href="/aero/touring" className="pill pill--sky">Peach touring routes →</Link>
            <Link href="/kova" className="pill pill--gold">✦ Kova page →</Link>
          </div>
        </div>
      </section>

      <section className="panel ladder-panel" aria-labelledby="ladder-title">
        <div className="section-heading">
          <h2 id="ladder-title">The way in</h2>
          <span>Staged ladder · no paid bookings yet</span>
        </div>
        <div className="stage-list">
          {state.stages.map((stage) => (
            <article key={stage.stage} className={stage.reached ? "stage reached" : "stage"}>
              <div>
                <strong>Stage {stage.stage} — {stage.label}</strong>
                <div className="muted">{stage.unlocks}</div>
              </div>
              <strong>¥{stage.targetYen.toLocaleString("ja-JP")}</strong>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
