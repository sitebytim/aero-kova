"use client";
import { useMemo, useState } from "react";

type Fact={cat:string;title:string;meta:string;body:string;verdict:string};
const FACTS:Fact[]=[
{cat:"Pop Culture Psychology",title:"Baader-Meinhof Phenomenon (Frequency Illusion)",meta:"Terry Mullen 1994 · Arnold Zwicky 2005",body:"After noticing a new word or concept, shifted attention makes it seem everywhere though frequency has not changed. Mullen noticed Baader-Meinhof gang references repeatedly within 24 hours of first learning of them.",verdict:"✓ DOCUMENTED"},
{cat:"Pop Culture Psychology",title:"The Mandela Effect",meta:"Fiona Broome 2009",body:"Large groups share vivid false memories — Mandela dying in prison in the 1980s (he died 2013), Vader's line, the Monopoly Man's missing monocle.",verdict:"✓ DOCUMENTED PHENOMENON"},
{cat:"Pop Culture Psychology",title:"The Doorway Effect",meta:"Gabriel Radvansky, Notre Dame",body:"Doorways act as event boundaries; the brain archives the previous room's goals. Hence entering a room and forgetting why.",verdict:"✓ DOCUMENTED"},
{cat:"Pop Culture Psychology",title:"Rubber Hand Illusion",meta:"Cognitive psychology experiment",body:"Brushing a hidden real hand and visible fake hand together merges the fake into body sense within about a minute; participants react as if it is theirs.",verdict:"✓ DOCUMENTED"},
{cat:"Psychic & Intelligence",title:"The “Giggle Factor”",meta:"U.S. Army Stargate Project · Joseph McMoneagle",body:"Skepticism toward remote viewing was so high insiders joked: “I wouldn't want to be found dead next to a psychic.”",verdict:"✓ DOCUMENTED PHRASE · ABILITY UNPROVEN"},
{cat:"Psychic & Intelligence",title:"Operation Semipalatinsk (1974)",meta:"CIA · Pat Price · PNUTS site",body:"For an early operational task Price described a suspected Soviet underground nuclear site, reporting a “gigantic crane moving back and forth” on rails.",verdict:"◐ SESSION DOCUMENTED · ACCURACY DEBATED"},
{cat:"Psychic & Intelligence",title:"The Giant Submarine Prediction",meta:"NSC · Joe McMoneagle",body:"McMoneagle claimed to view a massive Soviet submarine built far from water; officials doubted it, yet asked him to predict its launch.",verdict:"◐ CLAIM, RETOLD BY PARTICIPANTS"},
{cat:"Psychic & Intelligence",title:"CIA Missing Plane Consultation",meta:"Stansfield Turner · Jimmy Carter, GQ 2005",body:"Carter said the CIA once consulted a California woman claiming psychic powers to locate a missing plane.",verdict:"◐ ANECDOTE DOCUMENTED · EFFICACY UNPROVEN"},
{cat:"Alien Cults",title:"The Aetherius Society",meta:"George King, London 1954",body:"King claimed telepathic messages from Master Aetherius and meeting a Venusian Jesus on Holdstone Down. Members wear red robes under blue lights for Operation Prayer Power with a prayer battery.",verdict:"◐ BELIEFS DOCUMENTED AS BELIEFS"},
{cat:"Alien Cults",title:"Raëlism & the Clone Claim",meta:"UFO religion · December 2002",body:"Teaches humanity was created by extraterrestrials. Affiliated scientists claimed the first human clone baby in 2002, sparking outrage and cloning-ban calls.",verdict:"⚠ CLONE CLAIM NEVER VERIFIED"},
{cat:"MUFON",title:"Origins (1969)",meta:"Quincy, Illinois · May 31, 1969",body:"Founded as Midwest UFO Network, renamed Mutual UFO Network in 1973 as it expanded internationally.",verdict:"✓ DOCUMENTED"},
{cat:"MUFON",title:"Amateur Investigator Training",meta:"~500 field investigators / 5,000 members (2022)",body:"Unpaid volunteers pass a background check and exam based on a 265-page manual.",verdict:"✓ DOCUMENTED"},
{cat:"MUFON",title:"Paywalled Public Records",meta:"Merchandise + members-only data",body:"Despite a public-education mission, much of MUFON's UFO record data sits behind a members-only paywall.",verdict:"◐ REPORTED"},
{cat:"MUFON",title:"Leadership Controversies",meta:"Jan Harzan · 2013 / July 2020",body:"Harzan claimed a humming alien visited him as a child; in 2020 he was removed after arrest in Newport Beach for soliciting an undercover officer posing as 13.",verdict:"✓ DOCUMENTED"},
{cat:"MUFON",title:"Nebraska Archival Audit",meta:"E.A. Kral investigations",body:"Of dozens of investigated sightings only three or four stayed unexplained — none concluded extraterrestrial.",verdict:"◐ REPORTED AUDIT"},
{cat:"Foreign Studies",title:"Torsion Field Physics",meta:"USSR · Akimov & Shipov",body:"Claimed spin creates a torsion field carrying information at least 10^9× light speed, enabling FTL comms, propellantless propulsion, ESP and levitation.",verdict:"⚠ PSEUDOSCIENCE — REJECTED"},
{cat:"Foreign Studies",title:"Causal Mechanics / “Time Density”",meta:"USSR · Nikolai Kozyrev",body:"Time as physical rotational energy flow linking objects instantly; poetry/emotion allegedly disturbed equipment more than maths.",verdict:"⚠ NOT ACCEPTED BY PHYSICS"},
{cat:"Foreign Studies",title:"Kozyrev's Mirrors",meta:"Siberian Branch / ISRICA, late 1980s–",body:"Concave aluminium cylinders said to weaken local magnetic field and reflect thought energy; mental-image experiments across 12 countries, ~5,000 participants, altered states claimed.",verdict:"⚠ UNPROVEN"},
{cat:"Foreign Studies",title:"Water Crystal & Rice Experiments",meta:"Japan · Masaru Emoto, 1990s–2000s",body:"Words, music and prayer allegedly made symmetrical ice crystals; kind words allegedly slowed cooked-rice decay over 30 days.",verdict:"⚠ PSEUDOSCIENCE — BLINDED REPLICATIONS FAIL"},
{cat:"Pop Culture Psychology",title:"The “Reducing Valve” (Filter Theory of Consciousness)",meta:"Aldous Huxley, The Doors of Perception (1954) · C.D. Broad (1949) · Henri Bergson, Matter and Memory (1896)",body:"Brain, nervous system and sense organs are “in the main eliminative and not productive”: a survival-oriented reducing valve filtering out vast perception and memory — shutting down “Mind at Large” so the organism is not overwhelmed and can focus on biological survival. Consciousness naturally clamps unfiltered channels as a protective operating requirement.",verdict:"◐ PHILOSOPHICAL MODEL · NOT EMPIRICAL PROOF"},
{cat:"Pop Culture Psychology",title:"The Sheep-Goat Effect",meta:"Gertrude R. Schmeidler · ESP and Personality Patterns (Yale University Press, 1958, with R.A. McConnell)",body:"Parapsychology participants split into “sheep” (believers) and “goats” (skeptics); Schmeidler reported statistically significant but small scoring differences by belief and attitude. Mainstream science notes parapsychology broadly lacks replicability.",verdict:"◐ REPORTED SMALL EFFECT · REPLICABILITY CONTESTED"},
{cat:"Animal Telepathy Claims",title:"The Backster Effect (“Primary Perception” in Plants)",meta:"Cleve Backster, former CIA polygraph specialist · 2 February 1966",body:"Backster attached polygraph electrodes to a Dracaena fragrans massangeana houseplant and claimed the tracing spiked when he merely thought about burning a leaf, without touching plant or equipment. He named it “primary perception” and later tested yogurt bacteria, eggs and human sperm.",verdict:"⚠ LARGELY DISCREDITED — REPLICATIONS FAILED"},
{cat:"Animal Telepathy Claims",title:"Anticipatory Behavior in Dogs (The “Jaytee” Experiments)",meta:"Rupert Sheldrake with Pamela Smart, 1990s · Wiseman, Smith & Milton (1998)",body:"Jaytee appeared to wait by a window or door when his owner set off home, even at non-routine times in unfamiliar vehicles; videotaped tests aimed to rule out routine, sound cues and selective memory. Skeptical videotaped replications with randomly chosen return times challenged that interpretation.",verdict:"◐ CONTESTED — SKEPTICAL REPLICATIONS CHALLENGE CLAIM"},
];
const CATS=["All",...Array.from(new Set(FACTS.map(f=>f.cat)))];
export default function WeirdFacts(){
 const [q,setQ]=useState("");const [cat,setCat]=useState("All");
 const shown=useMemo(()=>FACTS.filter(f=>(cat==="All"||f.cat===cat)&&(f.title+" "+f.meta+" "+f.body+" "+f.verdict).toLowerCase().includes(q.toLowerCase())),[q,cat]);
 return <section aria-label="Weird Facts Database" className="ww-facts">
  <h2 className="ww-facts-title">★ WEIRD FACTS DATABASE ★</h2>
  <p className="ww-sub">{FACTS.length} entries · pop culture psychology & consciousness filters, animal telepathy claims, psychic intelligence programs, alien cults, MUFON, unconventional foreign studies. Every entry fact-checked and flagged — documented, claim, or pseudoscience.</p>
  <div className="ww-controls">
   <input aria-label="Search weird facts" placeholder="SEARCH THE DATABASE…" value={q} onChange={e=>setQ(e.target.value)} />
   {CATS.map(c=><button key={c} type="button" aria-pressed={cat===c} className={cat===c?"ww-chip active":"ww-chip"} onClick={()=>setCat(c)}>{c}</button>)}
  </div>
  <p className="ww-count">SHOWING {shown.length} / {FACTS.length} FILES</p>
  <div className="ww-grid">{shown.map(f=><article key={f.title} className="ww-card">
   <p className="ww-tag">★ {f.cat.toUpperCase()} ★</p><h3>{f.title}</h3>
   <p className="ww-meta">{f.meta}</p><p>{f.body}</p>
   <p className="ww-verdict">{f.verdict}</p></article>)}</div>
  {shown.length===0&&<p className="ww-sub">NO FILES MATCH. THE TRUTH IS ELSEWHERE — TRY ANOTHER SEARCH.</p>}
 </section>;
}
