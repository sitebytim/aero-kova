import Link from "next/link";
import { Catalogue } from "@/components/Catalogue";
import { ClubBackground } from "@/components/ClubBackground";
import { publicCatalogue } from "@/lib/catalogue";

export default function HomePage() {
  return (
    <>
      <section className="shop-hero" aria-labelledby="catalogue-title">
        <div className="shop-hero-scene" aria-hidden="true">
          <ClubBackground variant="shop" />
        </div>
        <div className="shop-hero-copy">
          <p className="eyebrow eyebrow--gold">SHOP · 商店</p>
          <h1 id="catalogue-title">Catalogue</h1>
          <p className="kova-wordmark">KovΛ</p>
          <p className="hero-lede">Stay a while. Dream a little. The catalogue is open; the exchange is for members.</p>
          <div className="hero-actions">
            <Link href="/register" className="pill pill--gold">Become a member</Link>
            <Link href="/login" className="pill pill--white">Log in</Link>
          </div>
        </div>
      </section>

      <Catalogue items={publicCatalogue()} />

      <section className="shop-footer-blocks" aria-label="Baubles, membership and Aero stage">
        <article className="info-block info-block--rate">
          <p className="eyebrow eyebrow--gold">KOVA BAUBLES</p>
          <h2>1 bauble = ¥10,000</h2>
          <p>≈ NT$2,000 ≈ HK$500, rounded for exchange.</p>
          <p>Members pledge what they can and are rewarded with baubles when they meet a threshold set by the desk. The catalogue and exchange are fundraising for Kova.</p>
          <div className="hero-actions">
            <Link href="/register" className="pill pill--gold">Become a member</Link>
            <Link href="/login" className="pill pill--white">Log in</Link>
          </div>
        </article>
        <article className="info-block info-block--aero">
          <p className="eyebrow eyebrow--sky">AERO · OPENING SOON</p>
          <h2>Stage 1 · Aero preview</h2>
          <p><strong>¥0</strong> of <strong>¥50,000</strong> raised · 0%</p>
          <div className="progress" aria-label="Aero Stage 1 progress 0 percent"><span style={{ width: "0%" }} /></div>
          <p>Aero stays behind the staged fundraising ladder. No paid bookings are taken yet.</p>
          <Link href="/aero" className="pill pill--sky">Aero →</Link>
        </article>
      </section>
    </>
  );
}
