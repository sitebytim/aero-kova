import Link from "next/link";
import { ClubBackground } from "@/components/ClubBackground";
import { KovaNav, PagePills } from "@/components/KovaNav";
import { currentMember } from "@/lib/auth";
import { VitrineInterestForm } from "./VitrineInterestForm";

import type { Metadata } from "next";
export const metadata: Metadata = { title: 'KovΛ Service Vitrine', description: 'The KovΛ Service Vitrine: luxurious, mysterious and delightfully corporate, with certified Kova and Aero hosts.', alternates: { canonical: '/vitrine/' }, openGraph: { title: 'KovΛ Service Vitrine', description: 'The KovΛ Service Vitrine: luxurious, mysterious and delightfully corporate, with certified Kova and Aero hosts.', url: '/vitrine/' } };
export const dynamic = "force-dynamic";

export default async function VitrinePage() {
  const member = await currentMember();
  return (
    <>
      <section className="vitrine-hero" aria-labelledby="vitrine-title">
        <ClubBackground variant="kova" />
        <div className="vitrine-hero-copy">
          <p className="eyebrow eyebrow--gold">KOVΛ · SERVICE VITRINE</p>
          <p className="kova-wordmark kova-wordmark--large">KovΛ</p>
          <h1 id="vitrine-title" className="brand-heading">Service Vitrine</h1>
          <p className="hero-lede">Luxurious, mysterious, delightfully corporate.</p>
          <p>Corporate minimalist display for cocoa butter cream, fragrance, light jewelry accessories, samples and new-member trinkets. Teahouse tea joins as a luxurious bespoke gift — shipping, OpenLogi actual logistics and Kova 3.0% fee included in the customer price, Kova buys inventory, seller ships only to Kova.</p><p>First enterprise member — a tea house — recruited by administrative action, free of charge. Temporary sales site until web design is finished: aero-kova.stores.jp. Work in progress, expected fully operational March 2027.</p>
        </div>
        <figure className="vitrine-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${process.env.NEXT_PUBLIC_STATIC_BASE_PATH || ""}/concepts/kova-vitrine-storefront.webp`} alt="KovΛ Service Vitrine concept storefront with ring-and-gem totem and glass cases" />
          <figcaption>Service Vitrine concept · hero pieces in glass, quiet service</figcaption>
        </figure>
      </section>

      <KovaNav active="Service Vitrine" />
      <PagePills label="ALSO IN" links={[["Kova overview", "/kova#overview"], ["◆ Shop", "/"], ["Aero", "/aero"]]} />
      <PagePills label="ON THIS PAGE" links={[["Host roles", "#host-roles"], ["Aero tour shuttle", "#tour-shuttle"], ["Certification", "#certification"], ["Register interest", "#register-interest"]]} />

      <section className="host-grid" id="host-roles" aria-label="Vitrine host roles">
        <article className="host-card host-card--kova">
          <p className="eyebrow eyebrow--gold">KOVA HOST</p>
          <h2 className="brand-heading">Membership &amp; pledges</h2>
          <p>The Kova host looks after membership, pledge interest, pickup verification and the quiet theatre of the counter.</p>
        </article>
        <article className="host-card host-card--aero">
          <p className="eyebrow eyebrow--sky">AERO HOST</p>
          <h2 className="brand-heading">Travel interest</h2>
          <p>The Aero host registers travel interest and recruits guides and members, with no paid bookings before licensing and stage gates allow them.</p>
        </article>
      </section>


      <section className="panel vitrine-panel" id="tour-shuttle">
        <p className="eyebrow eyebrow--sky">NEXT TO THE VITRINE · AERO TOUR SHUTTLE</p>
        <h2 className="brand-heading">Toyota e-Palette chaperone shuttle</h2>
        <figure className="vitrine-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${process.env.NEXT_PUBLIC_STATIC_BASE_PATH || ""}/catalogue/e-palette-1.webp`} alt="Toyota e-Palette white electric shuttle parked for Aero tour chaperone duty" />
          <figcaption>e-Palette · small-group Aero tour chaperone shuttle</figcaption>
        </figure>
        <p>Parked next to the Kova Vitrine, the battery-electric e-Palette is the Aero tour chaperone shuttle: employed members run small-group tours from the vitrine counter — 17 capacity (4 seated, 12 standing, 1 driver), low floor with boarding ramp, wide 1,280 mm door opening, 150 kW motor and 67.49 kWh battery.</p>
        <p>Chaperone duty is employed-member work under Aero roles — Tour Guide, Escort, Liaison, Chauffeur and Driver — with driver licensing, insurance and tour licensing confirmed by the desk before any paid tour. No paid bookings before licensing and stage gates allow them. The shuttle is listed in the Vehicles catalogue, baubles-only.</p>
      </section>

      <section className="panel vitrine-panel" id="certification">
        <h2 className="brand-heading">Certified before dispatch</h2>
        <p>Members may register interest in hosting the vitrine and volunteering time toward dues and bauble rewards under committee/desk rules. No rate, threshold, shift or wage is promised here.</p>
        <p>Volunteers and agents are certified before dispatch, including the food hygiene standard. Bonbons are saved as a sealed welcome gift for new members; espresso is served only where venue licence or a licensed partner covers it.</p>
      </section>

      <section className="panel vitrine-panel" id="register-interest">
        <h2 className="brand-heading">Register interest</h2>
        {member ? (
          <VitrineInterestForm />
        ) : (
          <>
            <p className="muted">Members only. Sign in to register private interest for the dispatch desk.</p>
            <div className="hero-actions">
              <Link href="/login" className="pill pill--gold">Log in</Link>
              <Link href="/register" className="pill pill--white">Register member</Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}
