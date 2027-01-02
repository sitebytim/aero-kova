export const CATEGORIES = ["Apple", "Louis Vuitton", "Jewelry", "Accessories", "Men's Formal", "Women's Most Requested", "Men's Most Requested", "Tokyo Brands", "Okayama Brands", "Tech", "Stream Gear", "Media Equipment", "Supermarket", "Teahouse Tea", "Yachts", "Vehicles", "Coins", "Rare Plush", "Intimates", "Wish Gallery", "Popularity", "Urban Merch"] as const;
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
      "Standard band or titanium Milanese loop"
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
        "src": "/catalogue/apple-watch-ultra-4-1.webp",
        "alt": "Apple Watch Ultra 4 in black and natural titanium"
      }
    ],
    "imageAlt": "Apple Watch Ultra 4 in black and natural titanium",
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
    "slug": "urban-mug",
    "name": "Ring & Gem Mug",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "Ring & Gem mug — keeper piece, stays online.",
    "specs": [
      "Urban Merch keeper",
      "Mug"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-disc-1.webp",
        "alt": "Ring & Gem Mug design preview"
      }
    ],
    "imageAlt": "Ring & Gem Mug design preview",
    "sortOrder": 36
  },
  {
    "slug": "urban-long-glass",
    "name": "Ring & Gem Long Glass Cup",
    "category": "Urban Merch",
    "subcategory": "Emblem collection",
    "baubles": null,
    "detail": "Ring & Gem long glass cup — keeper piece, stays online.",
    "specs": [
      "Urban Merch keeper",
      "Long glass cup"
    ],
    "variants": [],
    "status": "urban",
    "images": [
      {
        "src": "/catalogue/emblem-disc-1.webp",
        "alt": "Ring & Gem Long Glass Cup design preview"
      }
    ],
    "imageAlt": "Ring & Gem Long Glass Cup design preview",
    "sortOrder": 37
  },
  {
    "slug": "ring-gem-keychain",
    "name": "Ring & Gem Keychain",
    "category": "Urban Merch",
    "baubles": null,
    "detail": "Ring & Gem keychain — coming soon.",
    "specs": [
      "Urban Merch keeper",
      "Coming soon"
    ],
    "variants": [],
    "status": "urban",
    "images": [{"src": "/catalogue/iphone-duo-1.webp", "alt": "Ring & Gem Keychain"}],
    "imageAlt": "Ring & Gem Keychain",
    "sortOrder": 38
  },
  {
    "slug": "louis-vuitton-shelf-01",
    "name": "Louis Vuitton shelf piece 01",
    "category": "Louis Vuitton",
    "baubles": 5,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-01-1.webp", "alt": "Louis Vuitton shelf piece 01"}],
    "imageAlt": "Louis Vuitton shelf piece 01",
    "sortOrder": 39
  },
  {
    "slug": "louis-vuitton-shelf-02",
    "name": "Louis Vuitton shelf piece 02",
    "category": "Louis Vuitton",
    "baubles": 5,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-02-1.webp", "alt": "Louis Vuitton shelf piece 02"}],
    "imageAlt": "Louis Vuitton shelf piece 02",
    "sortOrder": 40
  },
  {
    "slug": "louis-vuitton-shelf-03",
    "name": "Louis Vuitton shelf piece 03",
    "category": "Louis Vuitton",
    "baubles": 16,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-03-1.webp", "alt": "Louis Vuitton shelf piece 03"}],
    "imageAlt": "Louis Vuitton shelf piece 03",
    "sortOrder": 41
  },
  {
    "slug": "louis-vuitton-shelf-04",
    "name": "Louis Vuitton shelf piece 04",
    "category": "Louis Vuitton",
    "baubles": 17,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-04-1.webp", "alt": "Louis Vuitton shelf piece 04"}],
    "imageAlt": "Louis Vuitton shelf piece 04",
    "sortOrder": 42
  },
  {
    "slug": "louis-vuitton-shelf-05",
    "name": "Louis Vuitton shelf piece 05",
    "category": "Louis Vuitton",
    "baubles": 18,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-05-1.webp", "alt": "Louis Vuitton shelf piece 05"}],
    "imageAlt": "Louis Vuitton shelf piece 05",
    "sortOrder": 43
  },
  {
    "slug": "louis-vuitton-shelf-06",
    "name": "Louis Vuitton shelf piece 06",
    "category": "Louis Vuitton",
    "baubles": 18,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-06-1.webp", "alt": "Louis Vuitton shelf piece 06"}],
    "imageAlt": "Louis Vuitton shelf piece 06",
    "sortOrder": 44
  },
  {
    "slug": "louis-vuitton-shelf-07",
    "name": "Louis Vuitton shelf piece 07",
    "category": "Louis Vuitton",
    "baubles": 22,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-07-1.webp", "alt": "Louis Vuitton shelf piece 07"}],
    "imageAlt": "Louis Vuitton shelf piece 07",
    "sortOrder": 45
  },
  {
    "slug": "louis-vuitton-shelf-08",
    "name": "Louis Vuitton shelf piece 08",
    "category": "Louis Vuitton",
    "baubles": 29,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-08-1.webp", "alt": "Louis Vuitton shelf piece 08"}],
    "imageAlt": "Louis Vuitton shelf piece 08",
    "sortOrder": 46
  },
  {
    "slug": "louis-vuitton-shelf-09",
    "name": "Louis Vuitton shelf piece 09",
    "category": "Louis Vuitton",
    "baubles": 34,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-09-1.webp", "alt": "Louis Vuitton shelf piece 09"}],
    "imageAlt": "Louis Vuitton shelf piece 09",
    "sortOrder": 47
  },
  {
    "slug": "louis-vuitton-shelf-10",
    "name": "Louis Vuitton shelf piece 10",
    "category": "Louis Vuitton",
    "baubles": 41,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-10-1.webp", "alt": "Louis Vuitton shelf piece 10"}],
    "imageAlt": "Louis Vuitton shelf piece 10",
    "sortOrder": 48
  },
  {
    "slug": "louis-vuitton-shelf-11",
    "name": "Louis Vuitton shelf piece 11",
    "category": "Louis Vuitton",
    "baubles": 43,
    "detail": "Eleven-piece Louis Vuitton ladder in the full Space; baubles-only here, no brand link or yen price.",
    "specs": [
      "Baubles-only",
      "Authorised sourcing only once funded",
      "Nano value provisional where marked in Space"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/louis-vuitton-shelf-11-1.webp", "alt": "Louis Vuitton shelf piece 11"}],
    "imageAlt": "Louis Vuitton shelf piece 11",
    "sortOrder": 49
  },
  {
    "slug": "classic-three-piece-suit",
    "name": "Classic three-piece suit",
    "category": "Men's Formal",
    "baubles": null,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/classic-three-piece-suit-1.webp", "alt": "Classic three-piece suit"}],
    "imageAlt": "Classic three-piece suit",
    "sortOrder": 50
  },
  {
    "slug": "trench-coat",
    "name": "Trench coat",
    "category": "Men's Formal",
    "baubles": null,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/trench-coat-1.webp", "alt": "Trench coat"}],
    "imageAlt": "Trench coat",
    "sortOrder": 51
  },
  {
    "slug": "formal-loafers",
    "name": "Formal loafers",
    "category": "Men's Formal",
    "baubles": null,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/formal-loafers-1.webp", "alt": "Formal loafers"}],
    "imageAlt": "Formal loafers",
    "sortOrder": 52
  },
  {
    "slug": "luxury-sunglasses",
    "name": "Luxury sunglasses",
    "category": "Men's Formal",
    "baubles": null,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/luxury-sunglasses-1.webp", "alt": "Luxury sunglasses"}],
    "imageAlt": "Luxury sunglasses",
    "sortOrder": 53
  },
  {
    "slug": "tabio-business-socks-set",
    "name": "Tabio MEN business socks · set of five",
    "category": "Men's Formal",
    "baubles": 1,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/tabio-business-socks-set-1.webp", "alt": "Tabio MEN business socks · set of five"}],
    "imageAlt": "Tabio MEN business socks · set of five",
    "sortOrder": 54
  },
  {
    "slug": "halison-merino-socks-set",
    "name": "HALISON fine merino business socks · set of five",
    "category": "Men's Formal",
    "baubles": 1,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/halison-merino-socks-set-1.webp", "alt": "HALISON fine merino business socks · set of five"}],
    "imageAlt": "HALISON fine merino business socks · set of five",
    "sortOrder": 55
  },
  {
    "slug": "gunze-body-wild-set",
    "name": "GUNZE BODY WILD boxers · set of five",
    "category": "Men's Formal",
    "baubles": 1,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/gunze-body-wild-set-1.webp", "alt": "GUNZE BODY WILD boxers · set of five"}],
    "imageAlt": "GUNZE BODY WILD boxers · set of five",
    "sortOrder": 56
  },
  {
    "slug": "uniqlo-london-striped-set",
    "name": "UNIQLO Woven Trunks · London Striped · set of five",
    "category": "Men's Formal",
    "baubles": 1,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/uniqlo-london-striped-set-1.webp", "alt": "UNIQLO Woven Trunks · London Striped · set of five"}],
    "imageAlt": "UNIQLO Woven Trunks · London Striped · set of five",
    "sortOrder": 57
  },
  {
    "slug": "burberry-check-cashmere-socks",
    "name": "Burberry check cotton-cashmere socks",
    "category": "Men's Formal",
    "baubles": 2,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/burberry-check-cashmere-socks-1.webp", "alt": "Burberry check cotton-cashmere socks"}],
    "imageAlt": "Burberry check cotton-cashmere socks",
    "sortOrder": 58
  },
  {
    "slug": "burberry-check-cotton-socks",
    "name": "Burberry check cotton socks",
    "category": "Men's Formal",
    "baubles": 2,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/burberry-check-cotton-socks-1.webp", "alt": "Burberry check cotton socks"}],
    "imageAlt": "Burberry check cotton socks",
    "sortOrder": 59
  },
  {
    "slug": "burberry-check-boxers",
    "name": "Burberry check cotton boxer shorts",
    "category": "Men's Formal",
    "baubles": 2,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/burberry-check-boxers-1.webp", "alt": "Burberry check cotton boxer shorts"}],
    "imageAlt": "Burberry check cotton boxer shorts",
    "sortOrder": 60
  },
  {
      "slug": "formal-dress-shirt",
      "name": "Formal dress shirt",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-dress-shirt-1.webp", "alt": "Formal dress shirt"}],
      "imageAlt": "Formal dress shirt",
      "sortOrder": 60.1
  },
  {
      "slug": "formal-blazer",
      "name": "Formal blazer",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-blazer-1.webp", "alt": "Formal blazer"}],
      "imageAlt": "Formal blazer",
      "sortOrder": 60.11
  },
  {
      "slug": "formal-waistcoat",
      "name": "Waistcoat",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-waistcoat-1.webp", "alt": "Waistcoat"}],
      "imageAlt": "Waistcoat",
      "sortOrder": 60.120000000000005
  },
  {
      "slug": "formal-dress-trousers",
      "name": "Dress trousers",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-dress-trousers-1.webp", "alt": "Dress trousers"}],
      "imageAlt": "Dress trousers",
      "sortOrder": 60.13
  },
  {
      "slug": "formal-silk-tie",
      "name": "Silk tie",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-silk-tie-1.webp", "alt": "Silk tie"}],
      "imageAlt": "Silk tie",
      "sortOrder": 60.14
  },
  {
      "slug": "formal-pocket-square",
      "name": "Pocket square",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-pocket-square-1.webp", "alt": "Pocket square"}],
      "imageAlt": "Pocket square",
      "sortOrder": 60.15
  },
  {
      "slug": "formal-cufflinks",
      "name": "Cufflinks",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-cufflinks-1.webp", "alt": "Cufflinks"}],
      "imageAlt": "Cufflinks",
      "sortOrder": 60.160000000000004
  },
  {
      "slug": "formal-dress-shoes",
      "name": "Dress shoes",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-dress-shoes-1.webp", "alt": "Dress shoes"}],
      "imageAlt": "Dress shoes",
      "sortOrder": 60.17
  },
  {
      "slug": "formal-overcoat",
      "name": "Formal overcoat",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-overcoat-1.webp", "alt": "Formal overcoat"}],
      "imageAlt": "Formal overcoat",
      "sortOrder": 60.18
  },
  {
      "slug": "formal-turtleneck",
      "name": "Fine turtleneck",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-turtleneck-1.webp", "alt": "Fine turtleneck"}],
      "imageAlt": "Fine turtleneck",
      "sortOrder": 60.190000000000005
  },
  {
      "slug": "formal-dress-watch",
      "name": "Dress watch",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-dress-watch-1.webp", "alt": "Dress watch"}],
      "imageAlt": "Dress watch",
      "sortOrder": 60.2
  },
  {
      "slug": "formal-leather-belt",
      "name": "Leather belt",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-leather-belt-1.webp", "alt": "Leather belt"}],
      "imageAlt": "Leather belt",
      "sortOrder": 60.21
  },
  {
      "slug": "formal-gloves",
      "name": "Formal gloves",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-gloves-1.webp", "alt": "Formal gloves"}],
      "imageAlt": "Formal gloves",
      "sortOrder": 60.22
  },
  {
      "slug": "formal-scarf",
      "name": "Formal scarf",
      "category": "Men's Formal",
      "baubles": null,
      "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes; provisional baubles desk-confirmed.",
      "specs": [
          "26-piece shelf",
          "Rent-to-own lanes desk-confirmed"
      ],
      "variants": [],
      "status": "held",
      "images": [{"src": "/catalogue/formal-scarf-1.webp", "alt": "Formal scarf"}],
      "imageAlt": "Formal scarf",
      "sortOrder": 60.230000000000004
  },
  {
    "slug": "wardrobe-rent-to-own",
    "name": "Uniform + wardrobe rent-to-own lanes",
    "category": "Men's Formal",
    "baubles": null,
    "detail": "Men’s Formal shelf: 26 pieces plus six rent-to-own lanes in the full Space; provisional baubles where shown.",
    "specs": [
      "26-piece shelf in full Space",
      "Rent-to-own lanes desk-confirmed",
      "Hygiene pieces purchase-only"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/wardrobe-rent-to-own-1.webp", "alt": "Uniform + wardrobe rent-to-own lanes"}],
    "imageAlt": "Uniform + wardrobe rent-to-own lanes",
    "sortOrder": 61
  },
  {
    "slug": "tasaki-balance-ring",
    "name": "TASAKI balance ring",
    "category": "Jewelry",
    "baubles": 58,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/tasaki-balance-ring-1.webp", "alt": "TASAKI balance ring"}],
    "imageAlt": "TASAKI balance ring",
    "sortOrder": 62
  },
  {
    "slug": "mikimoto-piece",
    "name": "Mikimoto piece",
    "category": "Jewelry",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/mikimoto-piece-1.webp", "alt": "Mikimoto piece"}],
    "imageAlt": "Mikimoto piece",
    "sortOrder": 63
  },
  {
    "slug": "four-c-piece",
    "name": "4°C piece",
    "category": "Jewelry",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/four-c-piece-1.webp", "alt": "4°C piece"}],
    "imageAlt": "4°C piece",
    "sortOrder": 64
  },
  {
    "slug": "kaneko-optical-john",
    "name": "Kaneko Optical John",
    "category": "Accessories",
    "baubles": 2,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/kaneko-optical-john-1.webp", "alt": "Kaneko Optical John"}],
    "imageAlt": "Kaneko Optical John",
    "sortOrder": 65
  },
  {
    "slug": "hender-scheme-piece",
    "name": "Hender Scheme piece",
    "category": "Accessories",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/hender-scheme-piece-1.webp", "alt": "Hender Scheme piece"}],
    "imageAlt": "Hender Scheme piece",
    "sortOrder": 66
  },
  {
    "slug": "kinu-piece",
    "name": "KINU piece",
    "category": "Accessories",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/kinu-piece-1.webp", "alt": "KINU piece"}],
    "imageAlt": "KINU piece",
    "sortOrder": 67
  },
  {
    "slug": "muse-charm",
    "name": "Muse Charm",
    "category": "Accessories",
    "baubles": 5,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/muse-charm-1.webp", "alt": "Muse Charm"}],
    "imageAlt": "Muse Charm",
    "sortOrder": 68
  },
  {
    "slug": "porter-piece",
    "name": "PORTER piece",
    "category": "Tokyo Brands",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/porter-piece-1.webp", "alt": "PORTER piece"}],
    "imageAlt": "PORTER piece",
    "sortOrder": 69
  },
  {
    "slug": "seiko-presage",
    "name": "Seiko Presage",
    "category": "Tokyo Brands",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/seiko-presage-1.webp", "alt": "Seiko Presage"}],
    "imageAlt": "Seiko Presage",
    "sortOrder": 70
  },
  {
    "slug": "bao-bao-piece",
    "name": "BAO BAO ISSEY MIYAKE piece",
    "category": "Tokyo Brands",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/bao-bao-piece-1.webp", "alt": "BAO BAO ISSEY MIYAKE piece"}],
    "imageAlt": "BAO BAO ISSEY MIYAKE piece",
    "sortOrder": 71
  },
  {
    "slug": "momotaro-piece",
    "name": "MOMOTARO piece",
    "category": "Okayama Brands",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/momotaro-piece-1.webp", "alt": "MOMOTARO piece"}],
    "imageAlt": "MOMOTARO piece",
    "sortOrder": 72
  },
  {
    "slug": "kapital-piece",
    "name": "KAPITAL piece",
    "category": "Okayama Brands",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/kapital-piece-1.webp", "alt": "KAPITAL piece"}],
    "imageAlt": "KAPITAL piece",
    "sortOrder": 73
  },
  {
    "slug": "pure-blue-japan-piece",
    "name": "Pure Blue Japan piece",
    "category": "Okayama Brands",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/pure-blue-japan-piece-1.webp", "alt": "Pure Blue Japan piece"}],
    "imageAlt": "Pure Blue Japan piece",
    "sortOrder": 74
  },
  {
    "slug": "sony-xm6",
    "name": "Sony WH-1000XM6",
    "category": "Tech",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/sony-xm6-1.webp", "alt": "Sony WH-1000XM6"}],
    "imageAlt": "Sony WH-1000XM6",
    "sortOrder": 75
  },
  {
    "slug": "nintendo-switch-2",
    "name": "Nintendo Switch 2",
    "category": "Tech",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/nintendo-switch-2-1.webp", "alt": "Nintendo Switch 2"}],
    "imageAlt": "Nintendo Switch 2",
    "sortOrder": 76
  },
  {
    "slug": "g-shock-piece",
    "name": "G-SHOCK piece",
    "category": "Tech",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/g-shock-piece-1.webp", "alt": "G-SHOCK piece"}],
    "imageAlt": "G-SHOCK piece",
    "sortOrder": 77
  },
  {
    "slug": "sony-zv-e10-ii",
    "name": "Sony ZV-E10 II",
    "category": "Media Equipment",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/sony-zv-e10-ii-1.webp", "alt": "Sony ZV-E10 II"}],
    "imageAlt": "Sony ZV-E10 II",
    "sortOrder": 78
  },
  {
    "slug": "canon-r50-v",
    "name": "Canon R50 V",
    "category": "Media Equipment",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/canon-r50-v-1.webp", "alt": "Canon R50 V"}],
    "imageAlt": "Canon R50 V",
    "sortOrder": 79
  },
  {
    "slug": "zoom-h6essential",
    "name": "Zoom H6essential",
    "category": "Media Equipment",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/zoom-h6essential-1.webp", "alt": "Zoom H6essential"}],
    "imageAlt": "Zoom H6essential",
    "sortOrder": 80
  },
  {
    "slug": "yamazaki-12",
    "name": "Yamazaki 12",
    "category": "Supermarket",
    "baubles": 2,
    "detail": "Shelf-stable only — no fresh fruit, meat or cold-chain pieces.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/yamazaki-12-1.webp", "alt": "Yamazaki 12"}],
    "imageAlt": "Yamazaki 12",
    "sortOrder": 81
  },
  {
    "slug": "yoku-moku-cigare-48",
    "name": "Yoku Moku Cigare · 48",
    "category": "Supermarket",
    "baubles": 1,
    "detail": "Shelf-stable only — no fresh fruit, meat or cold-chain pieces.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/yoku-moku-cigare-48-1.webp", "alt": "Yoku Moku Cigare · 48"}],
    "imageAlt": "Yoku Moku Cigare · 48",
    "sortOrder": 82
  },
  {
    "slug": "toraya-yokan-24",
    "name": "Toraya Small Yokan · 24",
    "category": "Supermarket",
    "baubles": 1,
    "detail": "Shelf-stable only — no fresh fruit, meat or cold-chain pieces.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/toraya-yokan-24-1.webp", "alt": "Toraya Small Yokan · 24"}],
    "imageAlt": "Toraya Small Yokan · 24",
    "sortOrder": 83
  },
  {
    "slug": "refa-piece",
    "name": "ReFa piece",
    "category": "Women's Most Requested",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/refa-piece-1.webp", "alt": "ReFa piece"}],
    "imageAlt": "ReFa piece",
    "sortOrder": 84
  },
  {
    "slug": "ya-man-piece",
    "name": "YA-MAN piece",
    "category": "Women's Most Requested",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/ya-man-piece-1.webp", "alt": "YA-MAN piece"}],
    "imageAlt": "YA-MAN piece",
    "sortOrder": 85
  },
  {
    "slug": "shiseido-piece",
    "name": "Shiseido piece",
    "category": "Women's Most Requested",
    "baubles": null,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/shiseido-piece-1.webp", "alt": "Shiseido piece"}],
    "imageAlt": "Shiseido piece",
    "sortOrder": 86
  },
  {
    "slug": "lamdash-palm-in-pro",
    "name": "LAMDASH Palm-in PRO 9",
    "category": "Men's Most Requested",
    "baubles": 9,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/lamdash-palm-in-pro-1.webp", "alt": "LAMDASH Palm-in PRO 9"}],
    "imageAlt": "LAMDASH Palm-in PRO 9",
    "sortOrder": 87
  },
  {
    "slug": "onitsuka-mexico-66",
    "name": "Onitsuka Tiger MEXICO 66",
    "category": "Men's Most Requested",
    "baubles": 2,
    "detail": "Modelled by our doll until actual models are recruited. Baubles-only in the public catalogue.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange",
      "Doll modelling until actual models are recruited"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/onitsuka-mexico-66-1.webp", "alt": "Onitsuka Tiger MEXICO 66"}, {"src": "/catalogue/onitsuka-mexico-66-doll.webp", "alt": "Ginger afro crown doll modelling Tiger sneakers"}],
    "imageAlt": "Onitsuka Tiger MEXICO 66",
    "sortOrder": 88
  },
  {
    "slug": "shiseido-men-ultimune",
    "name": "SHISEIDO MEN Ultimune",
    "category": "Men's Most Requested",
    "baubles": 2,
    "detail": "Baubles-only in the public catalogue; details after tapping in the full Space.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/shiseido-men-ultimune-1.webp", "alt": "SHISEIDO MEN Ultimune"}],
    "imageAlt": "SHISEIDO MEN Ultimune",
    "sortOrder": 89
  },
  {
    "slug": "sanlorenzo-sx120",
    "name": "Sanlorenzo SX120",
    "category": "Yachts",
    "baubles": null,
    "detail": "Sanlorenzo crossover flagship, exterior on water, helm and saloon interior. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 36.58 m \u00b7 beam 8.00 m",
      "10 guests \u00b7 6 crew \u00b7 max 24 kn",
      "Crossover flagship \u00b7 beach club terraces",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/sanlorenzo-sx120-1.webp", "alt": "Sanlorenzo SX120"}, {"src": "/catalogue/sanlorenzo-sx120-2.webp", "alt": "Sanlorenzo SX120 — interior"}, {"src": "/catalogue/sanlorenzo-sx120-3.webp", "alt": "Sanlorenzo SX120 — stern exterior on water"}, {"src": "/catalogue/sanlorenzo-sx120-4.webp", "alt": "Sanlorenzo SX120 — cockpit helm"}, {"src": "/catalogue/sanlorenzo-sx120-5.webp", "alt": "Sanlorenzo SX120 — cabin saloon interior"}],
    "imageAlt": "Sanlorenzo SX120",
    "sortOrder": 90
  },
  {
    "slug": "sanlorenzo-sd132",
    "name": "Sanlorenzo SD132",
    "category": "Yachts",
    "baubles": null,
    "detail": "Sanlorenzo semi-displacement flagship, exterior, helm and interior. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 40.70 m \u00b7 beam 8.47 m",
      "10 guests \u00b7 8 crew \u00b7 max 17 kn",
      "Semi-displacement \u00b7 70 m\u00b2 beach area",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/sanlorenzo-sd132-1.webp", "alt": "Sanlorenzo SD132"}, {"src": "/catalogue/sanlorenzo-sd132-2.webp", "alt": "Sanlorenzo SD132 — interior"}, {"src": "/catalogue/sanlorenzo-sd132-3.webp", "alt": "Sanlorenzo SD132 — stern exterior on water"}, {"src": "/catalogue/sanlorenzo-sd132-4.webp", "alt": "Sanlorenzo SD132 — cockpit helm"}, {"src": "/catalogue/sanlorenzo-sd132-5.webp", "alt": "Sanlorenzo SD132 — cabin saloon interior"}],
    "imageAlt": "Sanlorenzo SD132",
    "sortOrder": 91
  },
  {
    "slug": "sanlorenzo-sl120a",
    "name": "Sanlorenzo SL120A",
    "category": "Yachts",
    "baubles": null,
    "detail": "Sanlorenzo asymmetric superyacht, exterior, helm and saloon. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 36.92 m \u00b7 beam 7.60 m",
      "10 guests \u00b7 5 cabins \u00b7 6 crew",
      "Asymmetric widebody layout",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/sanlorenzo-sl120a-1.webp", "alt": "Sanlorenzo SL120A"}, {"src": "/catalogue/sanlorenzo-sl120a-2.webp", "alt": "Sanlorenzo SL120A — interior"}, {"src": "/catalogue/sanlorenzo-sl120a-3.webp", "alt": "Sanlorenzo SL120A — stern exterior on water"}, {"src": "/catalogue/sanlorenzo-sl120a-4.webp", "alt": "Sanlorenzo SL120A — cockpit helm"}, {"src": "/catalogue/sanlorenzo-sl120a-5.webp", "alt": "Sanlorenzo SL120A — cabin saloon interior"}],
    "imageAlt": "Sanlorenzo SL120A",
    "sortOrder": 92
  },
  {
    "slug": "sanlorenzo-sp110",
    "name": "Sanlorenzo SP110",
    "category": "Yachts",
    "baubles": null,
    "detail": "Sanlorenzo sport coup\u00e9, stern exterior, helm and interior. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 33.04 m \u00b7 beam 8.20 m",
      "Max 39 kn \u00b7 3 guest cabins",
      "Sport coup\u00e9 \u00b7 triple MAN V12",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/sanlorenzo-sp110-1.webp", "alt": "Sanlorenzo SP110"}, {"src": "/catalogue/sanlorenzo-sp110-2.webp", "alt": "Sanlorenzo SP110 — interior"}, {"src": "/catalogue/sanlorenzo-sp110-3.webp", "alt": "Sanlorenzo SP110 — stern exterior on water"}, {"src": "/catalogue/sanlorenzo-sp110-4.webp", "alt": "Sanlorenzo SP110 — cockpit helm"}, {"src": "/catalogue/sanlorenzo-sp110-5.webp", "alt": "Sanlorenzo SP110 — cabin saloon interior"}],
    "imageAlt": "Sanlorenzo SP110",
    "sortOrder": 93
  },
  {
    "slug": "ponam-35sv",
    "name": "Toyota PONAM-35SV",
    "category": "Yachts",
    "baubles": 12000,
    "detail": "Toyota PONAM Japanese cruiser, exterior, helm and cabin. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 11.95 m \u00b7 beam 3.94 m",
      "Twin 370 PS diesel \u00b7 12 persons",
      "Aluminium hull \u00b7 fuel 850 L",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/ponam-35sv-1.webp", "alt": "Toyota PONAM-35SV"}, {"src": "/catalogue/ponam-35sv-2.webp", "alt": "Toyota PONAM-35SV — interior"}, {"src": "/catalogue/ponam-35sv-3.webp", "alt": "Toyota PONAM-35SV — stern exterior on water"}, {"src": "/catalogue/ponam-35sv-4.webp", "alt": "Toyota PONAM-35SV — cockpit helm"}, {"src": "/catalogue/ponam-35sv-5.webp", "alt": "Toyota PONAM-35SV — cabin saloon interior"}],
    "imageAlt": "Toyota PONAM-35SV",
    "sortOrder": 94
  },
  {
    "slug": "exult-43",
    "name": "Yamaha EXULT 43",
    "category": "Yachts",
    "baubles": 16431,
    "detail": "Yamaha EXULT 43 luxury cruiser, exterior on water, helm and interior. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "43 ft class Japanese luxury cruiser",
      "Exterior, helm and saloon detail",
      "Desk confirms specification",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/exult-43-1.webp", "alt": "Yamaha EXULT 43"}, {"src": "/catalogue/exult-43-2.webp", "alt": "Yamaha EXULT 43 — interior"}, {"src": "/catalogue/exult-43-3.webp", "alt": "Yamaha EXULT 43 — stern exterior on water"}, {"src": "/catalogue/exult-43-4.webp", "alt": "Yamaha EXULT 43 — cockpit helm"}, {"src": "/catalogue/exult-43-5.webp", "alt": "Yamaha EXULT 43 — cabin saloon interior"}],
    "imageAlt": "Yamaha EXULT 43",
    "sortOrder": 95
  },
  {
    "slug": "ponam-31ii",
    "name": "PONAM-31Ⅱ",
    "category": "Yachts",
    "baubles": null,
    "detail": "PONAM sports utility cruiser, exterior, flybridge helm and cabin. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 10.57 m \u00b7 beam 3.20 m",
      "Twin 260 PS diesel \u00b7 12 persons",
      "Aluminium hull \u00b7 fuel 620 L",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/ponam-31ii-1.webp", "alt": "PONAM-31Ⅱ"}, {"src": "/catalogue/ponam-31ii-2.webp", "alt": "PONAM-31Ⅱ — interior"}, {"src": "/catalogue/ponam-31ii-3.webp", "alt": "PONAM-31Ⅱ — stern exterior on water"}, {"src": "/catalogue/ponam-31ii-4.webp", "alt": "PONAM-31Ⅱ — cockpit helm"}, {"src": "/catalogue/ponam-31ii-5.webp", "alt": "PONAM-31Ⅱ — cabin saloon interior"}],
    "imageAlt": "PONAM-31Ⅱ",
    "sortOrder": 96
  },
  {
    "slug": "yamaha-sr330",
    "name": "Yamaha SR330",
    "category": "Yachts",
    "baubles": 6142,
    "detail": "Japanese sport cruiser, exterior on water, cockpit helm and cabin interior. Provisional baubles, licensed partners only, desk confirms exact vessel and specification before exchange.",
    "specs": [
      "LOA 10.21 m · beam 3.09 m",
      "Twin 300 hp outboards · 15 persons",
      "Fuel 600 L · fresh water 100 L",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/yamaha-sr330-1.webp", "alt": "Yamaha SR330 exterior on water"}, {"src": "/catalogue/yamaha-sr330-2.webp", "alt": "Yamaha SR330 — interior"}, {"src": "/catalogue/yamaha-sr330-3.webp", "alt": "Yamaha SR330 — stern exterior and twin outboards"}, {"src": "/catalogue/yamaha-sr330-4.webp", "alt": "Yamaha SR330 — cockpit helm"}, {"src": "/catalogue/yamaha-sr330-5.webp", "alt": "Yamaha SR330 — cabin saloon"}],
    "imageAlt": "Yamaha SR330",
    "sortOrder": 97
  },
  {
    "slug": "yamaha-dfr36fb",
    "name": "Yamaha DFR-36FB",
    "category": "Yachts",
    "baubles": null,
    "detail": "Yamaha DFR-36FB flybridge cruiser, stern, helm and cabin. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 11.07 m \u00b7 beam 3.20 m",
      "Flybridge fishing cruiser",
      "Desk confirms specification",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/yamaha-dfr36fb-1.webp", "alt": "Yamaha DFR-36FB"}, {"src": "/catalogue/yamaha-dfr36fb-2.webp", "alt": "Yamaha DFR-36FB — interior"}, {"src": "/catalogue/yamaha-dfr36fb-3.webp", "alt": "Yamaha DFR-36FB — stern exterior on water"}, {"src": "/catalogue/yamaha-dfr36fb-4.webp", "alt": "Yamaha DFR-36FB — cockpit helm"}, {"src": "/catalogue/yamaha-dfr36fb-5.webp", "alt": "Yamaha DFR-36FB — cabin saloon interior"}],
    "imageAlt": "Yamaha DFR-36FB",
    "sortOrder": 98
  },
  {
    "slug": "yanmar-ex38fb",
    "name": "Yanmar EX38.FB",
    "category": "Yachts",
    "baubles": null,
    "detail": "Yanmar EX38.FB flybridge cruiser, exterior, helm and saloon. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 12.39 m \u00b7 beam 3.40 m",
      "Fuel 800 L \u00b7 flybridge",
      "Desk confirms specification",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/yanmar-ex38fb-1.webp", "alt": "Yanmar EX38.FB"}, {"src": "/catalogue/yanmar-ex38fb-2.webp", "alt": "Yanmar EX38.FB — interior"}, {"src": "/catalogue/yanmar-ex38fb-3.webp", "alt": "Yanmar EX38.FB — stern exterior on water"}, {"src": "/catalogue/yanmar-ex38fb-4.webp", "alt": "Yanmar EX38.FB — cockpit helm"}, {"src": "/catalogue/yanmar-ex38fb-5.webp", "alt": "Yanmar EX38.FB — cabin saloon interior"}],
    "imageAlt": "Yanmar EX38.FB",
    "sortOrder": 99
  },
  {
    "slug": "okazaki-40",
    "name": "Okazaki 40 Deck Saloon",
    "category": "Yachts",
    "baubles": null,
    "detail": "Okazaki 40 Deck Saloon trawler yacht, exterior, helm and saloon. Baubles to confirm, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "40 ft class deck saloon",
      "Japanese trawler yacht",
      "Baubles to confirm",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/okazaki-40-1.webp", "alt": "Okazaki 40 Deck Saloon"}, {"src": "/catalogue/okazaki-40-2.webp", "alt": "Okazaki 40 Deck Saloon — interior"}, {"src": "/catalogue/okazaki-40-3.webp", "alt": "Okazaki 40 Deck Saloon — stern exterior on water"}, {"src": "/catalogue/okazaki-40-4.webp", "alt": "Okazaki 40 Deck Saloon — cockpit helm"}, {"src": "/catalogue/okazaki-40-5.webp", "alt": "Okazaki 40 Deck Saloon — cabin saloon interior"}],
    "imageAlt": "Okazaki 40 Deck Saloon",
    "sortOrder": 100
  },
  {
    "slug": "libeccio-26",
    "name": "Libeccio 26",
    "category": "Yachts",
    "baubles": null,
    "detail": "Libeccio 26 Italian motor yacht, stern, cockpit helm and cabin. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "26 ft class motor yacht",
      "4 berths \u00b7 fuel 450 L \u00b7 water 200 L",
      "Max about 32 kn",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/libeccio-26-1.webp", "alt": "Libeccio 26"}, {"src": "/catalogue/libeccio-26-2.webp", "alt": "Libeccio 26 — interior"}, {"src": "/catalogue/libeccio-26-3.webp", "alt": "Libeccio 26 — stern exterior on water"}, {"src": "/catalogue/libeccio-26-4.webp", "alt": "Libeccio 26 — cockpit helm"}, {"src": "/catalogue/libeccio-26-5.webp", "alt": "Libeccio 26 — cabin saloon interior"}],
    "imageAlt": "Libeccio 26",
    "sortOrder": 101
  },
  {
    "slug": "jeanneau-sun-odyssey-380",
    "name": "Jeanneau Sun Odyssey 380",
    "category": "Yachts",
    "baubles": null,
    "detail": "Jeanneau Sun Odyssey 380 sailing yacht, stern, twin helm cockpit and saloon. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 11.75 m \u00b7 beam 3.76 m",
      "2\u20133 cabins \u00b7 CE A8",
      "Sailing monohull",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/jeanneau-sun-odyssey-380-1.webp", "alt": "Jeanneau Sun Odyssey 380"}, {"src": "/catalogue/jeanneau-sun-odyssey-380-2.webp", "alt": "Jeanneau Sun Odyssey 380 — interior"}, {"src": "/catalogue/jeanneau-sun-odyssey-380-3.webp", "alt": "Jeanneau Sun Odyssey 380 — stern exterior on water"}, {"src": "/catalogue/jeanneau-sun-odyssey-380-4.webp", "alt": "Jeanneau Sun Odyssey 380 — cockpit helm"}, {"src": "/catalogue/jeanneau-sun-odyssey-380-5.webp", "alt": "Jeanneau Sun Odyssey 380 — cabin saloon interior"}],
    "imageAlt": "Jeanneau Sun Odyssey 380",
    "sortOrder": 102
  },
  {
    "slug": "beneteau-oceanis-42",
    "name": "Beneteau Oceanis 42",
    "category": "Yachts",
    "baubles": null,
    "detail": "Beneteau Oceanis 42 sailing yacht, stern, cockpit helm and saloon. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 12.86 m \u00b7 beam 4.23 m",
      "2\u20134 cabins \u00b7 CE Category A",
      "Sailing monohull \u00b7 water 235 L",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/beneteau-oceanis-42-1.webp", "alt": "Beneteau Oceanis 42"}, {"src": "/catalogue/beneteau-oceanis-42-2.webp", "alt": "Beneteau Oceanis 42 — interior"}, {"src": "/catalogue/beneteau-oceanis-42-3.webp", "alt": "Beneteau Oceanis 42 — stern exterior on water"}, {"src": "/catalogue/beneteau-oceanis-42-4.webp", "alt": "Beneteau Oceanis 42 — cockpit helm"}, {"src": "/catalogue/beneteau-oceanis-42-5.webp", "alt": "Beneteau Oceanis 42 — cabin saloon interior"}],
    "imageAlt": "Beneteau Oceanis 42",
    "sortOrder": 103
  },
  {
    "slug": "lagoon-42",
    "name": "Lagoon 42 Millenium",
    "category": "Yachts",
    "baubles": null,
    "detail": "Lagoon 42 Millenium catamaran, stern, helm and saloon interior. Provisional baubles, licensed partners only, desk confirms exact vessel before exchange.",
    "specs": [
      "LOA 13.22 m \u00b7 beam 7.68 m",
      "Berths 6\u201312 \u00b7 3\u20134 cabins",
      "Sailing catamaran \u00b7 draft 1.26 m",
      "Baubles-only public card"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/lagoon-42-1.webp", "alt": "Lagoon 42 Millenium"}, {"src": "/catalogue/lagoon-42-2.webp", "alt": "Lagoon 42 Millenium — interior"}, {"src": "/catalogue/lagoon-42-3.webp", "alt": "Lagoon 42 Millenium — stern exterior on water"}, {"src": "/catalogue/lagoon-42-4.webp", "alt": "Lagoon 42 Millenium — cockpit helm"}, {"src": "/catalogue/lagoon-42-5.webp", "alt": "Lagoon 42 Millenium — cabin saloon interior"}],
    "imageAlt": "Lagoon 42 Millenium",
    "sortOrder": 104
  },
  {
    "slug": "first-class-l9",
    "name": "First Class L9 Enclosed Electric Tricycle",
    "category": "Vehicles",
    "subcategory": "Electric Tricycle",
    "baubles": 29,
    "detail": "Lavender enclosed-cabin electric tricycle for weatherproof family trips — handlebar control, transparent doors, windshield wipers and a spacious cabin. Baubles-only in the public catalogue; desk confirms battery, dimensions, Japan road legality and exact specification before exchange.",
    "specs": [
      "Motor: 72/60V 1000W",
      "Controller: 72/60V 1000W",
      "Tires: Zhengxin 3.00-10",
      "Suspension: hydraulic shock absorption",
      "Brakes: front disc, rear drum",
      "Enclosed cabin with transparent doors and windshield wipers",
      "Handlebar-controlled three-wheeler",
      "Battery, size, wheelbase and track width to confirm with desk"
    ],
    "variants": [],
    "status": "available",
    "images": [{"src": "/catalogue/first-class-l9.webp", "alt": "Lavender enclosed electric tricycle cabin vehicle, front three-quarter view"}],
    "imageAlt": "Lavender enclosed electric tricycle cabin vehicle, front three-quarter view",
    "sortOrder": 104
  },
  {
    "slug": "toyota-e-palette",
    "name": "Toyota e-Palette",
    "category": "Vehicles",
    "subcategory": "Aero Tour Shuttle",
    "baubles": 2900,
    "detail": "Battery-electric mobility-service shuttle to sit next to the Kova Vitrine: employed members run small-group Aero tour chaperone trips from the vitrine counter. Baubles-only in the public catalogue; desk confirms specification, subsidy eligibility, driver licensing, insurance and tour licensing before any exchange or paid tour.",
    "specs": [
      "Capacity: 17 (4 seated + 12 standing + 1 driver)",
      "Size: 4,950 x 2,080 x 2,650 mm · weight 2,950 kg",
      "Interior: 2,865 x 1,780 x 2,135 mm",
      "Motor: AC synchronous, 150 kW · 266 N·m",
      "Battery: lithium-ion, 67.49 kWh total",
      "Top speed 80 km/h · turning radius 6.5 m",
      "Charging: DC 90 kW about 40 min to 80% · AC 6 kW about 12 h",
      "Low floor 370 mm (273 mm with height adjustment) · door opening 1,280 x 1,900 mm",
      "Multi-use cabin: shuttle, mobile shop or service space"
    ],
    "variants": [],
    "status": "available",
    "images": [
      {"src": "/catalogue/e-palette-1.webp", "alt": "Toyota e-Palette white electric shuttle, front three-quarter view"},
      {"src": "/catalogue/e-palette-2.webp", "alt": "Toyota e-Palette autonomous shuttle exterior"},
      {"src": "/catalogue/e-palette-3.webp", "alt": "Toyota e-Palette side doors open with boarding ramp and seats"},
      {"src": "/catalogue/e-palette-4.webp", "alt": "Toyota e-Palette multi-use concepts: e-commerce, fab lab, pizza, logistics"},
      {"src": "/catalogue/e-palette-5.webp", "alt": "Toyota e-Palette concept display vehicle"},
      {"src": "/catalogue/e-palette-6.webp", "alt": "Toyota e-Palette driver cockpit with yoke steering and displays"},
      {"src": "/catalogue/e-palette-7.webp", "alt": "Toyota e-Palette digital signage front and roof displays"},
      {"src": "/catalogue/e-palette-8.webp", "alt": "Toyota e-Palette charging ports, normal and rapid charging"},
      {"src": "/catalogue/e-palette-9.webp", "alt": "Toyota e-Palette interior route display screen"}
    ],
    "imageAlt": "Toyota e-Palette white electric shuttle, front three-quarter view",
    "sortOrder": 104
  },
  {
    "slug": "vehicles-shelf",
    "name": "Vehicles shelf",
    "category": "Vehicles",
    "baubles": null,
    "detail": "Members-only shelf in the full Space; public card names the shelf only.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/vehicles-shelf-1.webp", "alt": "Vehicles shelf"}],
    "imageAlt": "Vehicles shelf",
    "sortOrder": 105
  },
  {
    "slug": "coins-shelf",
    "name": "Coins shelf",
    "category": "Coins",
    "baubles": null,
    "detail": "Members-only shelf in the full Space; public card names the shelf only.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/coins-shelf-1.webp", "alt": "Coins shelf"}],
    "imageAlt": "Coins shelf",
    "sortOrder": 106
  },
  {
    "slug": "rare-plush-shelf",
    "name": "Rare Plush shelf",
    "category": "Rare Plush",
    "baubles": null,
    "detail": "Members-only shelf in the full Space; public card names the shelf only.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/rare-plush-shelf-1.webp", "alt": "Rare Plush shelf"}],
    "imageAlt": "Rare Plush shelf",
    "sortOrder": 107
  },
  {
    "slug": "intimates-shelf",
    "name": "Intimates shelf",
    "category": "Intimates",
    "baubles": null,
    "detail": "Members-only shelf in the full Space; public card names the shelf only.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/intimates-shelf-1.webp", "alt": "Intimates shelf"}],
    "imageAlt": "Intimates shelf",
    "sortOrder": 108
  },
  {
    "slug": "wish-gallery",
    "name": "Wish Gallery",
    "category": "Wish Gallery",
    "baubles": null,
    "detail": "Members post wishes, pledge lux, desk approves; funded wishes graduate to the catalogue.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/wish-gallery-1.webp", "alt": "Wish Gallery"}],
    "imageAlt": "Wish Gallery",
    "sortOrder": 109
  },
  {
    "slug": "popularity",
    "name": "Popularity",
    "category": "Popularity",
    "baubles": null,
    "detail": "Aggregate popularity only — never who wished, private walls or supplier costs.",
    "specs": [
      "Baubles-only public card",
      "Desk confirms exact piece before exchange"
    ],
    "variants": [],
    "status": "held",
    "images": [{"src": "/catalogue/popularity-1.webp", "alt": "Popularity"}],
    "imageAlt": "Popularity",
    "sortOrder": 110
  },
  {
    "slug": "teahouse-tea",
    "name": "Teahouse Tea",
    "category": "Teahouse Tea",
    "baubles": null,
    "detail": "A luxurious bespoke gift, sourced in the centuries-old tradition of fine Chinese tea. Customer price includes shipping, OpenLogi actual logistics and the Kova 3.0% fee; Kova buys inventory, seller ships only to Kova and is paid directly before shipping. Not yet for sale pending product, labelling and import details.",
    "specs": [
      "Shipping + OpenLogi actual + Kova 3.0% fee included in customer price",
      "Seller may accept or decline each inventory order",
      "Temporary sales site: aero-kova.stores.jp"
    ],
    "variants": [],
    "status": "held",
    "images": [
      {
        "src": "/catalogue/teahouse-tea-leaves.webp",
        "alt": "Loose white tea leaves in hand"
      }
    ],
    "imageAlt": "Teahouse Tea",
    "sortOrder": 111
  },
  {
    "slug": "apple-studio-display",
    "name": "Apple Studio Display",
    "category": "Tech",
    "subcategory": "Display",
    "baubles": 27,
    "detail": "27-inch 5K Retina, calm and exact. Provisional baubles; desk confirms before exchange.",
    "specs": [
      "27-inch 5K Retina display, 5120 × 2880",
      "12MP Center Stage camera with Desk View",
      "Studio-quality microphones and speakers",
      "Thunderbolt 5",
      "Baubles-only in the public catalogue"
    ],
    "variants": [
      { "label": "Standard glass · Tilt stand", "baubles": 27 },
      { "label": "Standard glass · VESA mount", "baubles": 27 },
      { "label": "Nano-texture glass · Tilt stand", "baubles": 32 },
      { "label": "Nano-texture glass · VESA mount", "baubles": 32 },
      { "label": "Standard glass · Tilt and height stand", "baubles": 34 },
      { "label": "Nano-texture glass · Tilt and height stand", "baubles": 39 }
    ],
    "status": "available",
    "images": [{ "src": "/catalogue/apple-studio-display-1.webp", "alt": "Apple Studio Display" }],
    "imageAlt": "Apple Studio Display",
    "sortOrder": 112
  },
  {
    "slug": "apple-studio-display-xdr",
    "name": "Apple Studio Display XDR",
    "category": "Tech",
    "subcategory": "Display",
    "baubles": 48,
    "detail": "27-inch 5K Retina XDR mini-LED for serious desks. Provisional baubles; desk confirms before exchange.",
    "specs": [
      "27-inch 5K Retina XDR mini-LED display",
      "Up to 2000 nits peak HDR brightness",
      "120Hz refresh rate with Adaptive Sync",
      "P3 and Adobe RGB wide colour",
      "12MP Center Stage camera with Desk View",
      "Thunderbolt 5",
      "Baubles-only in the public catalogue"
    ],
    "variants": [
      { "label": "Standard glass · VESA mount", "baubles": 48 },
      { "label": "Nano-texture glass · VESA mount", "baubles": 53 },
      { "label": "Standard glass · Tilt and height stand", "baubles": 55 },
      { "label": "Nano-texture glass · Tilt and height stand", "baubles": 60 }
    ],
    "status": "available",
    "images": [{ "src": "/catalogue/apple-studio-display-xdr-1.webp", "alt": "Apple Studio Display XDR" }],
    "imageAlt": "Apple Studio Display XDR",
    "sortOrder": 113
  },
  {
    "slug": "gucci-mask-frame-sunglasses",
    "name": "Gucci Mask Frame Sunglasses",
    "category": "Women's Most Requested",
    "subcategory": "Eyewear",
    "baubles": 8,
    "detail": "Brown metal mask frame, brown lens. Provisional baubles; desk confirms exact piece and Japan price before exchange.",
    "specs": [
      "Brown metal frame and temples",
      "Brown lens, 100% UVA/UVB protection",
      "Adjustable nosepads",
      "Made in Japan",
      "Baubles-only in the public catalogue"
    ],
    "variants": [],
    "status": "available",
    "images": [{ "src": "/catalogue/gucci-mask-frame-sunglasses-1.webp", "alt": "Gucci Mask Frame Sunglasses" }],
    "imageAlt": "Gucci Mask Frame Sunglasses",
    "sortOrder": 114
  },
  {
    "slug": "wasteland-snow-bud",
    "name": "Wasteland Snow Bud 荒山雪芽",
    "category": "Teahouse Tea",
    "subcategory": "Jasmine Tea",
    "baubles": null,
    "detail": "A luxurious gift, not a grocery: jasmine scented eight times over green tea in the Fujian craft, sealed in an embossed green tin to keep. From a family tea house, for Lunar New Year and Valentine’s giving. Limited preorder at the Kova shop; ships after import and labelling are complete.",
    "specs": [
      "Jasmine-scented green tea, eight scentings （八窨）",
      "50g embossed gift tin",
      "Limited preorder ¥6,980 tax and shipping included",
      "Gift tin — ceremony, not commodity",
      "Shop: aero-kova.stores.jp"
    ],
    "variants": [],
    "status": "held",
    "images": [
      { "src": "/catalogue/wasteland-snow-bud-1.webp", "alt": "Wasteland Snow Bud jasmine tea gift tin" },
      { "src": "/catalogue/wasteland-snow-bud-2.webp", "alt": "Wasteland Snow Bud tin with loose leaf" }
    ],
    "imageAlt": "Wasteland Snow Bud jasmine tea gift tin",
    "sortOrder": 115
  },
  {
    "slug": "floral-souchong",
    "name": "Floral Souchong 野生红茶",
    "category": "Teahouse Tea",
    "subcategory": "Black Tea",
    "baubles": null,
    "detail": "A luxurious gift: wild black tea from the Lapsang Souchong series, sweet and fragrant, thirty red sachets in a presentation gift box. For the host, the teacher, the celebration. Coming soon at the Kova shop; ships after import and labelling are complete.",
    "specs": [
      "Lapsang Souchong series black tea",
      "30 sachets, 150g gift box",
      "Coming soon — price to confirm",
      "Shop: aero-kova.stores.jp"
    ],
    "variants": [],
    "status": "held",
    "images": [
      { "src": "/catalogue/floral-souchong-1.webp", "alt": "Floral Souchong red tea sachet" },
      { "src": "/catalogue/floral-souchong-2.webp", "alt": "Floral Souchong sachets in gift box" }
    ],
    "imageAlt": "Floral Souchong red tea sachet",
    "sortOrder": 116
  },
  {
    "slug": "wukongbai-shou-mei",
    "name": "Wukongbai Shou Mei 悟空白寿眉",
    "category": "Teahouse Tea",
    "subcategory": "White Tea",
    "baubles": null,
    "detail": "A luxurious gift: Shou Mei white tea, 2024, under the Monkey King mark, in a black and gold gift box with gift bag — ready to present with both hands. Coming soon at the Kova shop; ships after import and labelling are complete.",
    "specs": [
      "Shou Mei white tea, 2024",
      "50g gift box with gift bag",
      "Coming soon — price to confirm",
      "Shop: aero-kova.stores.jp"
    ],
    "variants": [],
    "status": "held",
    "images": [
      { "src": "/catalogue/wukongbai-shou-mei-1.webp", "alt": "Wukongbai Shou Mei white tea gift box" },
      { "src": "/catalogue/wukongbai-shou-mei-2.webp", "alt": "Wukongbai Shou Mei gift box and bag with loose leaf" }
    ],
    "imageAlt": "Wukongbai Shou Mei white tea gift box",
    "sortOrder": 117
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
