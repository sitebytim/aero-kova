export const CATEGORIES = ["Apple", "Jewelry", "Stream Gear", "Urban Merch"] as const;
export type Category = (typeof CATEGORIES)[number];

export interface CatalogueVariant {
  label: string;
  baubles: number;
}

export interface CatalogueItem {
  slug: string;
  name: string;
  category: Category;
  subcategory?: string;
  baubles: number;
  detail: string;
  variants?: CatalogueVariant[];
  imageAlt: string;
  /** Internal-only fields may exist on database rows; they are stripped before any public response. */
  [key: string]: unknown;
}

export type PublicCatalogueItem = Pick<
  CatalogueItem,
  "slug" | "name" | "category" | "subcategory" | "baubles" | "detail" | "variants" | "imageAlt"
>;

/**
 * Representative verified subset from the Muse prototype.
 * Full catalogue import is a TODO: import public fields and administrator
 * sourcing records through separate private scripts, never in one public seed.
 */
export const CATALOGUE_SEED: CatalogueItem[] = [
  { slug: "iphone-duo", name: "iPhone Duo", category: "Apple", subcategory: "iPhone", baubles: 36, detail: "A folding flagship, held open. Members pledge what they can; baubles are rewarded at a threshold set by the desk.", imageAlt: "iPhone Duo held open" },
  { slug: "macbook-air", name: "MacBook Air", category: "Apple", subcategory: "Mac", baubles: 22, detail: "Light, quiet, and ready for the desk or the road.", variants: [{ label: "13-inch", baubles: 22 }, { label: "15-inch", baubles: 26 }], imageAlt: "MacBook Air" },
  { slug: "mac-studio", name: "Mac Studio", category: "Apple", subcategory: "Mac", baubles: 42, detail: "The catalogue ceiling: a small machine with serious intent. Display, keyboard and mouse are not included.", variants: [{ label: "M5 Max", baubles: 42 }, { label: "M5 Ultra", baubles: 95 }], imageAlt: "Mac Studio" },
  { slug: "airpods-pro-3", name: "AirPods Pro 3", category: "Apple", subcategory: "AirPods", baubles: 4, detail: "Quiet for the train, clarity for the call.", imageAlt: "AirPods Pro 3" },
  { slug: "homepod-mini-2", name: "HomePod mini 2", category: "Apple", subcategory: "Home", baubles: 2, detail: "A small room, filled properly. Five colours.", imageAlt: "HomePod mini 2 colour lineup" },
  { slug: "papillon-mignon-necklace", name: "Papillon Mignon Necklace", category: "Jewelry", subcategory: "Necklaces & pendants", baubles: 5, detail: "A little butterfly, in gold. Diamond or tanzanite.", variants: [{ label: "Diamond", baubles: 5 }, { label: "Tanzanite", baubles: 5 }], imageAlt: "Papillon Mignon necklace" },
  { slug: "k18-round-hoops", name: "K18 Yellow Gold Round Hoops", category: "Jewelry", subcategory: "Earrings", baubles: 4, detail: "Plain round hoops in K18 yellow gold, no stones.", imageAlt: "K18 yellow gold round hoop earrings" },
  { slug: "snow-luna-ring", name: "Snow Luna Coffret Ring", category: "Jewelry", subcategory: "Rings", baubles: 19, detail: "Multicolour stones in a coffret setting.", variants: [{ label: "K10 yellow gold", baubles: 19 }, { label: "K18 yellow gold / Pt900", baubles: 30 }], imageAlt: "Snow Luna Coffret ring" },
  { slug: "snaptravel-kit-pro-2", name: "SnapTravel Kit Pro 2", category: "Stream Gear", baubles: 3, detail: "A compact 3-in-1 setup: MagSafe grip, battery, tripod, ring light and remote. MagSafe iPhone required and not included.", imageAlt: "SnapTravel Kit Pro 2" },
  { slug: "cacao-carat-coffret", name: "Cacao & Carat Discovery Coffret", category: "Urban Merch", baubles: 3, detail: "A Japan-made discovery coffret, prepared in pre-funded batches.", imageAlt: "Cacao & Carat Discovery Coffret" },
  { slug: "berry-celebration-cake", name: "Blackberry & Blueberry Celebration Cake", category: "Urban Merch", baubles: 30, detail: "An honour piece, partner-fulfilled by arrangement. No shelf stock.", imageAlt: "Blackberry and blueberry celebration cake" },
];

const PUBLIC_FIELDS = ["slug", "name", "category", "subcategory", "baubles", "detail", "variants", "imageAlt"] as const;

export function toPublicCatalogueItem(item: CatalogueItem): PublicCatalogueItem {
  const out: Record<string, unknown> = {};
  for (const field of PUBLIC_FIELDS) {
    if (item[field] !== undefined) out[field] = item[field];
  }
  return out as PublicCatalogueItem;
}

export function publicCatalogue(items: CatalogueItem[] = CATALOGUE_SEED): PublicCatalogueItem[] {
  return items.map(toPublicCatalogueItem);
}
