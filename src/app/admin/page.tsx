import { currentMember } from "@/lib/auth";
import { canAccessAdmin } from "@/lib/authz";
import { getPool, query } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const member = await currentMember();
  if (!canAccessAdmin(member)) {
    return (
      <section className="panel">
        <h1>Administrator</h1>
        <p className="muted">Founder and appointed administrators only.</p>
      </section>
    );
  }

  let counts = { members: 0, catalogue: 0, b2b: 0, vitrine: 0 };
  if (getPool()) {
    const rows = await query<{ members: string; catalogue: string; b2b: string; vitrine: string }>(
      `SELECT
         (SELECT count(*) FROM members) AS members,
         (SELECT count(*) FROM catalogue_items WHERE active) AS catalogue,
         (SELECT count(*) FROM administrator_b2b_records) AS b2b,
         (SELECT count(*) FROM vitrine_interests) AS vitrine`,
    ).catch(() => []);
    if (rows[0]) {
      counts = {
        members: Number(rows[0].members),
        catalogue: Number(rows[0].catalogue),
        b2b: Number(rows[0].b2b),
        vitrine: Number(rows[0].vitrine),
      };
    }
  }

  return (
    <section className="panel">
      <h1>Administrator</h1>
      <p>Members: {counts.members} · Catalogue items: {counts.catalogue} · B2B records: {counts.b2b} · Vitrine interests: {counts.vitrine}</p>
      <p className="muted">
        B2B sourcing, appointees, dispatch and master-sync tools port behind this gate.
        Supplier details are never rendered by public routes.
      </p>
    </section>
  );
}
