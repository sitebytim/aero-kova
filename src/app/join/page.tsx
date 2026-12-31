import Link from "next/link";
export const metadata={title:"Join Aero & Kova",description:"Recruiting: public Gallery Index, free Aero account, paid Kova membership, creator and employment pathways."};
export default function JoinPage(){return <section className="simple-page">
<p className="eyebrow eyebrow--gold">RECRUITING · NOW OPENING</p><h1>Join Aero &amp; Kova</h1>
<p className="hero-lede">Kova united, Kova distinguished. Start free, contribute, grow into membership.</p>
<div className="tier-grid">
<article className="info-block"><h2>1 · Look around</h2><p>Public: Gallery Index, catalogue reactions, blog, The Zine. No login.</p><Link className="pill pill--white" href="/">Gallery Index</Link></article>
<article className="info-block info-block--aero"><h2>2 · Aero free account</h2><p>Free sign-up/login. Blog, vlog reviews, creator test cohort, employment and modeling interest. Creators keep 70%, Kova 30% on attributable affiliate/sponsored/ad revenue; wages and lux tips are never split. No income or job promised until the desk confirms.</p><Link className="pill pill--sky" href="/register">Register interest</Link></article>
<article className="info-block"><h2>3 · Kova membership</h2><p>Paid membership with an initial fee. Tier 1 provisional ¥490,000 covers uniform + self-employment devices, final fee by Allen/committee. Employment is how dues and reasonable catalogue purchasing power are covered — nobody is judged for working for Aero or volunteering at Kova.</p><p>Cannot afford it yet? Aero employment, modeling, blogging/vlogs/reviews, sponsored commissions and lux tips toward membership are the pathway.</p><Link className="pill pill--gold" href="/kova">Kova →</Link></article>
</div>
<article className="info-block"><h2>Talk to the founder desk</h2><p>Recruiting now. Message on Threads, say Aero free, Kova member, creator, model, or employment — and your city.</p><div className="hero-actions"><a className="pill pill--gold" href="https://www.threads.net/@timeismoneyjunior" target="_blank" rel="noreferrer">Threads @timeismoneyjunior ↗</a><Link className="pill pill--white" href="/blog">Post a vlog guide</Link></div><p className="muted">20+ for member areas. No visa, job, income, financing or membership outcome is promised before desk confirmation.</p></article>
</section>}
