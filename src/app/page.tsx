import Link from "next/link";
import { Catalogue } from "@/components/Catalogue";
import { ClubBackground } from "@/components/ClubBackground";
import { publicCatalogue } from "@/lib/catalogue";
import { assetPath } from "@/lib/site";
const shelves=[["Fundraising","#fundraising"],["Teahouse Tea","#teahouse-tea"],["Service Vitrine","/vitrine"],["Apple","#apple"],["Louis Vuitton","#louis-vuitton"],["Jewelry","#jewelry"],["Men's Formal","#mens-formal"],["Women's Most Requested","#womens-most-requested"],["Men's Most Requested","#mens-most-requested"],["Tokyo Brands","#tokyo-brands"],["Okayama Brands","#okayama-brands"],["Tech","#tech"],["Media Equipment","#media-equipment"],["Supermarket · shelf-stable","#supermarket"],["Yachts","#yachts"],["Vehicles","#vehicles"],["Coins","#coins"],["Rare Plush","#rare-plush"],["Intimates","#intimates"],["Wish Gallery","#wish-gallery"],["Popularity","#popularity"],["Blog + Vlogs","/blog"],["The Zine","/zine"]] as const;
export default function HomePage(){return <>
<section className="shop-hero" aria-labelledby="catalogue-title"><div className="shop-hero-scene" aria-hidden="true"><ClubBackground variant="shop" /></div><div className="shop-hero-copy">
<p className="eyebrow eyebrow--gold">GALLERY INDEX · ギャラリー索引</p><h1 id="catalogue-title">Gallery Index</h1><p className="kova-wordmark">KovΛ</p>
<p className="hero-lede">Stay a while. Dream a little. Browse and react freely — no login needed. Aero is free to join; Kova is paid membership.</p>
<p className="wip-note">Work in progress — expected fully operational March 2027. Static preview here; live login, database, comments, reactions, newsletter signup, admin and member rooms are saved for the March release or domain launch.</p>
<div className="hero-actions"><Link href="/join" className="pill pill--gold">Join / recruiting →</Link><Link href="/tea" className="pill pill--white">Teahouse Tea</Link><Link href="/zine" className="pill">The Zine</Link><Link href="/blog" className="pill">Blog + vlogs</Link></div>
</div></section>
<section className="recruit-strip" aria-label="Access tiers">
<article><strong>Public</strong><span>Gallery Index, catalogue reactions, blog reading, The Zine.</span></article>
<article><strong>Aero · free</strong><span>Free sign-up/login, creator blog + vlog pathway, employment interest. Threads quick login in the full Space.</span></article>
<article><strong>Kova · paid</strong><span>Paid membership with initial fee, exchange, members rooms. Employment can cover dues.</span></article></section>
<section className="feature-grid" aria-label="Tea, vitrine and first enterprise member">
<article className="feature-card feature-card--tea"><img src={assetPath("/catalogue/wasteland-snow-bud-1.webp")} alt="Wasteland Snow Bud jasmine tea gift tin" /><div>
<p className="eyebrow eyebrow--gold">TEAHOUSE TEA · CONCEPT</p><h2>A luxurious bespoke gift</h2>
<p>Sourced in the centuries-old tradition of fine Chinese tea. Customer price includes shipping and the Kova 3.0% fee (3.0% Kova + OpenLogi actual logistics) — no separate shipping charge.</p>
<p>Kova buys the inventory; the tea house ships only to Kova, is paid directly before shipping, and may accept or decline each inventory order.</p>
<div className="hero-actions"><Link href="/tea" className="pill pill--gold">Tea terms →</Link><a className="pill pill--white" href="https://aero-kova.stores.jp/" target="_blank" rel="noreferrer">Temporary sales site ↗</a></div>
<p className="muted">Tea not yet for sale pending product, labelling and import details.</p></div></article>
<article className="feature-card feature-card--vitrine"><img src={assetPath("/concepts/kova-vitrine-storefront.webp")} alt="KovΛ Service Vitrine concept storefront with ring-and-gem totem and glass cases" /><div>
<p className="eyebrow eyebrow--gold">SERVICE VITRINE · CONCEPT</p><h2>The jewel box at the door</h2>
<p>Hero pieces in glass, quiet service, certified hosts. First enterprise member — a tea house — recruited by administrative action, free of charge.</p>
<div className="hero-actions"><Link href="/vitrine" className="pill pill--gold">Service Vitrine →</Link><Link href="/join" className="pill pill--white">Join / recruiting</Link></div></div></article><article className="feature-card feature-card--fundraising"><div><p className="eyebrow eyebrow--sky">FUNDRAISING</p><h2>Stage 1 · Aero preview</h2><p><strong>¥0</strong> of <strong>¥50,000</strong> · Kova film $0 of $100,000.</p><div className="progress progress--sky" aria-label="Fundraising progress 0 percent"><span style={{width:"0%"}}/></div><div className="hero-actions"><a href="#fundraising" className="pill pill--sky">Fundraising ladder →</a><Link href="/join" className="pill pill--white">Join / recruiting</Link></div></div></article></section>
<nav className="shelf-index" id="shelves" aria-label="Gallery shelves">{shelves.map(([label,href])=>href.startsWith("/")?<Link key={label} href={href}>{label}</Link>:<a key={label} href={href}>{label}</a>)}</nav>
<Catalogue items={publicCatalogue()} />
<section className="info-block comments-block" id="comments" aria-label="Comments"><p className="eyebrow eyebrow--gold">COMMENTS · REACTIONS</p><h2>Dream out loud, soon</h2><p>Gallery comments, reactions and lux tips live in the full Space. In this static GitHub preview they are saved for the March release or domain launch — browse, tap a card, and heart pieces to your wishlist meanwhile.</p></section>
<section className="shop-footer-blocks" id="fundraising" aria-label="Baubles, fundraising and joining">
<article className="info-block info-block--rate"><p className="eyebrow eyebrow--gold">KOVA BAUBLES · LUX</p><h2>1 bauble = ¥10,000</h2><p>≈ NT$2,000 ≈ HK$500. 1 lux = ¥100 · 100 lux = 1 bauble.</p><p>Members pledge what they can and are rewarded with baubles at a desk-set threshold. Catalogue and exchange are fundraising for Kova — not a bauble shop. Brand pieces are baubles-only here.</p><div className="hero-actions"><Link href="/join" className="pill pill--gold">Start joining</Link><a className="pill pill--white" href="https://aero-kova.stores.jp/" target="_blank" rel="noreferrer">Lux Array ↗</a></div></article>
<article className="info-block info-block--aero"><p className="eyebrow eyebrow--sky">FUNDRAISING LADDER</p><h2>Stage 1 · Aero preview</h2><p><strong>¥0</strong> of <strong>¥50,000</strong> raised · 0%</p><div className="progress" aria-label="Aero Stage 1 progress 0 percent"><span style={{width:"0%"}}/></div>
<ul className="ladder-list"><li>Stage 1 · ¥50,000 — Aero preview</li><li>Stage 2 · ¥500,000 — operating + enquiries</li><li>Stage 3 · ¥1,000,000 — licence decision</li><li>Stage 4 · ¥5,000,000 — Type 3 pathway</li></ul>
<p>Aero tours stay behind the staged ladder. No paid bookings yet. Kova film pot $0 of $100,000.</p><Link href="/aero" className="pill pill--sky">Aero →</Link></article></section>
</>;}
