"use client";

import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/site";

const SHOP = "https://aero-kova.stores.jp/";

type Tea = {
  id: string;
  name: string;
  cn: string;
  type: string;
  format: string;
  priceLabel: string;
  priceYen: number | null;
  status: string;
  notes: string[];
  description: string;
  story: string;
  image: string;
  imageAlt: string;
  artClass: string;
  seal: string;
  brew: { temp: string; ratio: string; vessel: string; infusions: Array<{ label: string; sec: number }> };
};

const TEAS: Tea[] = [
  {
    id: "snowbud",
    name: "Wasteland Snow Bud",
    cn: "荒山雪芽",
    type: "Jasmine Green Tea · Eight Scentings",
    format: "50g embossed gift tin",
    priceLabel: "¥6,980",
    priceYen: 6980,
    status: "Limited preorder",
    notes: ["Fresh jasmine", "Eight scentings 八窨", "Embossed tin to keep"],
    description:
      "Green tea scented eight times with fresh jasmine, layer upon layer, until flower and leaf are one fragrance — the Fujian craft at its most patient. Sealed in an embossed green tin made to be kept long after the last cup. Not a grocery. A gift.",
    story:
      "Our hero tea, chosen by the family tea house itself to lead the collection. Jasmine scenting is slow work: fresh flowers are layered with the leaf, rested, separated, and layered again — eight times over — so the fragrance is absorbed, never sprayed on. Presented in its embossed tin, it is ready to carry across a threshold for Lunar New Year, for Valentine's Day, for the teacher or the host.",
    image: "/catalogue/wasteland-snow-bud-1.webp",
    imageAlt: "Wasteland Snow Bud jasmine tea in its embossed green gift tin",
    artClass: "yt-art-snowbud",
    seal: "雪",
    brew: {
      temp: "80–85°C",
      ratio: "3g / 120ml",
      vessel: "Glass or gaiwan",
      infusions: [
        { label: "1st", sec: 30 },
        { label: "2nd", sec: 40 },
        { label: "3rd", sec: 60 },
        { label: "4th", sec: 90 },
      ],
    },
  },
  {
    id: "souchong",
    name: "Floral Souchong",
    cn: "野生红茶",
    type: "Black Tea · Lapsang Series",
    format: "30 sachets · 150g red gift box",
    priceLabel: "Price to confirm",
    priceYen: null,
    status: "Coming soon",
    notes: ["Sweet and fragrant", "Thirty red sachets", "Presentation gift box"],
    description:
      "A sweet, fragrant black tea from the Lapsang Souchong series, portioned into thirty red sachets and boxed for presenting. For the host, the teacher, the celebration — a warm red box that says it before you do.",
    story:
      "From the same family tea house: a floral black tea in the Lapsang tradition, made to be given rather than shelved. Each sachet is a single ceremony; the red gift box is ready to hand over with both hands. Price to be confirmed with the tea house before it opens.",
    image: "/catalogue/floral-souchong-1.webp",
    imageAlt: "Floral Souchong black tea red sachet and gift box",
    artClass: "yt-art-souchong",
    seal: "红",
    brew: {
      temp: "90–95°C",
      ratio: "1 sachet / 200ml",
      vessel: "Porcelain pot or gaiwan",
      infusions: [
        { label: "1st", sec: 60 },
        { label: "2nd", sec: 90 },
        { label: "3rd", sec: 120 },
      ],
    },
  },
  {
    id: "wukongbai",
    name: "Wukongbai Shou Mei",
    cn: "悟空白寿眉",
    type: "White Tea · 2024",
    format: "50g black & gold gift box with bag",
    priceLabel: "Price to confirm",
    priceYen: null,
    status: "Coming soon",
    notes: ["Shou Mei white tea", "2024 harvest year", "Black & gold, with gift bag"],
    description:
      "Shou Mei white tea from 2024 under the Monkey King mark — Wukongbai, the white of awakening. Black and gold gift box with its own bag, ready to present with both hands.",
    story:
      "White tea is the quietest craft: leaf, sun, air, patience. This 2024 Shou Mei comes dressed for giving — black and gold box, gift bag included, the Monkey King watching over the present. Price to be confirmed with the tea house before it opens.",
    image: "/catalogue/wukongbai-shou-mei-1.webp",
    imageAlt: "Wukongbai Shou Mei white tea black and gold gift box",
    artClass: "yt-art-wukongbai",
    seal: "白",
    brew: {
      temp: "90–95°C",
      ratio: "5g / 120ml",
      vessel: "Porcelain gaiwan",
      infusions: [
        { label: "Rinse", sec: 5 },
        { label: "1st", sec: 20 },
        { label: "2nd", sec: 30 },
        { label: "3rd", sec: 45 },
        { label: "4th", sec: 60 },
      ],
    },
  },
];

const CSS = `
.yt{--parchment:#F8F5F0;--parchment-dark:#EFEAE1;--ink:#1E1C1A;--ink-muted:#5C5752;--jade:#4A5D52;--jade-light:#6B7D72;--gold:#A88B5D;--gold-light:#C9B38C;--amber:#8C5A32;--hairline:rgba(30,28,26,.12);
width:100vw;margin-left:calc(50% - 50vw);background:var(--parchment);color:var(--ink);
font-family:Inter,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;
background-image:radial-gradient(rgba(30,28,26,.03) 1px,transparent 0);background-size:24px 24px}
.yt *{box-sizing:border-box}
.yt-serif{font-family:"Cormorant Garamond",Georgia,serif}
.yt-cn{font-family:"Noto Serif SC","Songti SC",serif}
.yt-vertical{writing-mode:vertical-rl;text-orientation:upright;letter-spacing:.25em}
.yt-wrap{max-width:80rem;margin:0 auto;padding:0 1.5rem}
@media(min-width:768px){.yt-wrap{padding:0 3rem}}
.yt-eyebrow{font-size:.72rem;text-transform:uppercase;letter-spacing:.25em;color:var(--gold)}
.yt-head{position:sticky;top:0;z-index:30;background:rgba(248,245,240,.88);backdrop-filter:blur(10px);border-bottom:1px solid var(--hairline)}
.yt-head-in{height:4.5rem;display:flex;align-items:center;justify-content:space-between;gap:1rem}
.yt-brand{display:flex;align-items:center;gap:.75rem;text-decoration:none;color:var(--ink)}
.yt-brand-name{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.45rem;letter-spacing:.22em;font-weight:500}
.yt-brand-rule{width:1px;height:1rem;background:rgba(168,139,93,.6)}
.yt-brand-cn{font-family:"Noto Serif SC",serif;letter-spacing:.18em;color:var(--jade)}
.yt-nav{display:none;gap:2.5rem;font-size:.72rem;text-transform:uppercase;letter-spacing:.2em}
@media(min-width:768px){.yt-nav{display:flex}}
.yt-nav a{color:var(--ink-muted);text-decoration:none}
.yt-nav a:hover{color:var(--ink)}
.yt-sel-btn{display:flex;align-items:center;gap:.6rem;padding:.5rem 1rem;border-radius:999px;border:1px solid var(--hairline);background:transparent;color:var(--ink);cursor:pointer;font-size:.72rem;text-transform:uppercase;letter-spacing:.15em}
.yt-sel-btn:hover{border-color:var(--gold)}
.yt-badge{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--jade);color:var(--parchment);font-size:10px}
.yt-hero{border-bottom:1px solid var(--hairline);background:radial-gradient(circle at 75% 30%,rgba(168,139,93,.14) 0%,transparent 50%),radial-gradient(circle at 20% 70%,rgba(74,93,82,.12) 0%,transparent 55%),linear-gradient(180deg,#F8F5F0 0%,#F1ECE3 100%)}
.yt-hero-in{padding:5rem 0 5.5rem;display:grid;gap:3rem}
@media(min-width:1024px){.yt-hero-in{grid-template-columns:2fr 1fr;align-items:center;padding:8rem 0}}
.yt-hero h1{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(2.9rem,7vw,4.6rem);font-weight:300;line-height:1.08;letter-spacing:-.01em;margin:1.4rem 0 0}
.yt-hero h1 em{font-style:italic;color:var(--jade)}
.yt-lede{max-width:36rem;font-size:1.08rem;font-weight:300;line-height:1.75;color:var(--ink-muted);margin:1.6rem 0 0}
.yt-cta-row{display:flex;flex-wrap:wrap;align-items:center;gap:1.4rem;margin-top:2.4rem}
.yt-btn{display:inline-flex;align-items:center;gap:.7rem;padding:1rem 2rem;border-radius:999px;background:var(--ink);color:var(--parchment);font-size:.72rem;text-transform:uppercase;letter-spacing:.2em;text-decoration:none;border:1px solid var(--ink);cursor:pointer;transition:background .3s}
.yt-btn:hover{background:var(--jade);border-color:var(--jade)}
.yt-btn-ghost{background:transparent;color:var(--ink);border-color:var(--hairline)}
.yt-btn-ghost:hover{background:transparent;border-color:var(--gold);color:var(--ink)}
.yt-link{font-size:.72rem;text-transform:uppercase;letter-spacing:.2em;color:var(--ink-muted);text-decoration:none;border-bottom:1px solid transparent;padding-bottom:.25rem}
.yt-link:hover{color:var(--gold);border-color:var(--gold)}
.yt-calligraphy{position:relative;padding:2.6rem;border:1px solid var(--hairline);border-radius:1rem;background:rgba(248,245,240,.6);display:flex;align-items:center;gap:2rem;justify-content:center}
.yt-calligraphy .big{font-size:2.2rem;font-weight:300;color:rgba(30,28,26,.9);line-height:1.9}
.yt-calligraphy .small{font-size:.85rem;color:var(--ink-muted);letter-spacing:.35em}
.yt-calligraphy .rule{width:1px;height:12rem;background:var(--hairline)}
.yt-seal{position:absolute;bottom:1.1rem;right:1.1rem;width:1.75rem;height:1.75rem;border:1px solid rgba(140,90,50,.7);border-radius:2px;display:flex;align-items:center;justify-content:center;font-family:"Noto Serif SC",serif;font-size:11px;color:var(--amber)}
.yt-craft{border-bottom:1px solid var(--hairline);background:rgba(239,234,225,.45)}
.yt-craft-in{padding:3.5rem 0;display:grid;gap:2.5rem}
@media(min-width:768px){.yt-craft-in{grid-template-columns:repeat(3,1fr)}}
.yt-craft .num{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;color:var(--gold);font-size:1.25rem}
.yt-craft h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.55rem;font-weight:500;margin:.5rem 0 0}
.yt-craft p{font-size:.9rem;font-weight:300;line-height:1.7;color:var(--ink-muted);margin:.5rem 0 0}
.yt-section{padding:5.5rem 0}
@media(min-width:768px){.yt-section{padding:7.5rem 0}}
.yt-sec-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1.5rem;margin-bottom:4.5rem}
.yt-sec-head h2{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(2.2rem,5vw,3.1rem);font-weight:300;margin:.7rem 0 0}
.yt-sec-head p{max-width:26rem;font-size:.9rem;font-weight:300;line-height:1.7;color:var(--ink-muted);margin:0}
.yt-tea{display:grid;gap:2.5rem;align-items:center;margin-bottom:6rem}
.yt-tea:last-child{margin-bottom:0}
@media(min-width:1024px){.yt-tea{grid-template-columns:1fr 1fr;gap:4rem}.yt-tea.rev .yt-frame{order:2}}
.yt-frame{position:relative;border-radius:1rem;border:1px solid var(--hairline);overflow:hidden;box-shadow:0 1px 3px rgba(30,28,26,.06);display:grid;grid-template-columns:minmax(0,1fr) 4.25rem}
@media(min-width:640px){.yt-frame{grid-template-columns:minmax(0,1fr) 5rem}}
.yt-art-snowbud{background:radial-gradient(ellipse at 50% 15%,rgba(255,255,255,.85) 0%,transparent 60%),radial-gradient(ellipse at 80% 75%,rgba(74,93,82,.18) 0%,transparent 65%),linear-gradient(170deg,#EBF0EC 0%,#D8E2DC 48%,#C3CFC8 100%)}
.yt-art-souchong{background:radial-gradient(ellipse at 70% 25%,rgba(140,90,50,.30) 0%,transparent 55%),radial-gradient(ellipse at 20% 85%,rgba(74,93,82,.22) 0%,transparent 60%),linear-gradient(145deg,#2D241E 0%,#3F2E23 52%,#593D2A 100%)}
.yt-art-wukongbai{background:radial-gradient(ellipse at 30% 20%,rgba(168,139,93,.22) 0%,transparent 60%),radial-gradient(ellipse at 80% 80%,rgba(140,90,50,.18) 0%,transparent 65%),linear-gradient(160deg,#EFEAE1 0%,#E3D9C9 50%,#D6C7B2 100%)}
.yt-photo{display:flex;align-items:center;justify-content:center;padding:1rem;min-width:0}
@media(min-width:640px){.yt-photo{padding:1.5rem}}
.yt-photo img{width:100%;height:100%;max-height:34rem;aspect-ratio:4/5;object-fit:contain;display:block;border-radius:.5rem}
@media(min-width:640px) and (max-width:1023px){.yt-photo img{aspect-ratio:5/4}}
.yt-rail{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:1rem;padding:1.2rem .5rem;background:rgba(248,245,240,.62);border-left:1px solid var(--hairline)}
.yt-frame .yt-vertical{font-family:"Noto Serif SC",serif;font-size:1.45rem;font-weight:300;letter-spacing:.35em;color:var(--ink)}
@media(min-width:640px){.yt-frame .yt-vertical{font-size:1.7rem}}
.yt-frame .lot{writing-mode:vertical-rl;font-size:10px;text-transform:uppercase;letter-spacing:.25em;color:var(--ink-muted);white-space:nowrap}
.yt-frame .seal2{flex:none;width:2rem;height:2rem;border-radius:2px;border:1px solid rgba(140,90,50,.75);display:flex;align-items:center;justify-content:center;font-family:"Noto Serif SC",serif;color:var(--amber)}
.yt-tea h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(2.1rem,4.5vw,3rem);font-weight:300;margin:.5rem 0 0}
.yt-tea .cn{font-family:"Noto Serif SC",serif;color:var(--jade);letter-spacing:.25em;margin-top:.4rem}
.yt-tea .desc{font-weight:300;line-height:1.8;color:var(--ink-muted);margin:1.4rem 0 0}
.yt-tags{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1.2rem}
.yt-tags span{padding:.4rem .9rem;border-radius:999px;font-size:.75rem;background:rgba(239,234,225,.85);border:1px solid var(--hairline)}
.yt-meta{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;padding:1.3rem 0;border-top:1px solid var(--hairline);border-bottom:1px solid var(--hairline);font-size:.78rem;margin-top:1.6rem}
.yt-meta span{display:block;text-transform:uppercase;letter-spacing:.18em;color:var(--ink-muted);margin-bottom:.3rem;font-size:.65rem}
.yt-buy{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin-top:1.6rem}
.yt-price{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.9rem}
.yt-price small{font-family:Inter,sans-serif;font-size:.75rem;color:var(--ink-muted)}
.yt-buy .row{display:flex;flex-wrap:wrap;gap:.7rem}
.yt-brew{background:rgba(239,234,225,.6);border-top:1px solid var(--hairline);border-bottom:1px solid var(--hairline)}
.yt-brew-in{max-width:64rem;margin:0 auto;padding:0 1.5rem}
.yt-center{text-align:center;max-width:42rem;margin:0 auto 3.5rem}
.yt-center h2{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(2.2rem,5vw,3.1rem);font-weight:300;margin:.7rem 0 0}
.yt-center p{font-weight:300;line-height:1.75;color:var(--ink-muted)}
.yt-tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:.7rem;margin-bottom:3rem}
.yt-tab{padding:.65rem 1.3rem;border-radius:999px;font-size:.72rem;text-transform:uppercase;letter-spacing:.18em;border:1px solid var(--hairline);background:var(--parchment);color:var(--ink-muted);cursor:pointer}
.yt-tab.on{background:var(--ink);color:var(--parchment);border-color:var(--ink)}
.yt-ritual{background:var(--parchment);border:1px solid var(--hairline);border-radius:1rem;padding:2rem;box-shadow:0 1px 3px rgba(30,28,26,.05);display:grid;gap:2.5rem}
@media(min-width:1024px){.yt-ritual{grid-template-columns:7fr 5fr;padding:3rem}}
.yt-ritual h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.9rem;font-weight:500;margin:0}
.yt-specs{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:1.8rem}
.yt-spec{padding:1rem;border-radius:.8rem;background:rgba(239,234,225,.6);border:1px solid var(--hairline)}
.yt-spec span{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.2em;color:var(--ink-muted);margin-bottom:.3rem}
.yt-spec b{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.35rem;font-weight:500}
.yt-steeps{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.8rem}
.yt-steep{padding:.55rem 1rem;border-radius:.7rem;border:1px solid var(--hairline);background:rgba(239,234,225,.4);cursor:pointer;font-size:.78rem;color:var(--ink)}
.yt-steep:hover{border-color:var(--gold)}
.yt-steep small{color:var(--ink-muted);margin-left:.35rem}
.yt-timer{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2rem;border-radius:1rem;background:var(--ink);color:var(--parchment);position:relative;overflow:hidden;text-align:center}
.yt-timer .glow{position:absolute;inset:0;opacity:.12;background:radial-gradient(circle at center,#C9B38C 0%,transparent 70%);pointer-events:none}
.yt-timer .lbl{font-size:11px;text-transform:uppercase;letter-spacing:.25em;color:var(--gold-light);position:relative}
.yt-timer .clock{font-family:"Cormorant Garamond",Georgia,serif;font-size:4.2rem;font-weight:300;letter-spacing:.05em;font-variant-numeric:tabular-nums;position:relative;margin:.4rem 0}
.yt-timer .status{font-size:.8rem;font-weight:300;color:rgba(248,245,240,.7);min-height:1.1rem;position:relative}
.yt-timer .row{display:flex;gap:.7rem;margin-top:1.2rem;position:relative}
.yt-timer .start{padding:.65rem 1.6rem;border-radius:999px;background:var(--gold);color:var(--ink);border:none;font-size:.72rem;text-transform:uppercase;letter-spacing:.18em;font-weight:500;cursor:pointer}
.yt-timer .start:hover{background:var(--gold-light)}
.yt-timer .reset{padding:.65rem 1.3rem;border-radius:999px;border:1px solid rgba(248,245,240,.3);background:transparent;color:var(--parchment);font-size:.72rem;text-transform:uppercase;letter-spacing:.18em;cursor:pointer}
.yt-guide-note{text-align:center;font-size:.78rem;color:var(--ink-muted);margin-top:1.6rem;font-weight:300}
.yt-foot{padding:5rem 0 3rem}
.yt-foot-grid{display:grid;gap:3rem;padding-bottom:4rem;border-bottom:1px solid var(--hairline)}
@media(min-width:768px){.yt-foot-grid{grid-template-columns:5fr 3fr 4fr}}
.yt-foot .quote{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:1.3rem;color:var(--ink-muted);line-height:1.6;max-width:22rem;margin-top:1.2rem}
.yt-foot h4{font-size:.72rem;text-transform:uppercase;letter-spacing:.2em;margin:0 0 1rem}
.yt-foot .col a{display:block;font-size:.72rem;text-transform:uppercase;letter-spacing:.2em;color:var(--ink-muted);text-decoration:none;margin-bottom:.8rem}
.yt-foot .col a:hover{color:var(--ink)}
.yt-foot .note{font-size:.88rem;font-weight:300;line-height:1.7;color:var(--ink-muted)}
.yt-foot .row{display:flex;flex-wrap:wrap;gap:.7rem;margin-top:1.2rem}
.yt-foot-base{padding-top:2rem;display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;font-size:.78rem;color:var(--ink-muted)}
.yt-modal{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:1rem;background:rgba(30,28,26,.5);backdrop-filter:blur(4px)}
.yt-modal-card{background:var(--parchment);width:100%;max-width:42rem;border-radius:1rem;border:1px solid var(--hairline);box-shadow:0 24px 60px rgba(30,28,26,.25);max-height:90vh;overflow:auto}
.yt-modal-head{display:flex;justify-content:space-between;align-items:flex-start;padding:1.8rem;border-bottom:1px solid var(--hairline);background:rgba(239,234,225,.45)}
.yt-modal-head h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.9rem;font-weight:500;margin:.3rem 0 0}
.yt-x{padding:.5rem .8rem;border-radius:999px;border:none;background:transparent;cursor:pointer;font-size:1rem;color:var(--ink)}
.yt-x:hover{background:var(--hairline)}
.yt-modal-body{padding:1.8rem}
.yt-modal-body p{font-weight:300;line-height:1.8}
.yt-modal-foot{padding:1.4rem 1.8rem;border-top:1px solid var(--hairline);display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;background:rgba(239,234,225,.35)}
.yt-drawer-wrap{position:fixed;inset:0;z-index:60;background:rgba(30,28,26,.4);backdrop-filter:blur(4px)}
.yt-drawer{position:absolute;right:0;top:0;height:100%;width:100%;max-width:28rem;background:var(--parchment);border-left:1px solid var(--hairline);box-shadow:-16px 0 50px rgba(30,28,26,.2);display:flex;flex-direction:column;animation:yt-slide .3s ease}
@keyframes yt-slide{from{transform:translateX(100%)}to{transform:translateX(0)}}
.yt-drawer-head{display:flex;justify-content:space-between;align-items:center;padding:1.5rem;border-bottom:1px solid var(--hairline)}
.yt-drawer-head h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.6rem;font-weight:500;margin:0}
.yt-drawer-items{flex:1;overflow:auto;padding:1.5rem}
.yt-item{display:flex;justify-content:space-between;gap:1rem;padding-bottom:1.2rem;border-bottom:1px solid var(--hairline);margin-bottom:1.2rem}
.yt-item h4{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.25rem;font-weight:500;margin:0}
.yt-qty{display:flex;align-items:center;border:1px solid var(--hairline);border-radius:999px}
.yt-qty button{width:1.8rem;height:1.8rem;border:none;background:transparent;cursor:pointer;color:var(--ink)}
.yt-drawer-foot{padding:1.5rem;border-top:1px solid var(--hairline);background:rgba(239,234,225,.45)}
.yt-toast{position:fixed;bottom:5.5rem;left:50%;transform:translateX(-50%);z-index:70;padding:.65rem 1.3rem;border-radius:999px;background:var(--ink);color:var(--parchment);font-size:.72rem;letter-spacing:.15em;text-transform:uppercase;box-shadow:0 10px 30px rgba(30,28,26,.3)}
@media(prefers-reduced-motion:reduce){.yt-drawer{animation:none}.yt *{transition:none!important}}
`;

function fmt(sec: number) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function TeaExperience() {
  const [modalTea, setModalTea] = useState<Tea | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selection, setSelection] = useState<Array<{ id: string; qty: number }>>([]);
  const [toast, setToast] = useState("");
  const [brewId, setBrewId] = useState(TEAS[0].id);
  const brewTea = TEAS.find((t) => t.id === brewId) || TEAS[0];
  const [timerLabel, setTimerLabel] = useState("1st Infusion");
  const [baseSec, setBaseSec] = useState(TEAS[0].brew.infusions[0].sec);
  const [leftSec, setLeftSec] = useState(TEAS[0].brew.infusions[0].sec);
  const [running, setRunning] = useState(false);
  const [timerStatus, setTimerStatus] = useState("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const toastRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (toastRef.current) clearTimeout(toastRef.current);
  }, []);

  function showToast(msg: string) {
    setToast(msg);
    if (toastRef.current) clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(""), 2200);
  }

  function addToSelection(id: string) {
    setSelection((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { id, qty: 1 }];
    });
    showToast("Added to your selection");
  }

  function changeQty(id: string, delta: number) {
    setSelection((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  }

  function stopTimer() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    setRunning(false);
  }

  function loadTimer(sec: number, label: string) {
    stopTimer();
    setBaseSec(sec);
    setLeftSec(sec);
    setTimerLabel(label);
    setTimerStatus("");
  }

  function selectBrew(id: string) {
    setBrewId(id);
    const tea = TEAS.find((t) => t.id === id) || TEAS[0];
    const first = tea.brew.infusions[0];
    loadTimer(first.sec, `${first.label} Infusion`);
  }

  function toggleTimer() {
    if (running) {
      stopTimer();
      setTimerStatus("Paused");
      return;
    }
    let start = leftSec <= 0 ? baseSec : leftSec;
    setLeftSec(start);
    setRunning(true);
    setTimerStatus("Steeping…");
    intervalRef.current = setInterval(() => {
      start -= 1;
      setLeftSec(Math.max(0, start));
      if (start <= 0) {
        stopTimer();
        setTimerStatus("Pour and enjoy.");
      }
    }, 1000);
  }

  const count = selection.reduce((n, i) => n + i.qty, 0);
  const pricedTotal = selection.reduce((sum, i) => {
    const tea = TEAS.find((t) => t.id === i.id);
    return sum + (tea && tea.priceYen ? tea.priceYen * i.qty : 0);
  }, 0);
  const hasUnpriced = selection.some((i) => {
    const tea = TEAS.find((t) => t.id === i.id);
    return tea && tea.priceYen === null;
  });

  return (
    <div className="yt">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500&family=Noto+Serif+SC:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <style>{CSS}</style>

      <header className="yt-head">
        <div className="yt-wrap yt-head-in">
          <a className="yt-brand" href="#top" aria-label="Yuantang tea house">
            <span className="yt-brand-name">YUANTANG</span>
            <span className="yt-brand-rule" aria-hidden="true" />
            <span className="yt-brand-cn">源堂</span>
          </a>
          <nav className="yt-nav" aria-label="Tea house">
            <a href="#collection">Collection</a>
            <a href="#craft">Craft</a>
            <a href="#brewing-guide">Brewing Guide</a>
          </nav>
          <button type="button" className="yt-sel-btn" onClick={() => setDrawerOpen(true)} aria-label="Open tea selection">
            <span>Selection</span>
            <span className="yt-badge">{count}</span>
          </button>
        </div>
      </header>

      <section className="yt-hero">
        <div className="yt-wrap yt-hero-in">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <span style={{ width: "2.5rem", height: 1, background: "var(--gold)" }} aria-hidden="true" />
              <span className="yt-eyebrow">Family Tea House · Fujian · Presented by Aero &amp; Kova</span>
            </div>
            <h1>
              Chinese Tea as a Gift,
              <br />
              <em>Steeped in Silence.</em>
            </h1>
            <p className="yt-lede">
              Three teas from a family tea house, chosen the way gifts are chosen — for the hands
              that made them, the craft in the leaf, and the moment they will be opened. Not a
              grocery. A gift: ceremony in an embossed tin, a red box, black and gold.
            </p>
            <div className="yt-cta-row">
              <a className="yt-btn" href="#collection">
                Explore the Collection <span aria-hidden="true">↓</span>
              </a>
              <a className="yt-link" href="#brewing-guide">Gongfu Ritual Guide</a>
            </div>
          </div>
          <div className="yt-calligraphy" aria-hidden="true">
            <div className="yt-vertical yt-cn big">山韵茶香</div>
            <div className="rule" />
            <div className="yt-vertical yt-cn small">荒野寻茶 · 静水流深</div>
            <div className="yt-seal">源</div>
          </div>
        </div>
      </section>

      <section id="craft" className="yt-craft">
        <div className="yt-wrap yt-craft-in">
          <div>
            <span className="num">01.</span>
            <h3>Eight Scentings</h3>
            <p>
              Wasteland Snow Bud is layered with fresh jasmine, rested, and layered again — eight
              times over <span className="yt-cn">（八窨）</span> — until flower and leaf are one
              fragrance. Absorbed, never sprayed on.
            </p>
          </div>
          <div>
            <span className="num">02.</span>
            <h3>A Family Tea House</h3>
            <p>
              These teas come from a family tea house in Fujian, brought to Japan by Kova — imported,
              labelled, and delivered by us, in small lots. When a lot is spoken for, it is gone
              until the tea house prepares the next.
            </p>
          </div>
          <div>
            <span className="num">03.</span>
            <h3>The Art of Giving</h3>
            <p>
              In China, fine tea is never merely bought — it is presented. A tin carried across a
              threshold says respect, gratitude, celebration. For Lunar New Year, for Valentine&apos;s
              Day, for the one who has everything.
            </p>
          </div>
        </div>
      </section>

      <section id="collection" className="yt-section">
        <div className="yt-wrap">
          <div className="yt-sec-head">
            <div>
              <p className="yt-eyebrow">Signature Collection</p>
              <h2>Three Teas, Ready to Give</h2>
            </div>
            <p>
              An embossed tin to keep, a red presentation box, black and gold with its own gift
              bag. One honest price, shipping included, delivered in Japan by Kova.
            </p>
          </div>

          {TEAS.map((tea, index) => (
            <article key={tea.id} className={index % 2 === 1 ? "yt-tea rev" : "yt-tea"}>
              <div className={`yt-frame ${tea.artClass}`}>
                <div className="yt-photo">
                  <img src={assetPath(tea.image)} alt={tea.imageAlt} loading="lazy" />
                </div>
                <div className="yt-rail">
                  <span className="lot">Lot 0{index + 1}</span>
                  <span className="yt-vertical" aria-hidden="true">{tea.cn}</span>
                  <span className="seal2" aria-hidden="true">{tea.seal}</span>
                </div>
              </div>
              <div>
                <p className="yt-eyebrow">{tea.type}</p>
                <h3>{tea.name}</h3>
                <p className="cn">{tea.cn}</p>
                <p className="desc">{tea.description}</p>
                <div className="yt-tags">
                  {tea.notes.map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </div>
                <div className="yt-meta">
                  <div><span>Origin</span>Fujian family tea house</div>
                  <div><span>Format</span>{tea.format}</div>
                  <div><span>Status</span>{tea.status}</div>
                </div>
                <div className="yt-buy">
                  <div className="yt-price">
                    {tea.priceLabel}
                    {tea.priceYen ? <small> preorder · tax &amp; shipping incl.</small> : <small> · coming soon</small>}
                  </div>
                  <div className="row">
                    <button type="button" className="yt-btn yt-btn-ghost" onClick={() => setModalTea(tea)}>
                      Tasting Notes &amp; Brew
                    </button>
                    <button type="button" className="yt-btn" onClick={() => addToSelection(tea.id)}>
                      Add to Selection
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="brewing-guide" className="yt-brew yt-section">
        <div className="yt-brew-in">
          <div className="yt-center">
            <p className="yt-eyebrow">The Gongfu Ritual</p>
            <h2>Precision &amp; Patience</h2>
            <p>
              Select a tea to reveal its guide temperature, vessel pairing, and an infusion timer
              for the ceremony.
            </p>
          </div>
          <div className="yt-tabs">
            {TEAS.map((tea) => (
              <button
                key={tea.id}
                type="button"
                className={tea.id === brewId ? "yt-tab on" : "yt-tab"}
                onClick={() => selectBrew(tea.id)}
              >
                {tea.name}
              </button>
            ))}
          </div>
          <div className="yt-ritual">
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid var(--hairline)", paddingBottom: "1rem", gap: "1rem", flexWrap: "wrap" }}>
                <div>
                  <h3>{brewTea.name}</h3>
                  <p className="yt-cn" style={{ color: "var(--jade)", letterSpacing: ".2em", margin: ".3rem 0 0", fontSize: ".9rem" }}>{brewTea.cn}</p>
                </div>
                <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".2em", padding: ".3rem .8rem", borderRadius: 999, border: "1px solid rgba(168,139,93,.5)", color: "var(--gold)" }}>
                  {brewTea.type}
                </span>
              </div>
              <div className="yt-specs">
                <div className="yt-spec"><span>Water Temp</span><b>{brewTea.brew.temp}</b></div>
                <div className="yt-spec"><span>Leaf Ratio</span><b>{brewTea.brew.ratio}</b></div>
                <div className="yt-spec"><span>Vessel</span><b>{brewTea.brew.vessel}</b></div>
              </div>
              <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".2em", color: "var(--ink-muted)", margin: "1.8rem 0 0" }}>
                Infusion Schedule — tap a steep to load the timer
              </p>
              <div className="yt-steeps">
                {brewTea.brew.infusions.map((inf) => (
                  <button key={inf.label} type="button" className="yt-steep" onClick={() => loadTimer(inf.sec, `${inf.label} Infusion`)}>
                    <b>{inf.label}</b>
                    <small>{inf.sec}s</small>
                  </button>
                ))}
              </div>
            </div>
            <div className="yt-timer">
              <div className="glow" aria-hidden="true" />
              <span className="lbl">{timerLabel}</span>
              <div className="clock" aria-live="polite">{fmt(leftSec)}</div>
              <p className="status">{timerStatus}</p>
              <div className="row">
                <button type="button" className="start" onClick={toggleTimer}>
                  {running ? "Pause" : leftSec < baseSec && leftSec > 0 ? "Resume" : "Start"}
                </button>
                <button type="button" className="reset" onClick={() => loadTimer(baseSec, timerLabel)}>
                  Reset
                </button>
              </div>
            </div>
          </div>
          <p className="yt-guide-note">
            A house guide, not a rule — adjust temperature and time to your vessel and your taste.
          </p>
        </div>
      </section>

      <footer className="yt-foot">
        <div className="yt-wrap">
          <div className="yt-foot-grid">
            <div>
              <div className="yt-brand">
                <span className="yt-brand-name">YUANTANG</span>
                <span className="yt-brand-rule" aria-hidden="true" />
                <span className="yt-brand-cn">源堂</span>
              </div>
              <p className="quote">“In the quiet lifting of a porcelain lid, a distant mountain unfolds.”</p>
            </div>
            <div className="col">
              <h4>Navigation</h4>
              <a href="#collection">Signature Collection</a>
              <a href="#craft">Our Craft</a>
              <a href="#brewing-guide">Gongfu Ritual</a>
              <a href="/support">Customer Service</a>
            </div>
            <div>
              <h4>Private Harvest Dispatches</h4>
              <p className="note">
                Quiet notice when new lots arrive from the tea house begins with the March 2027
                launch — no list is kept here yet. Until then, preorders and news live at the Kova
                shop.
              </p>
              <div className="row">
                <a className="yt-btn" href={SHOP} target="_blank" rel="noreferrer">Kova Shop ↗</a>
                <a className="yt-btn yt-btn-ghost" href="/join">Join Aero &amp; Kova</a>
              </div>
            </div>
          </div>
          <div className="yt-foot-base">
            <p>© 2027 YUANTANG · 源堂 — Teahouse Tea at Aero &amp; Kova. Work in progress; fully operational expected March 2027.</p>
            <p style={{ textTransform: "uppercase", letterSpacing: ".15em" }}>A Luxurious Gift, Presented to Be Given</p>
          </div>
        </div>
      </footer>

      {modalTea && (
        <div className="yt-modal" role="dialog" aria-modal="true" aria-label={`${modalTea.name} tasting notes`} onClick={() => setModalTea(null)}>
          <div className="yt-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="yt-modal-head">
              <div>
                <p className="yt-eyebrow">{modalTea.type}</p>
                <h3>{modalTea.name}</h3>
                <p className="yt-cn" style={{ color: "var(--jade)", letterSpacing: ".2em", margin: ".2rem 0 0" }}>{modalTea.cn}</p>
              </div>
              <button type="button" className="yt-x" aria-label="Close" onClick={() => setModalTea(null)}>✕</button>
            </div>
            <div className="yt-modal-body">
              <h4 style={{ fontSize: ".72rem", textTransform: "uppercase", letterSpacing: ".2em", color: "var(--ink-muted)", margin: "0 0 .6rem" }}>The Story</h4>
              <p style={{ margin: 0 }}>{modalTea.story}</p>
              <div className="yt-tags">
                {modalTea.notes.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </div>
              <div className="yt-specs">
                <div className="yt-spec"><span>Temperature</span><b>{modalTea.brew.temp}</b></div>
                <div className="yt-spec"><span>Ratio</span><b>{modalTea.brew.ratio}</b></div>
                <div className="yt-spec"><span>Vessel</span><b>{modalTea.brew.vessel}</b></div>
              </div>
            </div>
            <div className="yt-modal-foot">
              <span className="yt-price">{modalTea.priceLabel}</span>
              <button
                type="button"
                className="yt-btn"
                onClick={() => {
                  addToSelection(modalTea.id);
                  setModalTea(null);
                }}
              >
                Add to Selection
              </button>
            </div>
          </div>
        </div>
      )}

      {drawerOpen && (
        <div className="yt-drawer-wrap" onClick={() => setDrawerOpen(false)}>
          <aside className="yt-drawer" aria-label="Your tea selection" onClick={(e) => e.stopPropagation()}>
            <div className="yt-drawer-head">
              <div>
                <h3>Your Selection</h3>
                <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".2em", color: "var(--ink-muted)", margin: ".2rem 0 0" }}>
                  Gift teas · preorder at the Kova shop
                </p>
              </div>
              <button type="button" className="yt-x" aria-label="Close selection" onClick={() => setDrawerOpen(false)}>✕</button>
            </div>
            <div className="yt-drawer-items">
              {selection.length === 0 ? (
                <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--ink-muted)" }}>
                  <p className="yt-serif" style={{ fontSize: "1.5rem", color: "var(--ink)", margin: "0 0 .5rem" }}>Your selection is quiet.</p>
                  <p style={{ fontSize: ".85rem", fontWeight: 300 }}>Add a gift tea to begin.</p>
                </div>
              ) : (
                selection.map((item) => {
                  const tea = TEAS.find((t) => t.id === item.id);
                  if (!tea) return null;
                  return (
                    <div key={item.id} className="yt-item">
                      <div>
                        <h4>{tea.name}</h4>
                        <p className="yt-cn" style={{ fontSize: ".78rem", color: "var(--jade)", letterSpacing: ".2em", margin: ".2rem 0" }}>{tea.cn}</p>
                        <p style={{ fontSize: ".8rem", color: "var(--ink-muted)", margin: 0 }}>
                          {tea.priceLabel} · {tea.format}
                        </p>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: ".5rem" }}>
                        <div className="yt-qty">
                          <button type="button" aria-label={`Remove one ${tea.name}`} onClick={() => changeQty(item.id, -1)}>−</button>
                          <span style={{ width: "1.6rem", textAlign: "center", fontSize: ".8rem" }}>{item.qty}</span>
                          <button type="button" aria-label={`Add one ${tea.name}`} onClick={() => changeQty(item.id, 1)}>+</button>
                        </div>
                        <button
                          type="button"
                          onClick={() => changeQty(item.id, -item.qty)}
                          style={{ border: "none", background: "transparent", fontSize: 10, textTransform: "uppercase", letterSpacing: ".15em", color: "var(--ink-muted)", cursor: "pointer" }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
            <div className="yt-drawer-foot">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: ".6rem" }}>
                <span style={{ fontSize: ".72rem", textTransform: "uppercase", letterSpacing: ".2em", color: "var(--ink-muted)" }}>
                  Priced subtotal{hasUnpriced ? " (excl. price-to-confirm)" : ""}
                </span>
                <span className="yt-serif" style={{ fontSize: "1.6rem" }}>¥{pricedTotal.toLocaleString("ja-JP")}</span>
              </div>
              <p style={{ fontSize: ".8rem", fontWeight: 300, lineHeight: 1.6, color: "var(--ink-muted)", margin: "0 0 1rem" }}>
                No payment is taken on this page. Wasteland Snow Bud preorder (¥6,980, tax and
                shipping included) completes at the Kova shop; it ships after import and labelling
                are complete. Floral Souchong and Wukongbai open once their prices are confirmed.
              </p>
              <a
                className="yt-btn"
                style={{ width: "100%", justifyContent: "center", opacity: selection.length === 0 ? 0.45 : 1, pointerEvents: selection.length === 0 ? "none" : "auto" }}
                href={SHOP}
                target="_blank"
                rel="noreferrer"
              >
                Preorder at the Kova Shop ↗
              </a>
            </div>
          </aside>
        </div>
      )}

      {toast && <div className="yt-toast" role="status">{toast}</div>}
    </div>
  );
}
