import { NextResponse } from "next/server";
import { getPool, query } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  let database: "not_configured" | "ok" | "unreachable" = "not_configured";
  if (getPool()) {
    try {
      await query("SELECT 1 AS ok");
      database = "ok";
    } catch {
      database = "unreachable";
    }
  }
  return NextResponse.json({ ok: database !== "unreachable", service: "aero-kova", database });
}
