import Link from "next/link";
import { currentMember } from "@/lib/auth";
import { canAccessMemberArea } from "@/lib/authz";

export const dynamic = "force-dynamic";

export default async function KovaPage() {
  const member = await currentMember();
  if (!canAccessMemberArea(member)) {
    return (
      <section className="panel">
        <p className="kova-wordmark">KovΛ</p>
        <h1>Members</h1>
        <p className="muted">The club side is for members. Register or sign in to continue.</p>
        <p><Link className="primary" href="/register">Register</Link>{" "}<Link href="/login">Sign in</Link></p>
      </section>
    );
  }
  return (
    <section className="panel">
      <p className="kova-wordmark">KovΛ</p>
      <h1>Welcome, {member.name}</h1>
      <p className="muted">Member directory, dues, baubles, contributions and redemptions port into this shell next.</p>
      <p><Link href="/vitrine">Service Vitrine</Link></p>
    </section>
  );
}
