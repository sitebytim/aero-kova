import { NextResponse } from "next/server";
import { currentMember } from "@/lib/auth";
import { canAccessAdmin, publicMemberView } from "@/lib/authz";

export const dynamic = "force-dynamic";

export async function GET() {
  const member = await currentMember();
  if (!member) return NextResponse.json({ member: null }, { status: 401 });
  return NextResponse.json({ member: publicMemberView(member), isAdministrator: canAccessAdmin(member) });
}
