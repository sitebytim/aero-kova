import Link from "next/link";
import { assetPath } from "@/lib/site";
export const metadata={title:"Teahouse Tea",description:"Luxurious bespoke tea gift; customer price includes shipping, OpenLogi logistics and Kova 3.0% fee; Kova buys inventory."};
export default function TeaPage(){return <section className="simple-page">
<p className="eyebrow eyebrow--gold">TEAHOUSE TEA · FIRST ENTERPRISE</p><h1>Teahouse Tea</h1>
<p className="hero-lede">A luxurious bespoke gift, sourced in the centuries-old tradition of fine Chinese tea.</p>
<figure className="feature-card feature-card--tea"><img src={assetPath("/catalogue/teahouse-tea-leaves.webp")} alt="Loose white tea leaves in hand" /><div>
<h2>Shipping included</h2><p>Customer pays one item price including shipping and the Kova 3.0% fee — total cut formula: 3.0% Kova + OpenLogi actual logistics. No separate shipping charge at checkout.</p><p>Price build: inventory + China-to-Kova shipping + OpenLogi actual (inbound/storage/pick-pack/delivery) + 3.0% Kova fee + STORES Free payment fee + import/tax/buffer, until the STORES plan is upgraded. OpenLogi storage/shipping is pay-as-you-go, planned — account not yet connected.</p>
<p>Kova buys the inventory. The tea house only ships to Kova in Japan — never directly to buyers — and is paid directly before shipping, not reimbursed and never fronting shipping.</p>
<p>Each inventory order is the seller’s choice to accept or decline. Declining cancels with no shipment and no penalty. Kova handles import, labelling, storage, buyer delivery and returns. Seller inventory and shipping money is protected — logistics, Kova and STORES fees are factored into the customer price, never taken from it.</p></div></figure>
<div className="tier-grid">
<article className="info-block"><h2>First enterprise member</h2><p>One desk-designated First Enterprise Member — a tea house — recruited by administrative action, free of charge. Seat stays desk-designated; public copy stays generic.</p><Link className="pill pill--gold" href="/join">Join / recruiting</Link></article>
<article className="info-block"><h2>Temporary sales site</h2><p>Until web design is finished, aero-kova.stores.jp is the temporary sales site. Tea is not yet for sale pending product, pack, labelling and import details.</p><a className="pill pill--white" href="https://aero-kova.stores.jp/" target="_blank" rel="noreferrer">aero-kova.stores.jp ↗</a></article>
<article className="info-block"><h2>Work in progress</h2><p>Aero &amp; Kova is still being built, expected fully operational March 2027. No tea price, stock, job, income or membership outcome is promised here.</p><Link className="pill pill--white" href="/vitrine">Service Vitrine</Link></article>
</div></section>}
