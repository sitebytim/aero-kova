import Link from "next/link";
import WeirdFacts from "@/components/WeirdFacts";
import WeirdPcShop from "@/components/WeirdPcShop";
import "./weird-world.css";

export const metadata = {
  title: "Weird World — High-Level Science Rabbit Hole",
  description: "Deeper down the 90s rabbit hole: flashy, tacky, psychedelic high-level science. Kova members rabbit hole.",
  robots: { index: false, follow: false },
};

const ARTICLES = [
  { tag: "QUANTUM", title: "Entanglement Is Not a Telephone", body: "Two particles, one shared state, zero faster-than-light messages. Bell tests keep ruling out local hidden variables — the universe is weirder than Einstein wanted, but relativity still holds the phone lines." },
  { tag: "ASTROPHYSICS", title: "Black Holes Evaporate (Slowly)", body: "Hawking radiation means a stellar black hole takes around 10^67 years to evaporate. The information paradox — what happens to what fell in — is still an open fight among physicists." },
  { tag: "EXTREMOPHILES", title: "Tardigrades Survived Open Space", body: "Water bears endured vacuum, cosmic radiation and near-absolute-zero in orbit experiments, then revived. Cryptobiosis: they dry into a glass-like tun and wait out the apocalypse." },
  { tag: "DEEP SEA", title: "The Ocean Glows Back", body: "Most deep-sea animals make their own light. Bioluminescence is camouflage, lure, alarm and language in a world the sun never reaches." },
  { tag: "CONDENSED MATTER", title: "Time Crystals Tick Without Energy", body: "Driven quantum systems can settle into a rhythm that repeats at a fraction of the drive frequency — order in time, not just space. First proposed 2012, now made in labs." },
  { tag: "NEUROSCIENCE", title: "Your Brain Predicts, Then Checks", body: "Perception is largely controlled hallucination: cortex predicts the world, senses correct the errors. Optical illusions are the prediction showing through." },
];

export default function WeirdWorldPage() {
  return (
    <section className="weirdworld" aria-label="Weird World high-level science rabbit hole">
      <div className="ww-shell">
        <p className="ww-eyebrow">CYBERZONE &rsquo;99 · DEEPER DOWN THE RABBIT HOLE · KOVA MEMBERS</p>
        <h1 className="ww-title">🌀 WEIRD WORLD 🌀</h1>
        <p className="ww-sub">High-level science, maximum tacky. The deeper the 90s rabbit hole goes,
          the flashier, more retro and more psychedelic the links get. Articles are stubs —
          full dispatches arrive with the March live stack.</p>
        <p className="ww-gifs" aria-hidden="true">
          <img src="../../catalogue/gif-ufo.gif" alt="" /><img src="../../catalogue/gif-alien.gif" alt="" />
          <img src="../../catalogue/gif-globe.gif" alt="" /><img src="../../catalogue/gif-starfield.gif" alt="" />
          <img src="../../catalogue/gif-cd.gif" alt="" />
        </p>
        <div className="ww-grid">
          {ARTICLES.map((a) => (
            <article key={a.title} className="ww-card">
              <p className="ww-tag">★ {a.tag} ★</p>
              <h2>{a.title}</h2>
              <p>{a.body}</p>
            </article>
          ))}
        </div>
        <WeirdPcShop />
        <WeirdFacts />
        <p className="ww-note"><Link href="/retro">← Back to Cyberzone &rsquo;99</Link> ·{" "}
          <Link href="/retro/hot-links">🔥 Hot Links ladies&rsquo; special catalogue</Link></p>
      </div>
    </section>
  );
}
