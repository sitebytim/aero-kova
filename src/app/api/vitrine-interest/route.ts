import { NextResponse } from "next/server";
import { currentMember } from "@/lib/auth";
import { query } from "@/lib/db";

export async function GET() {
  const member = await currentMember();
  if (!member) return NextResponse.json({ error: "Members only." }, { status: 401 });
  const rows = await query(
    `SELECT preferred_role, availability, skills_languages, certification_status, note, updated_at
       FROM vitrine_interests WHERE member_id = $1`,
    [member.id],
  );
  return NextResponse.json({ interest: rows[0] ?? null });
}

export async function POST(request: Request) {
  const member = await currentMember();
  if (!member) return NextResponse.json({ error: "Members only." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const preferredRole = ["kova_host", "aero_host", "either"].includes(body.preferredRole) ? body.preferredRole : "either";
  const certificationStatus = ["interested", "certification_pending", "certified"].includes(body.certificationStatus)
    ? body.certificationStatus
    : "interested";
  await query(
    `INSERT INTO vitrine_interests
       (member_id, preferred_role, availability, skills_languages, certification_status, note)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (member_id) DO UPDATE SET
       preferred_role = EXCLUDED.preferred_role,
       availability = EXCLUDED.availability,
       skills_languages = EXCLUDED.skills_languages,
       certification_status = EXCLUDED.certification_status,
       note = EXCLUDED.note,
       updated_at = now()`,
    [
      member.id,
      preferredRole,
      String(body.availability ?? "").slice(0, 500) || null,
      String(body.skillsLanguages ?? "").slice(0, 500) || null,
      certificationStatus,
      String(body.note ?? "").slice(0, 2000) || null,
    ],
  );
  return NextResponse.json({ ok: true });
}
