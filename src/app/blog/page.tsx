import Link from "next/link";
export const metadata={title:"Blog + Vlogs",description:"Public blog reading, free-account writing, Threads vlog flow, creator payout pathway."};
export default function BlogPage(){return <section className="simple-page">
<p className="eyebrow eyebrow--gold">BLOG · PUBLIC READ</p><h1>Blog + Vlogs</h1>
<p className="hero-lede">Read freely. Free Aero accounts write blogs and post vlog reviews — travel, product, food, service.</p>
<p className="wip-note">Work in progress — expected fully operational March 2027. Live posting, comments and payouts live in the full Space; this static page is the guide.</p>
<div className="tier-grid">
<article className="info-block"><h2>Post a vlog</h2><ol className="steps"><li>Open your video in Threads.</li><li>Tap Share → Copy link.</li><li>Paste the link into Vlog media, add title + notes.</li><li>Draft or publish — it streams from Threads, original link kept.</li></ol><p>YouTube, Vimeo, Facebook, Instagram and TikTok video links work the same way. Nothing uploads here.</p></article>
<article className="info-block"><h2>Creator pathway</h2><p>Creator test cohort: 12 creators + 12 Android testers. Sponsored work disclosed 広告/PR. 70% creator / 30% Kova on attributable affiliate, sponsored, model-post and ad revenue; wages and lux tips never split. Payout daily, weekly or month-end once confirmed earnings clear. No income promised.</p><Link className="pill pill--gold" href="/join">Apply via Join</Link></article>
<article className="info-block"><h2>Editorial lanes</h2><p>Old-book recipes, health + slim-model fitness, relationships, celebrity, charm, intuition, CIA FOIA documents, rabbit holes claim-vs-evidence, sales psychology, passive income — honest, sourced.</p><Link className="pill pill--white" href="/zine">Read The Zine</Link></article>
</div></section>}
