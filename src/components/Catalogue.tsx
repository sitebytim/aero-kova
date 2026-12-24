"use client";

import { useEffect, useMemo, useState } from "react";
import {
  APPLE_SUBFILTERS,
  CATEGORIES,
  baubleLabel,
  type PublicCatalogueItem,
} from "@/lib/catalogue";
import { Emblem } from "./Emblem";

export function Catalogue({ items }: { items: PublicCatalogueItem[] }) {
  const [category, setCategory] = useState<string>("All");
  const [appleSubfilter, setAppleSubfilter] = useState<string>("All");
  const [selected, setSelected] = useState<PublicCatalogueItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const visible = useMemo(
    () =>
      items.filter((item) => {
        if (category !== "All" && item.category !== category) return false;
        if (category === "Apple" && appleSubfilter !== "All") {
          return item.subcategory === appleSubfilter;
        }
        return true;
      }),
    [appleSubfilter, category, items],
  );

  useEffect(() => {
    setPhotoIndex(0);
  }, [selected]);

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
        {["All", ...CATEGORIES].map((name) => (
          <button
            key={name}
            type="button"
            className={category === name ? "chip active" : "chip"}
            onClick={() => {
              setCategory(name);
              setAppleSubfilter("All");
            }}
          >
            {name}
          </button>
        ))}
      </div>

      {category === "Apple" && (
        <div className="subfilter-box" aria-label="Apple subcategories">
          {APPLE_SUBFILTERS.map((name) => (
            <button
              key={name}
              type="button"
              className={appleSubfilter === name ? "chip small active" : "chip small"}
              onClick={() => setAppleSubfilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <div className="grid">
        {visible.map((item, index) => {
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
                  // Plain img keeps the local/static catalogue independent of image-loader config.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading={index < 4 ? "eager" : "lazy"}
                    decoding="async"
                  />
                ) : (
                  <Emblem size={92} />
                )}
              </span>
              <span className="card-name">{item.name}</span>
              <span className="card-baubles">{baubleLabel(item)}</span>
            </button>
          );
        })}
      </div>
      {visible.length === 0 && <p className="muted">This shelf is being prepared.</p>}

      {selected && (
        <div className="dialog-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <article
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              ×
            </button>
            <div className="dialog-art">
              {selectedPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={selectedPhoto.src} alt={selectedPhoto.alt} decoding="async" />
              ) : (
                <Emblem size={130} />
              )}
            </div>
            {selected.images.length > 1 && (
              <div className="thumbs" aria-label={`${selected.name} photos`}>
                {selected.images.map((photo, index) => (
                  <button
                    key={photo.src}
                    type="button"
                    className={index === photoIndex ? "thumb active" : "thumb"}
                    onClick={() => setPhotoIndex(index)}
                    aria-label={`Show photo ${index + 1} of ${selected.images.length}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            )}
            <h2>{selected.name}</h2>
            <p className="gold">{baubleLabel(selected)}</p>
            <p>{selected.detail}</p>
            {selected.specs.length > 0 && (
              <ul className="specs">
                {selected.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            )}
            {selected.variants.length > 0 && (
              <ul className="variants">
                {selected.variants.map((variant) => (
                  <li key={variant.label}>
                    <span>{variant.label}</span>
                    <strong>{variant.baubles} baubles</strong>
                  </li>
                ))}
              </ul>
            )}
            {selected.status === "available" && (
              <p className="muted">
                Members pledge what they can and are rewarded with baubles at a threshold. The
                catalogue and exchange are fundraising for Kova.
              </p>
            )}
            {selected.status === "held" && (
              <p className="muted">This piece is held until its exact model and bauble value are confirmed.</p>
            )}
            {selected.status === "urban" && (
              <p className="muted">Urban Merch stays online; this preview shows the emblem design.</p>
            )}
          </article>
        </div>
      )}
    </section>
  );
}
