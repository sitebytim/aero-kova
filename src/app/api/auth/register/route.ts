import { NextResponse } from "next/server";
import { createSession, hashPassword } from "@/lib/auth";
import { getPool, query } from "@/lib/db";

export async function POST(request: Request) {
  if (!getPool()) return NextResponse.json({ error: "Database is not configured yet." }, { status: 503 });
  const body = await request.json().catch(() => ({}));
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  const duesPathway = String(body.duesPathway ?? "undecided");
  if (!name || !email.includes("@") || password.length < 12) {
    return NextResponse.json({ error: "Name, a valid email, and a password of at least 12 characters are required." }, { status: 400 });
  }
  if (name.toLowerCase() === "kova founder member") {
    return NextResponse.json({ error: "That member name is reserved." }, { status: 409 });
  }
  try {
    const rows = await query<{ id: string }>(
      "INSERT INTO members (name, email, password_hash, dues_pathway) VALUES ($1, $2, $3, $4) RETURNING id",
      [name, email, hashPassword(password), duesPathway],
    );
    await createSession(rows[0].id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "That email is already registered." }, { status: 409 });
  }
}
