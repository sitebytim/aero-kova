import Link from "next/link";
import { Catalogue } from "@/components/Catalogue";
import { ClubBackground } from "@/components/ClubBackground";
import { publicCatalogue } from "@/lib/catalogue";

const shelves=["Fundraising","Apple","Louis Vuitton","Jewelry","Men's Formal","Women's Most Requested","Men's Most Requested","Tokyo Brands","Okayama Brands","Tech","Media Equipment","Supermarket · shelf-stable","Yachts · Sanlorenzo + Japanese + Sailing","Vehicles","Coins","Rare Plush","Intimates","Wish Gallery","Popularity","Blog + Vlogs","The Zine"];
export default function HomePage(){
 return <>
  <section className="shop-hero" aria-labelledby="catalogue-title">
   <div className="shop-hero-scene" aria-hidden="true"><ClubBackground variant="shop" /></div>
   <div className="shop-hero-copy">
    <p className="eyebrow eyebrow--gold">GALLERY INDEX · ギャラリー索引</p>
    <h1 id="catalogue-title">Gallery Index</h1><p className="kova-wordmark">KovΛ</p>
    <p className="hero-lede">Stay a while. Dream a little. Browse and react freely — no login needed. Aero is free to join; Kova is paid membership.</p>
    <div className="hero-actions"><Link href="/join" className="pill pill--gold">Join / recruiting →</Link><Link href="/zine" className="pill pill--white">The Zine</Link><Link href="/blog" className="pill">Blog + vlogs</Link></div>
   </div>
  </section>
  <section className="recruit-strip" aria-label="Access tiers">
   <article><strong>Public</strong><span>Gallery Index, catalogue reactions, blog reading, The Zine.</span></article>
   <article><strong>Aero · free</strong><span>Free sign-up/login, creator blog + vlog pathway, employment interest.</span></article>
   <article><strong>Kova · paid</strong><span>Paid membership with initial fee, exchange, members rooms. Employment can cover dues.</span></article>
  </section>
  <nav className="shelf-index" aria-label="Gallery shelves">{shelves.map(s=><span key={s}>{s}</span>)}</nav>
  <Catalogue items={publicCatalogue()} />
  <section className="shop-footer-blocks" aria-label="Baubles, fundraising and joining">
   <article className="info-block info-block--rate"><p className="eyebrow eyebrow--gold">KOVA BAUBLES · LUX</p><h2>1 bauble = ¥10,000</h2><p>≈ NT$2,000 ≈ HK$500. 1 lux = ¥100 · 100 lux = 1 bauble.</p><p>Members pledge what they can and are rewarded with baubles at a desk-set threshold. Catalogue and exchange are fundraising for Kova — not a bauble shop. Brand pieces are baubles-only here.</p><div className="hero-actions"><Link href="/join" className="pill pill--gold">Start joining</Link><a className="pill pill--white" href="https://aero-kova.stores.jp/" target="_blank" rel="noreferrer">Lux Array ↗</a></div></article>
   <article className="info-block info-block--aero"><p className="eyebrow eyebrow--sky">FUNDRAISING</p><h2>Stage 1 · Aero preview</h2><p><strong>¥0</strong> of <strong>¥50,000</strong> raised · 0%</p><div className="progress" aria-label="Aero Stage 1 progress 0 percent"><span style={{width:"0%"}}/></div><p>Aero tours stay behind the staged ladder. No paid bookings yet. Kova film pot $0 of $100,000.</p><Link href="/aero" className="pill pill--sky">Aero →</Link></article>
  </section>
 </>;
}
