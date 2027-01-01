export type PeachRoute = {
  country: string;
  city: string;
  airport: string;
  from: string;
  status: "direct-tokyo" | "via-osaka" | "watchlist";
  fareYen: number | null;
  note: string;
  lat: number;
  lon: number;
};

/**
 * Peach minimum one-way fares, 2026 winter schedule
 * (25 Oct 2026 – 27 Mar 2027), checked 1 Jan 2027 against Peach's
 * official route map (as of 1 Oct 2026), winter fare list and
 * press releases. Fares exclude ticketing/airport fees and change
 * with seat availability. Sorted cheapest → most expensive;
 * watchlist countries have no Peach service and no fare to rank.
 */
export const PEACH_ROUTES: PeachRoute[] = [
  { country: "Korea", city: "Seoul", airport: "Incheon (ICN)", from: "Tokyo (Narita)", status: "direct-tokyo", fareYen: 5680, note: "Direct Peach from Tokyo. Daily in the winter schedule.", lat: 37.46, lon: 126.44 },
  { country: "Taiwan", city: "Taipei", airport: "Taoyuan (TPE)", from: "Tokyo (Narita)", status: "direct-tokyo", fareYen: 9080, note: "Direct Peach from Tokyo (Haneda from ¥13,590).", lat: 25.08, lon: 121.23 },
  { country: "Thailand", city: "Bangkok", airport: "Suvarnabhumi (BKK)", from: "Osaka (Kansai)", status: "via-osaka", fareYen: 13780, note: "Peach flies Osaka–Bangkok; no Tokyo–Bangkok Peach route. Tokyo–Osaka leg not included.", lat: 13.69, lon: 100.75 },
  { country: "Hong Kong", city: "Hong Kong", airport: "Hong Kong (HKG)", from: "Osaka (Kansai)", status: "via-osaka", fareYen: 15180, note: "Peach flies Osaka–Hong Kong; no Tokyo–Hong Kong Peach route. Tokyo–Osaka leg not included.", lat: 22.31, lon: 113.91 },
  { country: "Cambodia", city: "Phnom Penh", airport: "Phnom Penh (PNH)", from: "—", status: "watchlist", fareYen: null, note: "No Peach service on the official route map. Watchlist only — no fare invented.", lat: 11.55, lon: 104.84 },
  { country: "Malaysia", city: "Kuala Lumpur", airport: "Kuala Lumpur (KUL)", from: "—", status: "watchlist", fareYen: null, note: "No Peach service on the official route map. Watchlist only — no fare invented.", lat: 2.75, lon: 101.71 },
  { country: "Mongolia", city: "Ulaanbaatar", airport: "Chinggis Khaan (UBN)", from: "—", status: "watchlist", fareYen: null, note: "No Peach service to Mongolia. Connecting itineraries only via other carriers — watchlist, no fare invented.", lat: 47.84, lon: 106.77 },
  { country: "Bhutan", city: "Paro · Thimphu", airport: "Paro (PBH)", from: "—", status: "watchlist", fareYen: null, note: "No Peach service to Bhutan. Connecting itineraries only via other carriers — watchlist, no fare invented.", lat: 27.4, lon: 89.42 },
  { country: "Indonesia · Java", city: "Jakarta", airport: "Soekarno–Hatta (CGK)", from: "—", status: "watchlist", fareYen: null, note: "No Peach service to Java/Indonesia on the official route map. Watchlist only — no fare invented.", lat: -6.13, lon: 106.66 },
];

export const TOKYO = { city: "Tokyo", lat: 35.77, lon: 140.39 };
export const OSAKA = { city: "Osaka", lat: 34.43, lon: 135.24 };

export const PEACH_SOURCES = [
  { label: "Peach route map & schedules", href: "https://www.flypeach.com/en/lm/st/routemap" },
  { label: "Peach winter 2026 fare list (PDF)", href: "https://www.flypeach.com/application/files/8417/8408/0799/en_26W_As_of_16Jul26_int.pdf" },
  { label: "Peach news", href: "https://www.flypeach.com/en/news" },
  { label: "Peach press releases", href: "https://www.flypeach.com/en/corporate/press" },
];
