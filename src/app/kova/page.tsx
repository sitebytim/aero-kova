import Link from "next/link";
import { KovaNav, PagePills } from "@/components/KovaNav";
import { MemberGate } from "@/components/MemberGate";
import { ClubBackground } from "@/components/ClubBackground";
import { currentMember } from "@/lib/auth";
import { canAccessMemberArea } from "@/lib/authz";
import { assetPath } from "@/lib/site";

import type { Metadata } from "next";
export const metadata: Metadata = { title: 'KovΛ members’ club', description: 'Kova, after dark: the members-only club side of Aero & Kova, with the open catalogue and private member exchange.', alternates: { canonical: '/kova/' }, openGraph: { title: 'KovΛ members’ club', description: 'Kova, after dark: the members-only club side of Aero & Kova, with the open catalogue and private member exchange.', url: '/kova/' } };
export const dynamic = "force-dynamic";

const memberSections = [
  ["members", "Members", "The members-only directory shell. Member records stay private until the J:-only database is wired."],
  ["member-settings", "Member settings", "Bio, Threads contact and account settings belong here for signed-in members."],
  ["contributions", "Contributions", "Pledges and contributions are recorded by the desk; no public totals are invented here."],
  ["services-work", "Services & Work", "Employment covers dues and reasonable catalogue purchasing power; nobody is judged for working for Aero or volunteering at Kova. First enterprise member — a tea house — recruited free of charge."],
  ["prize-pool", "Prize Pool", "Browse the open catalogue in baubles; exchange remains members-only."],
  ["redemptions", "Redemptions", "Redemption records appear only for the signed-in member once the database is connected."],
  ["points-ledger", "Points Ledger", "Bauble rewards are threshold-based and ledgered privately for each member."],
  ["directory", "Kova directory", "A privacy-safe directory for members, with Threads contact only where a member provides it."],
] as const;

export default async function KovaPage() {
  const member = await currentMember();
  const signedIn = canAccessMemberArea(member);

  return (
    <>
      <section className="kova-hero" aria-labelledby="kova-title">
        <div className="kova-hero-scene" aria-hidden="true"><ClubBackground variant="kova" /></div>
        <div className="kova-hero-copy">
          <p className="eyebrow eyebrow--gold">AERO &amp; KOVA · KOVA — MEMBERS ONLY</p>
          <p className="kova-wordmark kova-wordmark--large">KovΛ</p>
          <h1 id="kova-title">Kova, after dark.</h1>
          <p className="hero-lede">
            {signedIn
              ? `Welcome, ${member.name}. The club side is quiet, member-led and arranged through the desk.`
              : "A members' club, presented quietly. The catalogue is open; the exchange, directory and ledger are for members."}
          </p>
          <div className="kova-ctas" aria-label="Kova actions">
            <Link href="/register" className="pill pill--gold">+ Register member</Link>
            <Link href="#contributions" className="pill pill--white">+ Log contribution</Link>
            <Link href="#services-work" className="pill">Services &amp; work</Link>
            <Link href="/vitrine" className="pill">◇ Service Vitrine</Link><Link href="/tea" className="pill">Teahouse Tea</Link><Link href="/join" className="pill">Join / recruiting</Link>
            <Link href="/#apple" className="pill">Browse prize pool</Link>
            <Link href="#directory" className="pill">Kova directory</Link>
          </div>
        </div>
      </section>

      <KovaNav active="Overview" />
      <PagePills label="ALSO IN" links={[["◆ Shop", "/"], ["Aero", "/aero"], ["◇ Service Vitrine", "/vitrine"]]} />
      <PagePills label="ON THIS PAGE" links={[["Overview", "#overview"], ["Concepts", "#concepts"], ["Members", "#members"], ["Prize Pool", "#prize-pool"], ["Points Ledger", "#points-ledger"]]} />

      <section className="members-banner" id="overview" aria-label="Members banner">
        <span>✦ Members</span>
        <p>{signedIn ? "You are signed in to the Kova shell." : "Register or log in below to enter the Kova shell. Private records are never shown publicly."}</p>
        <nav aria-label="Breadcrumb"><Link href="/">Shop</Link><span aria-hidden="true">›</span><span aria-current="page">Kova</span></nav>
      </section>

      {!signedIn && <MemberGate mode="register" />}

      <section className="concept-gallery" id="concepts" aria-labelledby="concepts-title">
        <div className="concept-gallery-heading">
          <p className="eyebrow eyebrow--gold">KOVΛ · CONCEPTS FOR MEMBERS</p>
          <h2 id="concepts-title">Places we are learning to build.</h2>
          <p>Conceptual interiors for the Hall and Chapel, the Lodge retreat and Shard Spaces, and the Service Vitrine. Blueprints are entrusted in seasons, as responsibility is demonstrated.</p>
        </div>
        <div className="concept-grid">
          <figure className="concept-card concept-card--wide">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/concepts/kova-hall-chapel.webp")} alt="Kova Hall and Chapel concept with vitrine, hall tables and circular sky-blue chapel" loading="lazy" />
            <figcaption><strong>Hall &amp; Chapel</strong><span>Working heart, quiet heart, jewel box at the door. No pulpit, no throne.</span></figcaption>
          </figure>
          <figure className="concept-card concept-card--wide">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/concepts/kova-lodge-retreat.webp")} alt="Kova Resort relaxation spa with indoor pool, daybeds, waterfall and sauna" loading="lazy" />
            <figcaption><strong>Resort</strong><span>Relaxation spa — partner resorts carry overflow, Kova issues the package.</span></figcaption>
          </figure>
          <figure className="concept-card concept-card--wide">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/concepts/kova-lodge-exterior.webp")} alt="Kova Lodge exterior concept with aligned bedroom picture windows, black slat ground floor and brushed metal symbol" loading="lazy" />
            <figcaption><strong>Lodge Exterior</strong><span>Room windows that make sense: one wide picture window per bedroom. Partner resorts carry overflow.</span></figcaption>
          </figure>
          <figure className="concept-card concept-card--wide">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/concepts/kova-lodge-service-desk.webp")} alt="Kova Lodge lobby service desk concept with illuminated quilted front, wood wall and brushed metal symbol" loading="lazy" />
            <figcaption><strong>Lodge Service Desk</strong><span>Marble desk, warm wood, lounge beyond — the same lobby you see from the street.</span></figcaption>
          </figure>
          <figure className="concept-card concept-card--wide">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/concepts/kova-lodge-lounge.webp")} alt="Kova Lodge lounge deeper inside with fireplace, cafe counter and service desk beyond" loading="lazy" />
            <figcaption><strong>Lodge Lounge</strong><span>Deeper in: fireplace, cafe counter, room to linger.</span></figcaption>
          </figure>
          <figure className="concept-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/concepts/kova-vitrine.webp")} alt="Kova Service Vitrine concept with rounded glass cases and steel-and-quartz emblem" loading="lazy" />
            <figcaption><strong>Service Vitrine</strong><span>Luxurious, mysterious, delightfully corporate.</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="member-sections" aria-label="Kova member sections">
        {memberSections.map(([id, title, copy]) => (
          <article className="member-section" id={id} key={id}>
            <p className="eyebrow eyebrow--gold">KOVΛ</p>
            <h2>{title}</h2>
            <p>{copy}</p>
            {id === "prize-pool" && <Link href="/" className="pill pill--gold">Browse catalogue</Link>}
            {id === "services-work" && <><Link href="/vitrine" className="pill">◇ Service Vitrine</Link> <Link href="/tea" className="pill">Teahouse Tea</Link> <Link href="/join" className="pill">Join / recruiting</Link></>}
          </article>
        ))}
      </section>
    </>
  );
}
