import { Catalogue } from "@/components/Catalogue";
import { RingGemHero } from "@/components/RingGemHero";
import { publicCatalogue } from "@/lib/catalogue";

export default function HomePage() {
  return (
    <>
      <section className="hero hero--shop">
        <RingGemHero variant="shop" />
        <p className="kova-wordmark">KovΛ</p>
        <h1>Stay a while. Dream a little.</h1>
        <p>The catalogue is open. The exchange is for members.</p>
      </section>
      <Catalogue items={publicCatalogue()} />
    </>
  );
}
