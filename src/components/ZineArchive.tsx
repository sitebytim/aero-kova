"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RECIPES } from "@/lib/recipes";

/* LINE 04 // NAPOLI — Daily Luxury Letter signal archive.
   Kaleido Neapolitan palette, E-ink day / Matrix night, Soft-Club FM.
   Static honesty: subscribers 00, queue and signals are local to this
   browser until the March live stack; no invented readers or prices. */

const PRESETS = [
  { id: "01: RAIN_METRO", status: "CH: Fmaj9 → Em7 // 82 BPM DRIFT", cutoff: 880, intervalMs: 4400,
    chords: [[174.61,220,261.63,329.63,392],[164.81,196,246.94,293.66,392],[146.83,174.61,220,261.63,329.63],[130.81,164.81,196,246.94,293.66]] },
  { id: "02: POSILLIPO_DUSK", status: "CH: Gsus4 → Dsus2 // 76 BPM COAST", cutoff: 1080, intervalMs: 4800,
    chords: [[196,261.63,293.66,392],[146.83,164.81,220,293.66],[164.81,220,246.94,329.63],[130.81,196,220,293.66]] },
  { id: "03: E-INK_DRIFT", status: "LOOP: A2 → E2 // LOW-PASS DRONE", cutoff: 640, intervalMs: 5600,
    chords: [[110,164.81,220,261.63],[110,146.83,196,246.94],[82.41,123.47,164.81,246.94],[98,146.83,196,246.94]] },
];

const COOKBOOKS = [
  { lane: "Indonesian", title: "The Indonesian Vegetarian Table", note: "80 plant-based regional dishes; jackfruit rendang, gado-gado." },
  { lane: "Indonesian", title: "The Classic Indonesian Kitchen Cookbook", note: "150 homestyle staples; swap freely with tempeh or tofu." },
  { lane: "Cambodian", title: "The Food & Cooking of Cambodia", note: "60+ Khmer recipes, 250+ step-by-step colour photographs." },
  { lane: "Cambodian", title: "My Cambodia", note: "100+ Khmer and Cambodian-American recipes, ebook." },
  { lane: "Seitan", title: "Bringing Home the Seitan", note: "100 high-protein wheat-meat recipes and texture technique." },
  { lane: "Seitan", title: "プロのベジミートレシピ", note: "Japanese digital guide, 88 soy-meat, tofu, yuba and fu recipes." },
  { lane: "Pescatarian", title: "The Ultimate International Fish Cookbook", note: "100+ global seafood dishes with technique guides." },
  { lane: "Pescatarian", title: "Fish-tastic!", note: "100 adaptable fish recipes, photographed step by step." },
  { lane: "Pescatarian", title: "Pescatarian Cookbook", note: "Easy fish, seafood and vegetarian meals in one volume." },
];
const FREE_HUBS = "Free photo-backed hubs to browse alongside: Vegan Punks and PisangSusu.com (Indonesian), Messy Vegan Cook and Vegan Food Quest (Khmer), Yup, It\u2019s Vegan and Elephantastic Vegan (seitan).";

const KIT = [
  { code: "ED-01 // PDF GUIDE", tone: "a", name: "Napoli 72H E-Ink Itinerary PDF",
    blurb: "Printable pocket guide to tailors, espresso bars, bookshops, and dusk viewpoints from Chiaia to Posillipo." },
  { code: "ED-02 // HTML/CSS", tone: "s", name: "Soft-Club Color E-Ink CSS Theme Pack",
    blurb: "Kaleido-inspired CSS variables, dot-matrix overlays, recipe cards, and Matrix Night mode ready to drop in." },
  { code: "ED-03 // BOOKLET", tone: "t", name: "Campania Pantry & Aperitivo Guide",
    blurb: "Essential pantry list, olive oil pairings, coastal cheeses, and six low-ABV citrus aperitivo builds." },
];

const TABS = [
  { id: "dispatches", label: "01 / DISPATCHES" },
  { id: "recipes", label: "02 / RECIPES" },
  { id: "kit", label: "03 / DIGITAL KIT" },
  { id: "signals", label: "04 / SIGNALS" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function ZineArchive() {
  const [matrix, setMatrix] = useState(false);
  const [audio, setAudio] = useState(false);
  const [tab, setTab] = useState<TabId>("dispatches");
  const [clock, setClock] = useState("--:--:--");
  const [toast, setToast] = useState("");
  const [queue, setQueue] = useState<string[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [psiOpen, setPsiOpen] = useState(false);
  const [signals, setSignals] = useState<{ handle: string; msg: string; time: string }[]>([]);
  const [playing, setPlaying] = useState(false);
  const [preset, setPreset] = useState(0);
  const [volume, setVolume] = useState(35);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clickCtx = useRef<AudioContext | null>(null);
  const synth = useRef<{ ctx: AudioContext; master: GainNode; filter: BiquadFilterNode;
    timer: ReturnType<typeof setInterval> | null; step: number; noise: AudioBufferSourceNode | null } | null>(null);

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Asia/Tokyo",
    }).format(new Date()));
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);
  useEffect(() => () => { if (synth.current?.timer) clearInterval(synth.current.timer); }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2800);
  };
  const click = (freq = 640) => {
    if (!audio) return;
    try {
      clickCtx.current ??= new AudioContext();
      const ctx = clickCtx.current; void ctx.resume();
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.65, ctx.currentTime + 0.045);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.06);
    } catch { /* audio is decoration */ }
  };

  const presetRef = useRef(0); presetRef.current = preset;
  const chord = () => {
    const s = synth.current; if (!s) return;
    const p = PRESETS[presetRef.current];
    const freqs = p.chords[s.step % p.chords.length]; s.step += 1;
    const now = s.ctx.currentTime, dur = (p.intervalMs / 1000) * 1.15;
    freqs.forEach((freq, i) => {
      const sine = s.ctx.createOscillator(), tri = s.ctx.createOscillator(), g = s.ctx.createGain();
      sine.type = "sine"; tri.type = "triangle";
      sine.frequency.value = freq; tri.frequency.value = freq;
      tri.detune.value = (i % 2 === 0 ? 1 : -1) * (3 + i * 1.1);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.16 / Math.sqrt(freqs.length), now + 0.9);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      sine.connect(g); tri.connect(g); g.connect(s.filter);
      sine.start(now); tri.start(now); sine.stop(now + dur + 0.08); tri.stop(now + dur + 0.08);
    });
  };
  const startSynth = () => {
    if (!synth.current) {
      const ctx = new AudioContext();
      const master = ctx.createGain(); master.gain.value = 0.0001;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass"; filter.Q.value = 0.8;
      const dL = ctx.createDelay(1), dR = ctx.createDelay(1);
      dL.delayTime.value = 0.34; dR.delayTime.value = 0.49;
      const fbL = ctx.createGain(), fbR = ctx.createGain();
      fbL.gain.value = 0.3; fbR.gain.value = 0.26;
      filter.connect(master); filter.connect(dL);
      dL.connect(fbL); fbL.connect(dR); dR.connect(fbR); fbR.connect(dL);
      dL.connect(master); dR.connect(master); master.connect(ctx.destination);
      synth.current = { ctx, master, filter, timer: null, step: 0, noise: null };
    }
    const s = synth.current; void s.ctx.resume(); s.step = 0;
    s.filter.frequency.setTargetAtTime(PRESETS[preset].cutoff, s.ctx.currentTime, 0.25);
    s.master.gain.cancelScheduledValues(s.ctx.currentTime);
    s.master.gain.linearRampToValueAtTime((volume / 100) * 0.28, s.ctx.currentTime + 0.8);
    if (!s.noise) {
      const len = s.ctx.sampleRate * 2, buf = s.ctx.createBuffer(1, len, s.ctx.sampleRate);
      const data = buf.getChannelData(0); let last = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; data[i] = (last + 0.02 * w) / 1.02; last = data[i]; data[i] *= 0.8; }
      const src = s.ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const bp = s.ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 950; bp.Q.value = 0.6;
      const ng = s.ctx.createGain(); ng.gain.value = 0.014;
      src.connect(bp); bp.connect(ng); ng.connect(s.master); src.start(); s.noise = src;
    }
    setPlaying(true);
    requestAnimationFrame(chord);
    if (s.timer) clearInterval(s.timer);
    s.timer = setInterval(chord, PRESETS[preset].intervalMs);
    showToast(`PLAYING: ${PRESETS[preset].id}`);
  };
  const stopSynth = () => {
    const s = synth.current; setPlaying(false);
    if (!s) return;
    if (s.timer) clearInterval(s.timer); s.timer = null;
    s.master.gain.cancelScheduledValues(s.ctx.currentTime);
    s.master.gain.exponentialRampToValueAtTime(0.0001, s.ctx.currentTime + 0.45);
    setTimeout(() => { if (synth.current?.noise) { try { synth.current.noise.stop(); } catch { /* stopped */ } synth.current.noise = null; } }, 500);
  };
  const cyclePreset = () => {
    const next = (preset + 1) % PRESETS.length; setPreset(next); presetRef.current = next;
    const s = synth.current;
    if (playing && s) {
      s.step = 0; s.filter.frequency.setTargetAtTime(PRESETS[next].cutoff, s.ctx.currentTime, 0.3);
      if (s.timer) clearInterval(s.timer);
      requestAnimationFrame(chord); s.timer = setInterval(chord, PRESETS[next].intervalMs);
      showToast(`PRESET: ${PRESETS[next].id}`);
    } else click(720);
  };


  const q = String(queue.length).padStart(2, "0");
  return (
    <section className={`zine2${matrix ? " matrix" : ""}`} aria-label="The Zine — LINE 04 Napoli archive">
      <div className="z-bar">
        <span className="z-row">
          <span className="z-chip"><span className="z-dot" aria-hidden="true" />L-04</span>
          <span>STN: VIA CHIAIA — POSILLIPO — AMALFI</span>
          <svg width="16" height="13" viewBox="0 0 20 16" aria-hidden="true">
            <rect x="1" y="11" width="3" height="4" fill="currentColor"/><rect x="6" y="8" width="3" height="7" fill="currentColor"/>
            <rect x="11" y="5" width="3" height="10" fill="currentColor"/><rect x="16" y="1" width="3" height="14" fill="currentColor" opacity=".35"/>
          </svg>
        </span>
        <span className="z-row">
          <span className="z-clock" aria-label={`Japan time ${clock}`}>{clock} JST</span>
          <button type="button" className="z-btn" aria-pressed={audio}
            onClick={() => { setAudio(!audio); showToast(audio ? "AUDIO FEED: MUTED" : "AUDIO FEED: SOFT CLICK ENABLED"); }}>
            AUDIO: {audio ? "ON" : "OFF"}
          </button>
          <button type="button" className="z-btn" aria-pressed={matrix}
            onClick={() => { setMatrix(!matrix); click(matrix ? 760 : 520);
              showToast(matrix ? "DISPLAY: E-INK DAY PAPER" : "DISPLAY: MATRIX NIGHT PHOSPHOR"); }}>
            {matrix ? "MATRIX NIGHT" : "E-INK DAY"}
          </button>
        </span>
      </div>

      <div className="z-synth">
        <span className="z-row">
          <button type="button" className="z-btn" aria-pressed={playing} onClick={playing ? stopSynth : startSynth}>
            {playing ? "[ ■ MUTE TAPE ]" : "[ ► SOFT-CLUB FM ]"}
          </button>
          <span className={`z-eq${playing ? " playing" : ""}`} aria-hidden="true">
            <span/><span/><span/><span/><span/><span/>
          </span>
          <button type="button" className="z-btn" onClick={cyclePreset} title="Cycle ambient chord preset">
            {PRESETS[preset].id}
          </button>
        </span>
        <span className="z-row">
          <span aria-live="off">{playing ? PRESETS[preset].status : `${PRESETS[preset].id.slice(4)} // STANDBY`}</span>
          <label htmlFor="zine-vol" style={{ margin: 0 }}>VOL: {volume}%</label>
          <input id="zine-vol" type="range" min="0" max="100" value={volume} aria-label="Ambient synth volume"
            onChange={(e) => { const v = Number(e.target.value); setVolume(v);
              const s = synth.current;
              if (playing && s) s.master.gain.setTargetAtTime((v / 100) * 0.28, s.ctx.currentTime, 0.08); }} />
        </span>
      </div>

      <div className="z-wrap">
        <div className="z-hero">
          <div className="z-spectrum" aria-hidden="true" />
          <div className="z-hero-grid">
            <div className="z-hero-main">
              <div className="z-tags">
                <span className="z-tag z-tag-a">COLOR E-INK EDITION</span>
                <span className="z-tag z-tag-t">NAPOLI LIFESTYLE</span>
                <span className="z-tag z-tag-s">DAILY 08:47 JST</span>
              </div>
              <h1>LINE 04 // NAPOLI ARCHIVE</h1>
              <p>Neapolitan soft-shoulder tailoring, slow coastal recipes, espresso rituals, and
                MiniDisc-era digital field guides — printed on a calm Kaleido-inspired color e-ink canvas.
                Daily Luxury Letter: Lunar New Year 6 Feb and Valentine&rsquo;s Day 14 Feb 2027,
                catalogue pieces in baubles only, Kova advertised in every issue.</p>
              <div className="z-row">
                <button type="button" className="z-btn" onClick={() => { setTab("dispatches"); click(); }}>READ DISPATCHES →</button>
                <button type="button" className="z-btn" onClick={() => { setTab("recipes"); click(); }}>OPEN RECIPES</button>
                <span style={{ marginLeft: "auto", color: "var(--muted)" }}>FREQ 104.8 MHz</span>
              </div>
            </div>
            <div className="z-hero-side">
              <div className="z-row" style={{ justifyContent: "space-between" }}>
                <div><div style={{ fontSize: 10, letterSpacing: ".12em", color: "var(--muted)" }}>COMPASS TELEMETRY</div>
                  <div style={{ fontFamily: "VT323,monospace", fontSize: "1.4rem" }}>NAP // 40.8° N</div></div>
                <svg width="48" height="48" viewBox="0 0 60 60" aria-hidden="true">
                  <circle cx="30" cy="30" r="26" fill="none" stroke="currentColor" strokeOpacity=".35"/>
                  <circle cx="30" cy="30" r="16" fill="none" stroke="var(--terra)" strokeOpacity=".6" strokeDasharray="3 3"/>
                  <circle cx="30" cy="30" r="4" fill="var(--amalfi)"/>
                  <g className="z-radar"><line x1="30" y1="30" x2="30" y2="4" stroke="currentColor" strokeWidth="1.5"/></g>
                </svg>
              </div>
              <div className="z-stats">
                <div className="z-stat z-card-s"><span>SUBSCRIBERS</span><b>00</b></div>
                <div className="z-stat z-card-t"><span>LOCAL QUEUE</span><b>{q}</b></div>
              </div>
              <div><div className="z-barcode" aria-hidden="true" />
                <div className="z-meta" style={{ marginTop: 4 }}><span>MD-74 // NAPOLI</span><span>40.8518° N, 14.2681° E</span></div>
              </div>
            </div>
          </div>
          <div className="z-ticker" aria-hidden="true"><div className="z-ticker-track">
            {[0,1].map((n) => <span key={n}>
              <span style={{ padding: "0 1.5rem" }}>DAILY LUXURY LETTER // LUNAR NEW YEAR 6 FEB 2027 //</span>
              <span style={{ padding: "0 1.5rem" }}>VALENTINE&rsquo;S 14 FEB // BAUBLES ONLY //</span>
              <span style={{ padding: "0 1.5rem" }}>AMALFI SLATE • VESUVIAN TERRACOTTA • SORRENTO SAGE • ESPRESSO UMBER //</span>
            </span>)}
          </div></div>
        </div>

        <div className="z-tabs">
          <div className="z-row" role="tablist" aria-label="Archive sections">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" id={`zine-tab-${t.id}`}
                aria-selected={tab === t.id} aria-controls={`zine-panel-${t.id}`}
                className="z-btn" onClick={() => { setTab(t.id); click(620); }}>{t.label}</button>
            ))}
          </div>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>VIEW: {tab.toUpperCase()}</span>
        </div>

        {tab === "dispatches" && (
          <div role="tabpanel" id="zine-panel-dispatches" aria-labelledby="zine-tab-dispatches">
            <article className="z-card z-card-t" style={{ marginBottom: "1rem" }}>
              <div>
                <div className="z-meta"><span className="z-tag z-tag-t">FOUNDER&rsquo;S NOTE · 2027-01-02</span><span>THOUGHTS, NOT DOCTRINE</span></div>
                <h2>Bred to Fail at Flight</h2>
                <p>A lot of advanced study and development looks like fiction to minds not well
                  labored in the field. The pyramids and African architecture are so advanced
                  people would rather believe aliens made them than accept the results of hard
                  work and mental effort over long, laborious spans of time.</p>
                {psiOpen && <>
                  <p>Martial artists control their organs in ways an undisciplined and
                    underdeveloped body simply cannot. Sleight of hand — a highly developed
                    skill of hand-eye coordination — is sold as entertainment. Pop culture
                    over-exaggerates what is typically possible in both martial arts and psi.
                    Nobody is blasting ki waves as an offensive beam projectile, but the heat
                    from the speed and friction of a high-speed jab your eyes can&rsquo;t track
                    may still cut your face if it barely misses you.</p>
                  <p>I think psychic phenomenon is an aspect of the human synapses that is
                    either highly understood to the point of being downplayed systematically
                    for predatory reasons, or our science isn&rsquo;t equipped to reconcile the
                    nature of psi with the scope of its parameters for verification. With
                    psychics, I think people do channel, but it is more like a tuning
                    frequency that sends you information you may not understand what to do
                    with — because disciplining the mind is difficult, and the subconscious
                    is being impressed upon by a world of information on a daily basis.</p>
                  <p>There could be people better at psi at such a level governance finds it
                    threatening and unruly. There are so many people in the world, they may
                    have studied the mind long enough to cultivate a stock of humans for the
                    greater population that is effectively inept at psi — like how chickens
                    were bred to fail at flight. This could have happened so long ago it is
                    practically legend to the people who inherited the power from the
                    original masters.</p>
                  <p>It is not out of the realm of possibility that psychics were either too
                    sensitive to inhumane acts of war, easily coerced, or simply unwilling to
                    fight, and were mostly hunted out of existence. Or maybe civilization
                    doesn&rsquo;t foster the needs of an effective psychic. These are my
                    thoughts, stored for worldbuilding — speculation, not established fact.
                    I should be writing my novel.</p>
                  <p>— Allen, founder</p>
                </>}
              </div>
              <div className="z-meta"><span>LINE 04 // FOUNDER DISPATCH</span>
                <button type="button" className="z-btn" aria-expanded={psiOpen}
                  onClick={() => { setPsiOpen(!psiOpen); click(psiOpen ? 560 : 740); }}>
                  {psiOpen ? "COLLAPSE NOTE −" : "READ THE NOTE +"}
                </button></div>
            </article>
            <div className="z-grid z-grid-2">
              <article className="z-card z-card-a">
                <div>
                  <div className="z-meta"><span className="z-tag z-tag-a">ISSUE 02 · 2026-12-31</span><span>SALES PSYCHOLOGY</span></div>
                  <h2>Red, gold, and arriving before the Eve</h2>
                  <p>First autonomous Daily Luxury Letter. TASAKI balance ring, Kaneko Optical,
                    Yamazaki 12 and Yoku Moku featured in baubles only — seasonal gifting
                    read through arrival timing, not discount noise.</p>
                  {expanded && <p>Look for unlined hopsack wool or washed Irish linen in muted mineral
                    tones — sea-glass slate, espresso umber, sun-baked terracotta. The soft-shoulder
                    <em> spalla camicia </em> jacket is this archive&rsquo;s tailoring thesis: shaped by
                    the body, never stiff padding, effortless from espresso to aperitivo.</p>}
                </div>
                <div className="z-meta"><span>VIA CHIAIA // ARCHIVE</span>
                  <button type="button" className="z-btn" aria-expanded={expanded}
                    onClick={() => { setExpanded(!expanded); click(expanded ? 560 : 740); }}>
                    {expanded ? "COLLAPSE NOTE −" : "EXPAND NOTE +"}
                  </button></div>
              </article>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <article className="z-card z-card-t"><div>
                  <div className="z-meta"><span className="z-tag z-tag-t">RITUAL</span><span>READ: 03 MIN</span></div>
                  <h3>Via Chiaia Espresso &amp; Porcelain Heat</h3>
                  <p>Pre-heated thick-walled porcelain, a glass of sparkling water, standing at the
                    marble counter — the unhurried pace of the city in one ritual.</p></div>
                  <div className="z-meta"><span>ARCHIVE</span>
                    <button type="button" className="z-btn" onClick={() => { click(700); showToast("SAVED: VIA CHIAIA ESPRESSO RITUAL"); }}>SAVE +</button></div>
                </article>
                <article className="z-card z-card-s"><div>
                  <div className="z-meta"><span className="z-tag z-tag-s">APERITIVO</span><span>READ: 04 MIN</span></div>
                  <h3>Sculptural Linen &amp; Late-Night Posillipo</h3>
                  <p>A 7-piece travel wardrobe around sea-glass linen, olive cotton twill, and
                    citrus-forward spritzes as dusk settles over the bay.</p></div>
                  <div className="z-meta"><span>ARCHIVE</span>
                    <button type="button" className="z-btn" onClick={() => { click(700); showToast("SAVED: SCULPTURAL LINEN"); }}>SAVE +</button></div>
                </article>
              </div>
            </div>
            <div className="z-card" style={{ marginTop: "1rem" }}>
              <div className="z-row" style={{ justifyContent: "space-between" }}>
                <div><div style={{ fontSize: 10, letterSpacing: ".12em", color: "var(--muted)" }}>DIRECT TRANSMISSION</div>
                  <h3>Subscribe to the Daily Luxury Letter</h3>
                  <p style={{ margin: 0 }}>Email dispatch starts when the sending domain is chosen.
                    Subscribers today: 00 — never invented here.</p></div>
                <form className="z-row" onSubmit={(e) => { e.preventDefault(); click(880);
                  showToast("SIGNUP OPENS WITH THE SENDING DOMAIN"); (e.target as HTMLFormElement).reset(); }}>
                  <label htmlFor="zine-email" style={{ position: "absolute", left: -9999 }}>Email address</label>
                  <input id="zine-email" type="email" required placeholder="NODE@DOMAIN.COM" style={{ width: "15rem" }} />
                  <button type="submit" className="z-btn">SYNC EMAIL</button>
                </form>
              </div>
            </div>
          </div>
        )}

        {tab === "recipes" && (
          <div role="tabpanel" id="zine-panel-recipes" aria-labelledby="zine-tab-recipes">
          <article className="z-card" style={{ marginBottom: "1rem" }}>
            <div className="z-meta"><span className="z-tag z-tag-s">RECIPE POLICY</span><span>POP-CULTURE LANES</span></div>
            <h2>Pescatarian, vegan, vegetarian — that is the house table</h2>
            <p>Zine recipe articles run pop-culture lanes — Indonesian, Cambodian, seitan and
              pescatarian — written as originals in our own words. If a classic Italian dish
              truly depends on red meat, halal ingredients are the standard; common ragù and
              sauce recipes are easy to find everywhere, so we skip them here. Cultural staples
              like chicken or duck are likewise easy to find, with an occasional exception for
              a hard-to-find recipe — the best chicken dish ever earns its page.</p>
          </article>
          <div className="z-grid">
            {RECIPES.map((r) => (
              <article key={r.id} className={`z-card z-card-${r.tone}`}>
                <div>
                  <div className="z-meta"><span className={`z-tag z-tag-${r.tone}`}>{r.tag}</span><span>{r.serves}</span></div>
                  <h2>{r.name}</h2><p>{r.blurb}</p>
                  <p>Full recipe with an appetizing photo lives down the Retro rabbit hole,
                    so this archive keeps its dot-matrix calm.</p>
                </div>
                <Link className="z-btn" href={`/retro#${r.slug}`}>FULL RECIPE + PHOTO → CYBERZONE &rsquo;99</Link>
              </article>
            ))}
          </div>
          <article className="z-card" style={{ marginTop: "1rem" }}>
            <div className="z-meta"><span className="z-tag z-tag-a">LIBRARY / TUTORIALS SHELF</span><span>LISTED, NOT COPIED</span></div>
            <h2>Cookbooks we are cooking from</h2>
            <p>Borrow from the library or buy secondhand first. Titles are listed for study;
              no book text or recipes are copied here — Zine recipes are our originals.</p>
            <div className="z-screen"><ul>
              {COOKBOOKS.map((b) => <li key={b.title}><strong>{b.lane}:</strong> {b.title} — {b.note}</li>)}
            </ul></div>
            <p>{FREE_HUBS}</p>
            <p><Link href="/library">Open the Library shelf →</Link></p>
          </article>
          </div>
        )}

        {tab === "kit" && (
          <div role="tabpanel" id="zine-panel-kit" aria-labelledby="zine-tab-kit">
            <div className="z-meta" style={{ marginBottom: ".8rem" }}>
              <span>MINIDISC &amp; BOOKLET EDITIONS — IN PREPARATION</span>
              <span>LOCAL QUEUE: {q}</span>
            </div>
            <div className="z-grid">
              {KIT.map((k) => (
                <article key={k.code} className={`z-card z-card-${k.tone}`}>
                  <div>
                    <div className="z-meta"><span className={`z-tag z-tag-${k.tone}`}>{k.code}</span><span>BAUBLES / LUX</span></div>
                    <h2>{k.name}</h2><p>{k.blurb}</p>
                    <p>Desk sets baubles or lux when the kit opens. No checkout on this static
                      page; queueing here only marks your local reading list.</p>
                  </div>
                  <button type="button" className="z-btn" aria-pressed={queue.includes(k.name)}
                    onClick={() => { click(780);
                      setQueue(queue.includes(k.name) ? queue.filter((x) => x !== k.name) : [...queue, k.name]);
                      showToast(queue.includes(k.name) ? `REMOVED: ${k.name.toUpperCase()}` : `QUEUED LOCALLY: ${k.name.toUpperCase()}`); }}>
                    {queue.includes(k.name) ? "− REMOVE FROM QUEUE" : "+ ADD TO QUEUE"}
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}

        {tab === "signals" && (
          <div role="tabpanel" id="zine-panel-signals" aria-labelledby="zine-tab-signals" className="z-grid z-grid-2">
            <div className="z-card">
              <div><h2>Leave a signal</h2>
                <p>Guestbook moderation arrives with the March live stack. Signals written here
                  stay in this browser session only — nothing is published or stored.</p></div>
              <form onSubmit={(e) => { e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  const handle = String(f.get("handle") ?? "").trim().replace(/^@/, "").toUpperCase();
                  const msg = String(f.get("message") ?? "").trim();
                  if (!handle || !msg) return;
                  setSignals([{ handle, msg, time: clock }, ...signals]);
                  e.currentTarget.reset(); click(840); showToast(`SIGNAL LOGGED LOCALLY FROM @${handle}`); }}>
                <label htmlFor="zine-handle">HANDLE</label>
                <input id="zine-handle" name="handle" type="text" required maxLength={30} placeholder="@YOUR_HANDLE" />
                <label htmlFor="zine-message" style={{ marginTop: ".6rem" }}>MESSAGE</label>
                <textarea id="zine-message" name="message" required maxLength={280} rows={3} placeholder="Transmission…" />
                <button type="submit" className="z-btn" style={{ marginTop: ".6rem" }}>LOG SIGNAL</button>
              </form>
            </div>
            <div className="z-card">
              <div className="z-meta"><span>SIGNAL FEED</span>
                <span>{String(signals.length).padStart(2, "0")} ENTRIES THIS SESSION</span></div>
              {signals.length === 0
                ? <div className="z-screen">No signals yet. The moderated guestbook opens with the
                    live stack; until then this feed honestly starts empty.</div>
                : signals.map((s, i) => (
                  <div key={`${s.handle}-${i}`} className="z-screen">
                    <div className="z-meta"><span>@{s.handle}</span><span>{s.time} JST</span></div>
                    <p style={{ margin: ".3rem 0 0" }}>{s.msg}</p>
                  </div>))}
              <p><Link href="/join">Join the community →</Link></p>
            </div>
          </div>
        )}

        <footer className="z-foot">
          <span><span className="z-dot" aria-hidden="true" style={{ display: "inline-block", marginRight: 6 }} />
            STATUS: ONLINE · SUBSCRIBERS 00 · WORK IN PROGRESS, FULLY OPERATIONAL MARCH 2027</span>
          <span>40.8518° N, 14.2681° E // LINE 04 NAPOLI</span>
        </footer>
      </div>
      {toast && <div className="z-toast" role="status" aria-live="polite">{toast}</div>}
    </section>
  );
}
