import Link from "next/link";
import { currentMember } from "@/lib/auth";
import { VitrineInterestForm } from "./VitrineInterestForm";

export const dynamic = "force-dynamic";

export default async function VitrinePage() {
  const member = await currentMember();
  return (
    <>
      <section className="hero">
        <p className="kova-wordmark">KovΛ</p>
        <h1>Service Vitrine</h1>
        <p>Luxurious, mysterious, delightfully corporate.</p>
      </section>
      <section className="panel">
        <h2>Volunteer time, properly certified</h2>
        <p>
          Members may register interest in hosting the vitrine and volunteering time toward dues and
          bauble rewards under committee/desk rules. No rate, threshold, shift or wage is promised here.
        </p>
        <p>
          A Kova host looks after membership and pledges. An Aero host registers travel interest and
          recruits guides and members, with no paid bookings before licensing and stage gates allow them.
        </p>
        <p>Volunteers and agents are certified before dispatch, including the food hygiene standard.</p>
        {member ? (
          <VitrineInterestForm />
        ) : (
          <p className="muted">Members only. <Link href="/login">Sign in</Link> to register interest.</p>
        )}
      </section>
    </>
  );
}
