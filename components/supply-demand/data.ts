import type { Faq } from "@/components/ui/FaqSection";

/** All figures on this page are synthetic examples — no data source is connected. */

export const months = [
  { short: "Apr", label: "Apr 2026", days: 30 },
  { short: "May", label: "May 2026", days: 31 },
  { short: "Jun", label: "Jun 2026", days: 30 },
  { short: "Jul", label: "Jul 2026", days: 31 },
  { short: "Aug", label: "Aug 2026", days: 31 },
  { short: "Sep", label: "Sep 2026", days: 30 },
];

export const PERIOD = "Apr–Sep 2026";
export const DATA_DATE = "5 Oct 2026";

type Series = { listings: number[]; changes: number[]; enquiries: number[] };

const base: Record<string, Series> = {
  "Yorkshire and the Humber": {
    listings: [8420, 8610, 8790, 8550, 8300, 8120],
    changes: [2810, 2950, 3120, 3040, 2870, 2990],
    enquiries: [12900, 13400, 14600, 14200, 13500, 14100],
  },
  "Greater London": {
    listings: [12480, 12900, 13350, 13100, 12620, 12300],
    changes: [4520, 4760, 5010, 4880, 4610, 4790],
    enquiries: [21800, 22900, 24600, 23900, 22700, 23500],
  },
  "Harrogate district": {
    listings: [690, 705, 720, 700, 684, 668],
    changes: [212, 224, 236, 229, 218, 226],
    enquiries: [1040, 1090, 1180, 1150, 1100, 1140],
  },
};

export const markets = Object.keys(base);

/** Share of each measure by vehicle type (illustrative). */
const vehicleShare: Record<string, { listings: number; changes: number; enquiries: number }> = {
  "All used cars": { listings: 1, changes: 1, enquiries: 1 },
  "Petrol and diesel": { listings: 0.72, changes: 0.79, enquiries: 0.66 },
  Hybrid: { listings: 0.16, changes: 0.13, enquiries: 0.18 },
  Electric: { listings: 0.12, changes: 0.08, enquiries: 0.16 },
};

export const vehicles = Object.keys(vehicleShare);

export type MeasureId = "listings" | "changes" | "enquiries" | "supplyDays";

export const measures: Record<MeasureId, { label: string; kind: "observed" | "indicator" | "derived"; caption: string }> = {
  listings: { label: "Active listings (supply)", kind: "observed", caption: "Listings live at month-end" },
  changes: { label: "Changes of keeper (observed demand)", kind: "observed", caption: "Example registration source" },
  enquiries: { label: "Enquiries (interest indicator)", kind: "indicator", caption: "Messages and calls after bot filtering" },
  supplyDays: { label: "Days of supply (derived)", kind: "derived", caption: "At the month's rate of changes of keeper" },
};

/** Days of supply isn't calculated when changes of keeper are under this. */
export const MIN_CHANGES = 20;

const round10 = (n: number) => Math.round(n / 10) * 10;

export function seriesFor(market: string, vehicle: string): Record<MeasureId, (number | null)[]> {
  const b = base[market];
  const s = vehicleShare[vehicle];
  // Small counts keep their exact value; larger ones round to the nearest 10.
  const scale = (arr: number[], f: number) => arr.map((v) => (f === 1 ? v : v * f < 100 ? Math.round(v * f) : round10(v * f)));
  const listings = scale(b.listings, s.listings);
  const changes = scale(b.changes, s.changes);
  const enquiries = scale(b.enquiries, s.enquiries);
  const supplyDays = listings.map((l, i) => (changes[i] < MIN_CHANGES ? null : Math.round((l / changes[i]) * months[i].days)));
  return { listings, changes, enquiries, supplyDays };
}

export const signals = [
  { signal: "Listing views", is: "Pages loaded", isnt: "People, buyers or intent to buy" },
  { signal: "Saves", is: "Listings saved by a session", isnt: "Unique people" },
  { signal: "Enquiries", is: "Messages or calls started", isnt: "Offers or sales" },
  { signal: "Changes of keeper", is: "Recorded ownership changes (example source)", isnt: "Sales made on DriverXtra, or prices paid" },
];

export const dictionary = [
  {
    term: "Active listings",
    text: "Used-vehicle listings live on DriverXtra at 23:59 on the last day of the month (UK time). One listing per vehicle; duplicates removed.",
  },
  {
    term: "Changes of keeper",
    text: "Monthly count of used vehicles recorded as changing keeper in the region (example registration source). Includes sales off DriverXtra.",
  },
  { term: "Enquiries", text: "Messages and calls started from a listing in the month, after removing automated and duplicate events." },
  {
    term: "Days of supply",
    text: `Month-end active listings ÷ (that month's changes of keeper ÷ days in month). Not calculated when changes of keeper are under ${MIN_CHANGES}.`,
  },
];

export const faqs: Faq[] = [
  {
    q: "What counts as supply?",
    a: "Active used listings on DriverXtra at the end of each month. It isn't every car for sale in the region, and a listing doesn't guarantee the car is still available.",
  },
  {
    q: "What counts as demand?",
    a: "Changes of keeper — recorded ownership changes from an example registration source. They include sales made off DriverXtra and don't show prices.",
  },
  {
    q: "Why don't you show “buyers”?",
    a: "Views, saves and enquiries count actions, not people. One person can make many, so turning them into “buyers” would overstate demand.",
  },
  {
    q: "What is days of supply?",
    a: "How long current listings would last at the month's rate of changes of keeper. It's a derived ratio, not a forecast, and isn't calculated for very small counts.",
  },
  {
    q: "Do more enquiries tell you where prices are heading?",
    a: "No. Enquiries are an interest indicator. They aren't sales and don't predict prices — these pages don't forecast.",
  },
  {
    q: "Can I compare two regions?",
    a: "Yes — use “Compare with”. Both use the same period, vehicles and definitions, so the lines can be read side by side. A comparison doesn't say which is better.",
  },
  { q: "Are these real figures?", a: "Not yet. No data source is connected. Every figure on this page is a synthetic example to show how the page would work." },
  { q: "Can I download the data?", a: "Yes — use “Download CSV” under the table. It includes the market, vehicles, period, data date and the status of each measure." },
];
