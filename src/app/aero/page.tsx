import { RingGemHero } from "@/components/RingGemHero";
import { fundraisingState } from "@/lib/fundraising";
import { getPool, query } from "@/lib/db";

export const dynamic = "force-dynamic";

async function raisedYen(): Promise<number> {
  if (!getPool()) return 0;
  const rows = await query<{ raised_yen: number }>("SELECT raised_yen FROM fundraising WHERE id = 1").catch(() => []);
  return rows[0]?.raised_yen ?? 0;
}

export default async function AeroPage() {
  const state = fundraisingState(await raisedYen());
  return (
    <>
      <section className="hero hero--aero">
        <RingGemHero variant="aero" />
        <h1>Aero</h1>
        <p>Japan, gently. Tokyo first.</p>
        <p>¥{state.raisedYen.toLocaleString("ja-JP")} raised toward the next door.</p>
      </section>
      <section className="panel">
        <h2>The way in</h2>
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
        <p className="muted">No paid bookings are taken in this foundation build.</p>
      </section>
    </>
  );
}
