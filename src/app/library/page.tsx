import Link from "next/link";
export const metadata={title:"Library — Cookbook Shelf",description:"Indonesian, Cambodian, seitan and pescatarian cookbooks listed for study, borrow or secondhand. Zine recipe policy."};
const BOOKS=[
["Indonesian","The Indonesian Vegetarian Table","80 plant-based regional dishes; jackfruit rendang, gado-gado."],
["Indonesian","The Classic Indonesian Kitchen Cookbook","150 homestyle staples; swap freely with tempeh or tofu."],
["Cambodian","The Food & Cooking of Cambodia","60+ Khmer recipes, 250+ step-by-step colour photographs."],
["Cambodian","My Cambodia","100+ Khmer and Cambodian-American recipes, ebook."],
["Seitan","Bringing Home the Seitan","100 high-protein wheat-meat recipes and texture technique."],
["Seitan","プロのベジミートレシピ","Japanese digital guide, 88 soy-meat, tofu, yuba and fu recipes."],
["Pescatarian","The Ultimate International Fish Cookbook","100+ global seafood dishes with technique guides."],
["Pescatarian","Fish-tastic!","100 adaptable fish recipes, photographed step by step."],
["Pescatarian","Pescatarian Cookbook","Easy fish, seafood and vegetarian meals in one volume."],
];
export default function LibraryPage(){return <section className="simple-page">
<p className="eyebrow eyebrow--gold">LIBRARY · TUTORIALS</p><h1>Cookbook Shelf</h1>
<p className="hero-lede">Indonesian, Cambodian, seitan and pescatarian cooking — the books behind The Zine&rsquo;s pop-culture recipe lanes.</p>
<p className="wip-note">Listed, not copied. Borrow from the library or buy secondhand first; no book text or recipes are reproduced here. Zine recipes are originals in our own words.</p>
<div className="tier-grid">
{BOOKS.map(([lane,title,note])=><article key={title} className="info-block"><h2>{title}</h2><p><strong>{lane}.</strong> {note}</p><p>Borrow / secondhand.</p></article>)}
</div>
<article className="info-block"><h2>Free photo-backed hubs</h2><p>Vegan Punks and PisangSusu.com (Indonesian), Messy Vegan Cook and Vegan Food Quest (Khmer), Yup, It&rsquo;s Vegan and Elephantastic Vegan (seitan) — browse alongside the books.</p></article>
<article className="info-block"><h2>Recipe policy</h2><p>Pescatarian, vegan and vegetarian is the house table. If a classic Italian dish truly depends on red meat, halal ingredients are the standard; common ragù and sauce recipes are easy to find everywhere, so we skip them. Cultural staples like chicken or duck are likewise easy to find, with an occasional exception for a hard-to-find recipe — the best chicken dish ever earns its page.</p><Link className="pill pill--white" href="/zine">Read the recipe lanes in The Zine</Link></article>
</section>}
