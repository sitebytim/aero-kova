"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, type PublicCatalogueItem } from "@/lib/catalogue";
import { Emblem } from "./Emblem";

export function Catalogue({ items }: { items: PublicCatalogueItem[] }) {
  const [category, setCategory] = useState<string>("All");
  const [selected, setSelected] = useState<PublicCatalogueItem | null>(null);
  const visible = useMemo(
    () => (category === "All" ? items : items.filter((item) => item.category === category)),
    [category, items],
  );

  return (
    <section aria-label="Catalogue">
      <div className="category-box">
        {["All", ...CATEGORIES].map((name) => (
          <button
            key={name}
            type="button"
            className={category === name ? "chip active" : "chip"}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="grid">
        {visible.map((item) => (
          <button key={item.slug} type="button" className="card" onClick={() => setSelected(item)}>
            <span className="card-art" role="img" aria-label={item.imageAlt}>
              <Emblem size={92} />
            </span>
            <span className="card-name">{item.name}</span>
            <span className="card-baubles">
              {item.variants?.length
                ? `${Math.min(...item.variants.map((v) => v.baubles))}–${Math.max(...item.variants.map((v) => v.baubles))} baubles`
                : `${item.baubles} baubles`}
            </span>
          </button>
        ))}
      </div>
      {visible.length === 0 && <p className="muted">This shelf is being prepared.</p>}

      {selected && (
        <div className="dialog-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <article className="dialog" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()}>
            <button type="button" className="close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            <div className="dialog-art"><Emblem size={130} /></div>
            <h2>{selected.name}</h2>
            <p className="gold">{selected.baubles} Kova baubles</p>
            <p>{selected.detail}</p>
            {selected.variants && (
              <ul>
                {selected.variants.map((variant) => (
                  <li key={variant.label}>{variant.label} — {variant.baubles} baubles</li>
                ))}
              </ul>
            )}
            <p className="muted">Members pledge what they can and are rewarded with baubles at a threshold. The catalogue and exchange are fundraising for Kova.</p>
          </article>
        </div>
      )}
    </section>
  );
}
