import { NextResponse } from "next/server";
import { createSession, verifyPassword } from "@/lib/auth";
import { getPool, query } from "@/lib/db";

export async function POST(request: Request) {
  if (!getPool()) return NextResponse.json({ error: "Database is not configured yet." }, { status: 503 });
  const body = await request.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  const rows = await query<{ id: string; password_hash: string | null }>(
    "SELECT id, password_hash FROM members WHERE lower(email) = $1 AND status = 'active'",
    [email],
  ).catch(() => []);
  const member = rows[0];
  if (!member?.password_hash || !verifyPassword(password, member.password_hash)) {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }
  await createSession(member.id);
  return NextResponse.json({ ok: true });
}
