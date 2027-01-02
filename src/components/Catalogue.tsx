"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  APPLE_SUBFILTERS,
  baubleLabel,
  type PublicCatalogueItem,
} from "@/lib/catalogue";
import { Emblem } from "./Emblem";
import { assetPath } from "@/lib/site";

const SECTION_ORDER = [
  { category: "Teahouse Tea", id: "teahouse-tea", title: "Teahouse Tea", note: "Luxurious bespoke gift · shipping + OpenLogi actual + Kova 3.0% included · not yet for sale" },
  { category: "Apple", id: "apple", title: "Apple", note: "Baubles · members' exchange" },
  { category: "Louis Vuitton", id: "louis-vuitton", title: "Louis Vuitton", note: "Eleven-piece ladder · baubles-only" },
  { category: "Jewelry", id: "jewelry", title: "Jewelry", note: "Baubles · members' exchange" },
  { category: "Accessories", id: "accessories", title: "Accessories", note: "Baubles · members' exchange" },
  { category: "Men's Formal", id: "mens-formal", title: "Men's Formal", note: "26 pieces + six rent-to-own lanes in the full Space" },
  { category: "Women's Most Requested", id: "womens-most-requested", title: "Women's Most Requested", note: "Baubles · members' exchange" },
  { category: "Men's Most Requested", id: "mens-most-requested", title: "Men's Most Requested", note: "Baubles · members' exchange" },
  { category: "Tokyo Brands", id: "tokyo-brands", title: "Tokyo Brands", note: "Baubles · members' exchange" },
  { category: "Okayama Brands", id: "okayama-brands", title: "Okayama Brands", note: "Baubles · members' exchange" },
  { category: "Tech", id: "tech", title: "Tech", note: "Baubles · members' exchange" },
  { category: "Stream Gear", id: "stream-gear", title: "Stream Gear", note: "Baubles · members' exchange" },
  { category: "Media Equipment", id: "media-equipment", title: "Media Equipment", note: "Baubles · members' exchange" },
  { category: "Supermarket", id: "supermarket", title: "Supermarket · shelf-stable", note: "Shelf-stable only · no perishables" },
  { category: "Yachts", id: "yachts", title: "Yachts", note: "Sanlorenzo + Japanese + sailing · provisional baubles" },
  { category: "Vehicles", id: "vehicles", title: "Vehicles", note: "Members shelf in the full Space" },
  { category: "Coins", id: "coins", title: "Coins", note: "Members shelf in the full Space" },
  { category: "Rare Plush", id: "rare-plush", title: "Rare Plush", note: "Members shelf in the full Space" },
  { category: "Intimates", id: "intimates", title: "Intimates", note: "Members shelf in the full Space" },
  { category: "Wish Gallery", id: "wish-gallery", title: "Wish Gallery", note: "Wishes, lux pledges, desk approval" },
  { category: "Popularity", id: "popularity", title: "Popularity", note: "Aggregate only" },
  { category: "Urban Merch", id: "urban-merch", title: "Urban merch", note: "Keepers only · mug, long glass cup, keychain coming soon" },
] as const;

const JEWELRY_FILTERS = ["All", "Earrings", "Necklaces & pendants", "Rings"] as const;
const MAC_FILTERS = ["All", "MacBook", "Desktop"] as const;

function isDesktopMac(item: PublicCatalogueItem) {
  return ["imac", "mac-mini", "mac-studio"].includes(item.slug);
}

export function Catalogue({ items }: { items: PublicCatalogueItem[] }) {
  const [appleSubfilter, setAppleSubfilter] = useState<string>("All");
  const [macFilter, setMacFilter] = useState<string>("All");
  const [jewelryFilter, setJewelryFilter] = useState<string>("All");
  const [selected, setSelected] = useState<PublicCatalogueItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [wishlist, setWishlist] = useState<string[]>([]);
  useEffect(()=>{try{setWishlist(JSON.parse(localStorage.getItem("kova-wishlist")||"[]"))}catch{}},[]);
  const toggleWish=(slug:string)=>{setWishlist(prev=>{const next=prev.includes(slug)?prev.filter(x=>x!==slug):[...prev,slug];try{localStorage.setItem("kova-wishlist",JSON.stringify(next));window.dispatchEvent(new Event("kova-wishlist"))}catch{} return next})};

  const sections = useMemo(
    () =>
      SECTION_ORDER.map((section) => {
        let sectionItems = items.filter((item) => item.category === section.category);
        if (section.category === "Apple" && appleSubfilter !== "All") {
          sectionItems = sectionItems.filter((item) => item.subcategory === appleSubfilter);
          if (appleSubfilter === "Mac" && macFilter !== "All") {
            sectionItems = sectionItems.filter((item) =>
              macFilter === "Desktop" ? isDesktopMac(item) : !isDesktopMac(item),
            );
          }
        }
        if (section.category === "Jewelry" && jewelryFilter !== "All") {
          sectionItems = sectionItems.filter((item) => item.subcategory === jewelryFilter);
        }
        return { ...section, items: sectionItems };
      }),
    [appleSubfilter, items, jewelryFilter, macFilter],
  );

  useEffect(() => setPhotoIndex(0), [selected]);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const selectedPhoto = selected?.images[photoIndex] ?? selected?.images[0];

  return (
    <section className="catalogue-shell" aria-label="Catalogue">
      <div className="category-box" aria-label="Catalogue categories">
        <div className="category-box-links">
          {SECTION_ORDER.map((section) => (
            <a key={section.id} href={`#${section.id}`}>{section.title}</a>
          ))}
        </div>
        <div className="category-box-cross">
          <Link href="/aero" className="cross-link cross-link--aero">Aero →</Link>
          <Link href="/kova" className="cross-link cross-link--kova">✦ Kova page →</Link>
        </div>
      </div>

      {sections.map((section) => (
        <section className="catalogue-section" data-category={section.id} id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
          <div className="section-heading">
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            <span>{section.note}</span>
          </div>

          {section.category === "Apple" && (
            <>
              <div className="subfilter-box" aria-label="Apple subcategories">
                {APPLE_SUBFILTERS.map((name) => (
                  <button
                    key={name}
                    type="button"
                    className={appleSubfilter === name ? "chip small active" : "chip small"}
                    onClick={() => {
                      setAppleSubfilter(name);
                      setMacFilter("All");
                    }}
                  >
                    {name}
                  </button>
                ))}
              </div>
              {appleSubfilter === "Mac" && (
                <div className="subfilter-box subfilter-box--nested" aria-label="Mac subcategories">
                  <span className="subfilter-label">Mac</span>
                  {MAC_FILTERS.map((name) => (
                    <button
                      key={name}
                      type="button"
                      className={macFilter === name ? "chip small active" : "chip small"}
                      onClick={() => setMacFilter(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {section.category === "Jewelry" && (
            <div className="subfilter-box" aria-label="Jewelry subcategories">
              {JEWELRY_FILTERS.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={jewelryFilter === name ? "chip small active" : "chip small"}
                  onClick={() => setJewelryFilter(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          )}

          {section.category === "Urban Merch" && (
            <p className="section-note">Keepers only: Ring &amp; Gem mug, long glass cup, and keychain coming soon. Apparel merch is down.</p>
          )}

          <div className="grid">
            {section.items.map((item, index) => {
              const photo = item.images[0];
              return (
                <button
                  key={item.slug}
                  type="button"
                  className="card"
                  onClick={() => setSelected(item)}
                  aria-label={`${item.name}, ${baubleLabel(item)}`}
                >
                  <span className="card-art">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={assetPath(photo.src)} alt={photo.alt} loading={index < 4 ? "eager" : "lazy"} decoding="async" />
                    ) : (
                      <Emblem size={92} />
                    )}
                  </span>
                  <span className="card-name">{item.name}</span>
                  <span className="card-meta"><span>{item.category}</span>{item.images.length>1&&<span>{item.images.length} photos</span>}{item.status==="held"&&<span>Held</span>}</span>
                  <span className="card-foot"><span className="card-baubles">{baubleLabel(item)}</span><span role="button" tabIndex={0} aria-label={wishlist.includes(item.slug)?`Remove ${item.name} from wishlist`:`Add ${item.name} to wishlist`} className={wishlist.includes(item.slug)?"heart active":"heart"} onClick={(e)=>{e.stopPropagation();toggleWish(item.slug)}} onKeyDown={(e)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();toggleWish(item.slug)}}}>{wishlist.includes(item.slug)?"♥":"♡"}</span></span>
                </button>
              );
            })}
          </div>
          {section.items.length === 0 && <p className="muted">This shelf is being prepared.</p>}
        </section>
      ))}

      {selected && (
        <div className="dialog-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <article className="dialog" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(event) => event.stopPropagation()}>
            <button type="button" className="close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            <div className="dialog-art">
              {selectedPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={assetPath(selectedPhoto.src)} alt={selectedPhoto.alt} decoding="async" />
              ) : (
                <Emblem size={130} />
              )}
            </div>
            {selected.images.length > 1 && (
              <div className="thumbs" aria-label={`${selected.name} photos`}>
                {selected.images.map((photo, index) => (
                  <button key={photo.src} type="button" className={index === photoIndex ? "thumb active" : "thumb"} onClick={() => setPhotoIndex(index)} aria-label={`Show photo ${index + 1} of ${selected.images.length}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={assetPath(photo.src)} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            )}
            <h2>{selected.name}</h2>
            <p className="gold">{baubleLabel(selected)}</p>
            <div className="hero-actions">
              <a className="pill pill--gold" href="https://aero-kova.stores.jp/" target="_blank" rel="noreferrer">Buy baubles ↗</a>
              <button type="button" className="pill" onClick={()=>toggleWish(selected.slug)}>{wishlist.includes(selected.slug)?"♥ On your wishlist":"♡ Add to wishlist"}</button>
            </div>
            <p className="muted">Reactions and comments open with the live member rooms — saved for March release or domain launch. Wishlist hearts stay on this device in the static preview.</p>
            <p>{selected.detail}</p>
            {selected.specs.length > 0 && (
              <ul className="specs">{selected.specs.map((spec) => <li key={spec}>{spec}</li>)}</ul>
            )}
            {selected.variants.length > 0 && (
              <ul className="variants">
                {selected.variants.map((variant) => (
                  <li key={variant.label}><span>{variant.label}</span><strong>{variant.baubles} baubles</strong></li>
                ))}
              </ul>
            )}
            {selected.status === "available" && (
              <p className="muted">Members pledge what they can and are rewarded with baubles at a threshold. The catalogue and exchange are fundraising for Kova.</p>
            )}
            {selected.status === "held" && <p className="muted">This piece is held until its exact model and bauble value are confirmed.</p>}
            {selected.status === "urban" && <p className="muted">This preview shows the emblem design.</p>}
          </article>
        </div>
      )}
    </section>
  );
}
