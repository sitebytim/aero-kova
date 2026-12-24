export const CATEGORIES = ["Apple", "Jewelry", "Stream Gear", "Urban Merch"] as const;
export type Category = (typeof CATEGORIES)[number];
export const APPLE_SUBFILTERS = ["All", "iPhone", "iPad", "Mac", "AirPods", "Watch", "Pencil", "Home"] as const;

export interface CatalogueVariant { label: string; baubles: number; }
export interface CatalogueImage { src: string; alt: string; }
export type CatalogueStatus = "available" | "held" | "urban";

export interface CatalogueItem {
  slug: string;
  name: string;
  category: Category;
  subcategory?: string;
  /** Null for held pieces and Urban Merch, which are not priced in baubles here. */
  baubles: number | null;
  detail: string;
  specs: string[];
  variants: CatalogueVariant[];
  status: CatalogueStatus;
  images: CatalogueImage[];
  imageAlt: string;
  sortOrder: number;
  /** Internal-only fields may exist on database rows; they are stripped before any public response. */
  [key: string]: unknown;
}

export type PublicCatalogueItem = Pick<
  CatalogueItem,
  "slug" | "name" | "category" | "subcategory" | "baubles" | "detail" | "specs" | "variants" | "status" | "images" | "imageAlt" | "sortOrder"
>;

/**
 * Full public catalogue ported from the Muse prototype and Allen's supplied
 * photos. Public fields only: brand goods are baubles-only, with no yen
 * prices, supplier/brand purchase links, product codes, stock or admin notes.
 * Administrator sourcing is imported separately in a private environment.
 * Catalog-v2 cake/coffret are excluded: they are not site-listed yet.
 * Tapered hoops are held unpriced pending exact model confirmation.
 */
export const CATALOGUE_SEED: CatalogueItem[] = [
  {
    "slug": "iphone-duo",
    "name": "iPhone Duo",
    "category": "Apple",
    "subcategory": "iPhone",
    "baubles": 36,
    "detail": "A folding flagship, held open.",
    "specs": [
      "Folding design",
      "Members pledge what they can; baubles are rewarded at a threshold set by the desk."
    ],
    "variants": [],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/iphone-duo-1.webp",
        "alt": "iPhone Duo"
      }
    ],
    "imageAlt": "iPhone Duo",
    "sortOrder": 1
  },
  {
    "slug": "macbook-neo",
    "name": "MacBook Neo",
    "category": "Apple",
    "subcategory": "Mac",
    "baubles": 12,
    "detail": "Colour, lightness, and a desk that travels.",
    "specs": [
      "Silver, blush, citrus and indigo",
      "256GB with Magic Keyboard, or 512GB with Touch ID"
    ],
    "variants": [
      {
        "label": "256GB · Magic Keyboard",
        "baubles": 12
      },
      {
        "label": "512GB · Touch ID",
        "baubles": 14
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/macbook-neo-1.webp",
        "alt": "MacBook Neo"
      },
      {
        "src": "/catalogue/macbook-neo-2.webp",
        "alt": "MacBook Neo"
      },
      {
        "src": "/catalogue/macbook-neo-3.webp",
        "alt": "MacBook Neo"
      },
      {
        "src": "/catalogue/macbook-neo-4.webp",
        "alt": "MacBook Neo"
      },
      {
        "src": "/catalogue/macbook-neo-5.webp",
        "alt": "MacBook Neo"
      },
      {
        "src": "/catalogue/macbook-neo-6.webp",
        "alt": "MacBook Neo"
      },
      {
        "src": "/catalogue/macbook-neo-7.webp",
        "alt": "MacBook Neo"
      },
      {
        "src": "/catalogue/macbook-neo-8.webp",
        "alt": "MacBook Neo"
      },
      {
        "src": "/catalogue/macbook-neo-9.webp",
        "alt": "MacBook Neo"
      }
    ],
    "imageAlt": "MacBook Neo",
    "sortOrder": 2
  },
  {
    "slug": "macbook-air",
    "name": "MacBook Air",
    "category": "Apple",
    "subcategory": "Mac",
    "baubles": 22,
    "detail": "Light, quiet, and ready for the desk or the road.",
    "specs": [
      "13-inch or 15-inch"
    ],
    "variants": [
      {
        "label": "13-inch",
        "baubles": 22
      },
      {
        "label": "15-inch",
        "baubles": 26
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/macbook-air-1.webp",
        "alt": "MacBook Air"
      }
    ],
    "imageAlt": "MacBook Air",
    "sortOrder": 3
  },
  {
    "slug": "macbook-pro-14",
    "name": "MacBook Pro 14",
    "category": "Apple",
    "subcategory": "Mac",
    "baubles": 34,
    "detail": "Fourteen inches of serious intent.",
    "specs": [
      "M6, M5 Pro or M5 Max configurations"
    ],
    "variants": [
      {
        "label": "M6",
        "baubles": 34
      },
      {
        "label": "M5 Pro",
        "baubles": 43
      },
      {
        "label": "M5 Max",
        "baubles": 70
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/macbook-pro-14-1.webp",
        "alt": "MacBook Pro 14"
      }
    ],
    "imageAlt": "MacBook Pro 14",
    "sortOrder": 4
  },
  {
    "slug": "macbook-pro-proled-xdr",
    "name": "MacBook Pro PROLED XDR",
    "category": "Apple",
    "subcategory": "Mac",
    "baubles": 50,
    "detail": "The display is the occasion.",
    "specs": [
      "PROLED XDR display"
    ],
    "variants": [],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/macbook-pro-proled-xdr-1.webp",
        "alt": "MacBook Pro PROLED XDR"
      }
    ],
    "imageAlt": "MacBook Pro PROLED XDR",
    "sortOrder": 5
  },
  {
    "slug": "imac",
    "name": "iMac",
    "category": "Apple",
    "subcategory": "Mac",
    "baubles": 25,
    "detail": "A calm centre for the room.",
    "specs": [
      "Seven colours",
      "10-core or 12-core M6"
    ],
    "variants": [
      {
        "label": "10-core M6",
        "baubles": 25
      },
      {
        "label": "12-core M6",
        "baubles": 29
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/imac-1.webp",
        "alt": "iMac"
      },
      {
        "src": "/catalogue/imac-2.webp",
        "alt": "iMac"
      }
    ],
    "imageAlt": "iMac",
    "sortOrder": 6
  },
  {
    "slug": "mac-mini",
    "name": "Mac mini",
    "category": "Apple",
    "subcategory": "Mac",
    "baubles": 15,
    "detail": "Small footprint, full desk energy.",
    "specs": [
      "Display, keyboard and mouse are not included."
    ],
    "variants": [
      {
        "label": "M6 · 16GB · 256GB",
        "baubles": 15
      },
      {
        "label": "M5 Pro",
        "baubles": 30
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/mac-mini-1.webp",
        "alt": "Mac mini"
      }
    ],
    "imageAlt": "Mac mini",
    "sortOrder": 7
  },
  {
    "slug": "mac-studio",
    "name": "Mac Studio",
    "category": "Apple",
    "subcategory": "Mac",
    "baubles": 42,
    "detail": "The catalogue ceiling: a small machine with serious intent.",
    "specs": [
      "Display, keyboard and mouse are not included."
    ],
    "variants": [
      {
        "label": "M5 Max",
        "baubles": 42
      },
      {
        "label": "M5 Ultra",
        "baubles": 95
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/mac-studio-1.webp",
        "alt": "Mac Studio"
      }
    ],
    "imageAlt": "Mac Studio",
    "sortOrder": 8
  },
  {
    "slug": "ipad-mini",
    "name": "iPad mini",
    "category": "Apple",
    "subcategory": "iPad",
    "baubles": 12,
    "detail": "A small screen that goes everywhere.",
    "specs": [
      "128GB, 256GB or 512GB"
    ],
    "variants": [
      {
        "label": "128GB",
        "baubles": 12
      },
      {
        "label": "256GB",
        "baubles": 14
      },
      {
        "label": "512GB",
        "baubles": 17
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/ipad-mini-1.webp",
        "alt": "iPad mini"
      },
      {
        "src": "/catalogue/ipad-mini-2.webp",
        "alt": "iPad mini"
      },
      {
        "src": "/catalogue/ipad-mini-3.webp",
        "alt": "iPad mini"
      },
      {
        "src": "/catalogue/ipad-mini-4.webp",
        "alt": "iPad mini"
      },
      {
        "src": "/catalogue/ipad-mini-5.webp",
        "alt": "iPad mini"
      },
      {
        "src": "/catalogue/ipad-mini-6.webp",
        "alt": "iPad mini"
      }
    ],
    "imageAlt": "iPad mini",
    "sortOrder": 9
  },
  {
    "slug": "ipad-11",
    "name": "iPad 11",
    "category": "Apple",
    "subcategory": "iPad",
    "baubles": 7,
    "detail": "Colour for notes, films and slow mornings.",
    "specs": [
      "128GB, 256GB or 512GB"
    ],
    "variants": [
      {
        "label": "128GB",
        "baubles": 7
      },
      {
        "label": "256GB",
        "baubles": 9
      },
      {
        "label": "512GB",
        "baubles": 13
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/ipad-11-1.webp",
        "alt": "iPad 11"
      }
    ],
    "imageAlt": "iPad 11",
    "sortOrder": 10
  },
  {
    "slug": "airpods-pro-3",
    "name": "AirPods Pro 3",
    "category": "Apple",
    "subcategory": "AirPods",
    "baubles": 4,
    "detail": "Quiet for the train, clarity for the call.",
    "specs": [],
    "variants": [],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/airpods-pro-3-1.webp",
        "alt": "AirPods Pro 3"
      }
    ],
    "imageAlt": "AirPods Pro 3",
    "sortOrder": 11
  },
  {
    "slug": "airpods-5",
    "name": "AirPods 5",
    "category": "Apple",
    "subcategory": "AirPods",
    "baubles": 2,
    "detail": "Everyday listening, kept simple.",
    "specs": [
      "USB-C charging case or wireless charging case"
    ],
    "variants": [
      {
        "label": "USB-C charging case",
        "baubles": 2
      },
      {
        "label": "Wireless charging case",
        "baubles": 3
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/airpods-5-1.webp",
        "alt": "AirPods 5"
      }
    ],
    "imageAlt": "AirPods 5",
    "sortOrder": 12
  },
  {
    "slug": "apple-watch-series-12",
    "name": "Apple Watch Series 12",
    "category": "Apple",
    "subcategory": "Watch",
    "baubles": 7,
    "detail": "Time, health and a quiet tap on the wrist.",
    "specs": [
      "Aluminium, titanium or ceramic case options",
      "Standard band basis; desk confirms case and band"
    ],
    "variants": [
      {
        "label": "Aluminium GPS · smaller case",
        "baubles": 7
      },
      {
        "label": "Aluminium GPS · larger case",
        "baubles": 8
      },
      {
        "label": "Aluminium GPS + Cellular · smaller case",
        "baubles": 9
      },
      {
        "label": "Aluminium GPS + Cellular · larger case",
        "baubles": 10
      },
      {
        "label": "Titanium · smaller case",
        "baubles": 13
      },
      {
        "label": "Titanium · larger case",
        "baubles": 13
      },
      {
        "label": "Ceramic · smaller case",
        "baubles": 16
      },
      {
        "label": "Ceramic · larger case",
        "baubles": 17
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/apple-watch-series-12-1.webp",
        "alt": "Apple Watch Series 12"
      }
    ],
    "imageAlt": "Apple Watch Series 12",
    "sortOrder": 13
  },
  {
    "slug": "apple-watch-ultra-4",
    "name": "Apple Watch Ultra 4",
    "category": "Apple",
    "subcategory": "Watch",
    "baubles": 14,
    "detail": "Built for longer days and farther places.",
    "specs": [
      "Standard band or titanium Milanese loop",
      "Product photo to be added"
    ],
    "variants": [
      {
        "label": "Standard band",
        "baubles": 14
      },
      {
        "label": "Titanium Milanese loop",
        "baubles": 16
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/emblem-hero-1.webp",
        "alt": "Apple Watch Ultra 4 photo coming soon"
      }
    ],
    "imageAlt": "Apple Watch Ultra 4 photo coming soon",
    "sortOrder": 14
  },
  {
    "slug": "apple-watch-se-3",
    "name": "Apple Watch SE 3",
    "category": "Apple",
    "subcategory": "Watch",
    "baubles": 4,
    "detail": "The essential watch, without excess.",
    "specs": [
      "40mm or 44mm",
      "GPS or GPS + Cellular"
    ],
    "variants": [
      {
        "label": "GPS 40mm",
        "baubles": 4
      },
      {
        "label": "GPS 44mm",
        "baubles": 5
      },
      {
        "label": "GPS + Cellular 40mm",
        "baubles": 5
      },
      {
        "label": "GPS + Cellular 44mm",
        "baubles": 6
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/apple-watch-se-3-1.webp",
        "alt": "Apple Watch SE 3"
      }
    ],
    "imageAlt": "Apple Watch SE 3",
    "sortOrder": 15
  },
  {
    "slug": "apple-pencil-pro",
    "name": "Apple Pencil Pro",
    "category": "Apple",
    "subcategory": "Pencil",
    "baubles": 2,
    "detail": "For drawing, marking and thinking on glass.",
    "specs": [
      "Desk confirms iPad compatibility; it does not pair with iPad 11."
    ],
    "variants": [],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/apple-pencil-pro-1.webp",
        "alt": "Apple Pencil Pro"
      }
    ],
    "imageAlt": "Apple Pencil Pro",
    "sortOrder": 16
  },
  {
    "slug": "apple-tv-4k",
    "name": "Apple TV 4K",
    "category": "Apple",
    "subcategory": "Home",
    "baubles": 5,
    "detail": "Cinema manners for the living room.",
    "specs": [
      "128GB Wi-Fi + Ethernet",
      "Siri Remote included",
      "TV and HDMI cable are not included."
    ],
    "variants": [],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/apple-tv-4k-1.webp",
        "alt": "Apple TV 4K"
      },
      {
        "src": "/catalogue/apple-tv-4k-2.webp",
        "alt": "Apple TV 4K"
      }
    ],
    "imageAlt": "Apple TV 4K",
    "sortOrder": 17
  },
  {
    "slug": "homepod-mini-2",
    "name": "HomePod mini 2",
    "category": "Apple",
    "subcategory": "Home",
    "baubles": 2,
    "detail": "A small room, filled properly.",
    "specs": [
      "White, pink, green, blue and midnight"
    ],
    "variants": [],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/homepod-mini-2-1.webp",
        "alt": "HomePod mini 2"
      },
      {
        "src": "/catalogue/homepod-mini-2-2.webp",
        "alt": "HomePod mini 2"
      }
    ],
    "imageAlt": "HomePod mini 2",
    "sortOrder": 18
  },
  {
    "slug": "snow-luna-ring",
    "name": "Snow Luna Coffret Ring",
    "category": "Jewelry",
    "subcategory": "Rings",
    "baubles": 19,
    "detail": "Multicolour stones in a coffret setting.",
    "specs": [
      "ビズー マルチカラー K18 K10 プラチナ リング スノールナコフレ",
      "Desk confirms size and availability."
    ],
    "variants": [
      {
        "label": "K10 yellow gold",
        "baubles": 19
      },
      {
        "label": "K18 yellow gold",
        "baubles": 30
      },
      {
        "label": "Pt900",
        "baubles": 30
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/snow-luna-ring-1.webp",
        "alt": "Snow Luna Coffret Ring"
      },
      {
        "src": "/catalogue/snow-luna-ring-2.webp",
        "alt": "Snow Luna Coffret Ring"
      },
      {
        "src": "/catalogue/snow-luna-ring-3.webp",
        "alt": "Snow Luna Coffret Ring"
      },
      {
        "src": "/catalogue/snow-luna-ring-4.webp",
        "alt": "Snow Luna Coffret Ring"
      },
      {
        "src": "/catalogue/snow-luna-ring-5.webp",
        "alt": "Snow Luna Coffret Ring"
      },
      {
        "src": "/catalogue/snow-luna-ring-6.webp",
        "alt": "Snow Luna Coffret Ring"
      },
      {
        "src": "/catalogue/snow-luna-ring-7.webp",
        "alt": "Snow Luna Coffret Ring"
      },
      {
        "src": "/catalogue/snow-luna-ring-8.webp",
        "alt": "Snow Luna Coffret Ring"
      },
      {
        "src": "/catalogue/snow-luna-ring-9.webp",
        "alt": "Snow Luna Coffret Ring"
      }
    ],
    "imageAlt": "Snow Luna Coffret Ring",
    "sortOrder": 19
  },
  {
    "slug": "papillon-mignon-necklace",
    "name": "Papillon Mignon Necklace",
    "category": "Jewelry",
    "subcategory": "Necklaces & pendants",
    "baubles": 5,
    "detail": "A little butterfly, in gold.",
    "specs": [
      "ビズー パピヨンミニョン ネックレス",
      "K10 yellow gold",
      "Diamond or tanzanite; desk confirms availability."
    ],
    "variants": [
      {
        "label": "Diamond",
        "baubles": 5
      },
      {
        "label": "Tanzanite",
        "baubles": 5
      }
    ],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/papillon-mignon-necklace-1.webp",
        "alt": "Papillon Mignon Necklace"
      },
      {
        "src": "/catalogue/papillon-mignon-necklace-2.webp",
        "alt": "Papillon Mignon Necklace"
      }
    ],
    "imageAlt": "Papillon Mignon Necklace",
    "sortOrder": 20
  },
  {
    "slug": "k18-round-hoops",
    "name": "K18 Yellow Gold Round Hoops",
    "category": "Jewelry",
    "subcategory": "Earrings",
    "baubles": 4,
    "detail": "Plain round hoops, no stones.",
    "specs": [
      "K18 yellow gold",
      "Approximately 14.5 × 15mm; width approximately 2mm"
    ],
    "variants": [],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/k18-round-hoops-1.webp",
        "alt": "K18 Yellow Gold Round Hoops"
      },
      {
        "src": "/catalogue/k18-round-hoops-2.webp",
        "alt": "K18 Yellow Gold Round Hoops"
      }
    ],
    "imageAlt": "K18 Yellow Gold Round Hoops",
    "sortOrder": 21
  },
  {
    "slug": "k18-tapered-hoops-held",
    "name": "K18 Yellow Gold Tapered Hoops",
    "category": "Jewelry",
    "subcategory": "Earrings",
    "baubles": null,
    "detail": "Held while the exact model is confirmed.",
    "specs": [
      "Bauble value to confirm",
      "Not yet available for exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [
      {
        "src": "/catalogue/k18-tapered-hoops-held-1.webp",
        "alt": "K18 Yellow Gold Tapered Hoops"
      }
    ],
    "imageAlt": "K18 Yellow Gold Tapered Hoops",
    "sortOrder": 22
  },
  {
    "slug": "snaptravel-kit-pro-2",
    "name": "SnapTravel Kit Pro 2",
    "category": "Stream Gear",
    "subcategory": "Creator kit",
    "baubles": 3,
    "detail": "A compact 3-in-1 setup for travelling creators.",
    "specs": [
      "MagSafe camera grip",
      "5,000mAh battery with Qi2",
      "Selfie stick converting to tripod",
      "Magnetic LED ring light",
      "Detachable Bluetooth remote and travel pouch",
      "MagSafe iPhone required and not included."
    ],
    "variants": [],
    "status": "available",
    "images": [
      {
        "src": "/catalogue/snaptravel-kit-pro-2-1.webp",
        "alt": "SnapTravel Kit Pro 2"
      },
      {
        "src": "/catalogue/snaptravel-kit-pro-2-2.webp",
        "alt": "SnapTravel Kit Pro 2"
      },
      {
        "src": "/catalogue/snaptravel-kit-pro-2-3.webp",
        "alt": "SnapTravel Kit Pro 2"
      },
      {
        "src": "/catalogue/snaptravel-kit-pro-2-4.webp",
        "alt": "SnapTravel Kit Pro 2"
      }
    ],
    "imageAlt": "SnapTravel Kit Pro 2",
    "sortOrder": 23
  },
  {
    "slug": "urban-flagship-tee-black",
    "name": "Aero Ring & Gem Tee — Black",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-hero-1.webp",
        "alt": "Aero Ring & Gem Tee — Black design preview"
      }
    ],
    "imageAlt": "Aero Ring & Gem Tee — Black design preview",
    "sortOrder": 24
  },
  {
    "slug": "urban-emblem-tee-white",
    "name": "Aero & Kova Emblem Tee — White",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-flat-1.webp",
        "alt": "Aero & Kova Emblem Tee — White design preview"
      }
    ],
    "imageAlt": "Aero & Kova Emblem Tee — White design preview",
    "sortOrder": 25
  },
  {
    "slug": "urban-one-point-tee",
    "name": "Aero & Kova One-Point Tee",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-flat-1.webp",
        "alt": "Aero & Kova One-Point Tee design preview"
      }
    ],
    "imageAlt": "Aero & Kova One-Point Tee design preview",
    "sortOrder": 26
  },
  {
    "slug": "urban-oversized-tee",
    "name": "Aero & Kova Oversized Tee",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-hero-1.webp",
        "alt": "Aero & Kova Oversized Tee design preview"
      }
    ],
    "imageAlt": "Aero & Kova Oversized Tee design preview",
    "sortOrder": 27
  },
  {
    "slug": "urban-heavyweight-tee",
    "name": "Aero & Kova Heavyweight Tee",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-hero-1.webp",
        "alt": "Aero & Kova Heavyweight Tee design preview"
      }
    ],
    "imageAlt": "Aero & Kova Heavyweight Tee design preview",
    "sortOrder": 28
  },
  {
    "slug": "urban-lightweight-tee",
    "name": "Aero & Kova Lightweight Tee",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-flat-1.webp",
        "alt": "Aero & Kova Lightweight Tee design preview"
      }
    ],
    "imageAlt": "Aero & Kova Lightweight Tee design preview",
    "sortOrder": 29
  },
  {
    "slug": "urban-dry-tee",
    "name": "Aero & Kova Dry Tee",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-flat-1.webp",
        "alt": "Aero & Kova Dry Tee design preview"
      }
    ],
    "imageAlt": "Aero & Kova Dry Tee design preview",
    "sortOrder": 30
  },
  {
    "slug": "urban-standard-hoodie",
    "name": "Aero & Kova Standard Hoodie",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-hero-1.webp",
        "alt": "Aero & Kova Standard Hoodie design preview"
      }
    ],
    "imageAlt": "Aero & Kova Standard Hoodie design preview",
    "sortOrder": 31
  },
  {
    "slug": "urban-big-hoodie",
    "name": "Aero & Kova Big Hoodie",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-hero-1.webp",
        "alt": "Aero & Kova Big Hoodie design preview"
      }
    ],
    "imageAlt": "Aero & Kova Big Hoodie design preview",
    "sortOrder": 32
  },
  {
    "slug": "urban-heavyweight-hoodie",
    "name": "Aero & Kova Heavyweight Hoodie",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-hero-1.webp",
        "alt": "Aero & Kova Heavyweight Hoodie design preview"
      }
    ],
    "imageAlt": "Aero & Kova Heavyweight Hoodie design preview",
    "sortOrder": 33
  },
  {
    "slug": "urban-heavyweight-zip-hoodie",
    "name": "Aero & Kova Heavyweight Zip Hoodie",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-hero-1.webp",
        "alt": "Aero & Kova Heavyweight Zip Hoodie design preview"
      }
    ],
    "imageAlt": "Aero & Kova Heavyweight Zip Hoodie design preview",
    "sortOrder": 34
  },
  {
    "slug": "urban-cap",
    "name": "Aero & Kova Cap",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-flat-1.webp",
        "alt": "Aero & Kova Cap design preview"
      }
    ],
    "imageAlt": "Aero & Kova Cap design preview",
    "sortOrder": 35
  },
  {
    "slug": "urban-mug",
    "name": "Aero & Kova Mug",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-disc-1.webp",
        "alt": "Aero & Kova Mug design preview"
      }
    ],
    "imageAlt": "Aero & Kova Mug design preview",
    "sortOrder": 36
  },
  {
    "slug": "urban-long-glass",
    "name": "Aero & Kova Long Glass",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-disc-1.webp",
        "alt": "Aero & Kova Long Glass design preview"
      }
    ],
    "imageAlt": "Aero & Kova Long Glass design preview",
    "sortOrder": 37
  },
  {
    "slug": "urban-sticker",
    "name": "Aero & Kova Emblem Sticker",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "The gold ring and sky-blue gem, kept simple.",
    "specs": [
      "Urban Merch online collection",
      "Design preview shown; product photography to be added"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-disc-1.webp",
        "alt": "Aero & Kova Emblem Sticker design preview"
      }
    ],
    "imageAlt": "Aero & Kova Emblem Sticker design preview",
    "sortOrder": 38
  }
];

const PUBLIC_FIELDS = ["slug", "name", "category", "subcategory", "baubles", "detail", "specs", "variants", "status", "images", "imageAlt", "sortOrder"] as const;

export function toPublicCatalogueItem(item: CatalogueItem): PublicCatalogueItem {
  const out: Record<string, unknown> = {};
  for (const field of PUBLIC_FIELDS) {
    if (item[field] !== undefined) out[field] = item[field];
  }
  return out as PublicCatalogueItem;
}

export function publicCatalogue(items: CatalogueItem[] = CATALOGUE_SEED): PublicCatalogueItem[] {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder).map(toPublicCatalogueItem);
}

export function baubleLabel(item: Pick<PublicCatalogueItem, "baubles" | "variants" | "status">): string {
  if (item.status === "held") return "Price to confirm";
  if (item.status === "urban") return "Urban Merch";
  if (item.variants.length > 0) {
    const values = item.variants.map((variant) => variant.baubles);
    const min = Math.min(...values);
    const max = Math.max(...values);
    return min === max ? `${min} baubles` : `${min}–${max} baubles`;
  }
  return item.baubles === null ? "Price to confirm" : `${item.baubles} baubles`;
}
