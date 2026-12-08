import type { Faq } from "@/components/ui/FaqSection";

/** All figures on this page are synthetic examples — no data source is connected. */

export const DATA_DATE = "5 Oct 2026";

/** A median isn't shown when it comes from fewer records than this. */
export const MIN_RECORDS = 50;

export type PriceType = "asking" | "dealer" | "tradein";

export const priceTypes: Record<PriceType, { label: string; text: string }> = {
  asking: { label: "Asking price", text: "Prices sellers advertised — not what cars sold for." },
  dealer: { label: "Dealer retail price", text: "Prices dealers advertised — usually includes preparation and a warranty." },
  tradein: { label: "Trade-in value", text: "What dealers offered against another car — usually the lowest of the three." },
};

export const priceTypeIds = Object.keys(priceTypes) as PriceType[];

export type Point = { age: number; median: number | null; records: number };

export type Group = {
  id: string;
  name: string;
  fuel: string;
  listPrice: number;
  image: string;
  imageAlt: string;
  note?: string;
  prices: Record<PriceType, Point[]>;
};

/** Build a price type from asking medians: scale the medians and the record counts, rounding to £100. */
function derive(asking: [number, number][], priceFactor: number, recordFactor: number): Point[] {
  return asking.map(([median, records], i) => {
    const r = Math.round(records * recordFactor);
    return { age: i + 1, median: r < MIN_RECORDS ? null : Math.round((median * priceFactor) / 100) * 100, records: r };
  });
}

function group(base: Omit<Group, "prices">, asking: [number, number][], dealer: [number, number], tradein: [number, number]): Group {
  return {
    ...base,
    prices: {
      asking: derive(asking, 1, 1),
      dealer: derive(asking, dealer[0], dealer[1]),
      tradein: derive(asking, tradein[0], tradein[1]),
    },
  };
}

export const groups: Group[] = [
  group(
    {
      id: "hatchback",
      name: "Example Hatchback 1.5 petrol, manual",
      fuel: "Petrol",
      listPrice: 27500,
      image: "/images/depreciation-resale/group-hatchback-front.webp",
      imageAlt: "A dark car facing the camera on an empty road",
    },
    [
      [22900, 410],
      [20100, 520],
      [17600, 610],
      [15400, 580],
      [13500, 470],
    ],
    [1.06, 0.55],
    [0.83, 0.38],
  ),
  group(
    {
      id: "suv",
      name: "Example Family SUV 2.0 diesel, automatic",
      fuel: "Diesel",
      listPrice: 36800,
      image: "/images/depreciation-resale/group-suv-desert.webp",
      imageAlt: "A white SUV parked on a dirt track among desert rocks",
    },
    [
      [30400, 320],
      [26900, 390],
      [23500, 440],
      [20700, 410],
      [18100, 350],
    ],
    [1.07, 0.5],
    [0.81, 0.3],
  ),
  group(
    {
      id: "electric",
      name: "Example Electric saloon, long range",
      fuel: "Electric",
      listPrice: 44900,
      image: "/images/depreciation-resale/group-electric-saloon.webp",
      imageAlt: "A white electric saloon parked by a coastal road",
      note: "Battery health isn't recorded in these figures — two cars of the same age can differ a lot.",
    },
    [
      [33800, 260],
      [28600, 310],
      [24900, 240],
      [21700, 150],
      [19600, 90],
    ],
    [1.08, 0.45],
    [0.79, 0.35],
  ),
];

export const gbp = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

/** "16.7% lower" / "2.1% higher" / "No change" — never a bare signed number. */
export function changeText(from: number, to: number) {
  const p = Math.round(((to - from) / from) * 1000) / 10;
  if (p === 0) return "No change";
  return `${Math.abs(p).toFixed(1)}% ${p < 0 ? "lower" : "higher"}`;
}

export const sellingRoutes = [
  { route: "Private sale", price: "Often the highest", effort: "Most — viewings, payment, paperwork", know: "Check payment safety. You handle buyer questions." },
  { route: "Trade-in at a dealer", price: "Usually lower", effort: "Least — part of buying your next car", know: "Compare the trade-in and the new car price separately." },
  { route: "Selling to a dealer or buying service", price: "Usually lower", effort: "Low", know: "Offers can change after inspection." },
];

export const valueKinds = [
  { id: "asking", label: "An asking price", hint: "Asking prices are usually above what cars actually sell for." },
  { id: "offer", label: "An offer I've had", hint: "An offer can change after an inspection." },
  { id: "tradein", label: "A trade-in quote", hint: "Trade-in quotes are usually lower than private sale prices." },
  { id: "sold", label: "What I sold it for", hint: "A completed sale is the most reliable figure." },
] as const;

export const faqs: Faq[] = [
  {
    q: "Is this a valuation of my car?",
    a: "No. These are medians for a group of similar vehicles. Your car's condition, history and spec can make a big difference.",
  },
  {
    q: "Why are there three different prices?",
    a: "Asking prices, dealer retail prices and trade-in values measure different things and are usually far apart. Mixing them would make depreciation look bigger or smaller than it is, so each is shown on its own.",
  },
  {
    q: "What is depreciation measured against?",
    a: "Each group states its starting point — here, the original list price when new. Change from previous year compares each age with the one before it.",
  },
  {
    q: "Can a car go up in value?",
    a: "Sometimes — rare, classic or short-supply models can. When a median is higher than the starting point, it's shown as “higher”, not as negative depreciation.",
  },
  {
    q: "Why is an estimate unavailable?",
    a: `When fewer than ${MIN_RECORDS} records match a group, age and price type, the median isn't shown. Unavailable isn't zero — there just isn't enough data.`,
  },
  {
    q: "What about EV battery health?",
    a: "Battery health isn't recorded in these figures. Two electric cars of the same age and mileage can be worth quite different amounts — ask for a battery health report.",
  },
  { q: "Do you forecast future values?", a: "No. These pages show what happened to past prices. They don't forecast values or give financial advice." },
  { q: "Are these real figures?", a: "Not yet. No data source is connected. Every figure on this page is a synthetic example to show how the page would work." },
];
