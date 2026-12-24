import { NextResponse } from "next/server";
import { currentMember } from "@/lib/auth";
import { canAccessAdmin } from "@/lib/authz";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const member = await currentMember();
  if (!member) return NextResponse.json({ error: "Members only." }, { status: 401 });
  if (!canAccessAdmin(member)) return NextResponse.json({ error: "Administrators only." }, { status: 403 });
  const rows = await query<{ members: string; catalogue: string; b2b_records: string; vitrine_interests: string }>(
    `SELECT
       (SELECT count(*) FROM members) AS members,
       (SELECT count(*) FROM catalogue_items WHERE active) AS catalogue,
       (SELECT count(*) FROM administrator_b2b_records) AS b2b_records,
       (SELECT count(*) FROM vitrine_interests) AS vitrine_interests`,
  );
  const row = rows[0];
  return NextResponse.json({
    members: Number(row?.members ?? 0),
    catalogue: Number(row?.catalogue ?? 0),
    b2bRecords: Number(row?.b2b_records ?? 0),
    vitrineInterests: Number(row?.vitrine_interests ?? 0),
  });
}
