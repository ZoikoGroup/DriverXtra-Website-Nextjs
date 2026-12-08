import type { Faq } from "@/components/ui/FaqSection";

export type Level = "Region" | "District" | "State";

/** A figure is either a value or withheld because the sample is too small. Withheld isn't zero. */
export type Figure = { label: string; value: string | null; unit?: string; note?: string };

export type Report = {
  id: string;
  name: string;
  country: "United Kingdom" | "United States";
  level: Level;
  period: string;
  dataDate: string;
  method: string;
  available: boolean;
  image: string;
  imageAlt: string;
  sample?: string;
  figures?: Figure[];
  priceBands?: { band: string; share: number | null }[];
};

const SOURCE = "DriverXtra listings (synthetic example)";
export const reportSource = SOURCE;

export const reports: Report[] = [
  {
    id: "yorkshire",
    name: "Yorkshire and the Humber",
    country: "United Kingdom",
    level: "Region",
    period: "Q3 2026",
    dataDate: "5 Oct 2026",
    method: "RR-M1",
    available: true,
    image: "/images/regional-reports/report-yorkshire-grey-coupe.webp",
    imageAlt: "A grey sports coupe parked on an open road at dusk",
    sample: "4,820 listings",
    figures: [
      { label: "Active used-car listings", value: "4,820", note: "Average live listings per week" },
      { label: "Median asking price", value: "£14,350", note: "Asking price — not what cars sold for" },
      { label: "Median days listed", value: "31", unit: "days" },
      { label: "Electric and hybrid share", value: "17%", note: "Of new listings in the period" },
    ],
    priceBands: [
      { band: "Under £5k", share: 14 },
      { band: "£5k–£10k", share: 23 },
      { band: "£10k–£20k", share: 35 },
      { band: "£20k–£40k", share: 22 },
      { band: "Over £40k", share: 6 },
    ],
  },
  {
    id: "london",
    name: "Greater London",
    country: "United Kingdom",
    level: "Region",
    period: "Q3 2026",
    dataDate: "5 Oct 2026",
    method: "RR-M1",
    available: true,
    image: "/images/regional-reports/report-london-black-saloon.webp",
    imageAlt: "A black saloon car driving on a motorway",
    sample: "7,140 listings",
    figures: [
      { label: "Active used-car listings", value: "7,140", note: "Average live listings per week" },
      { label: "Median asking price", value: "£17,900", note: "Asking price — not what cars sold for" },
      { label: "Median days listed", value: "26", unit: "days" },
      { label: "Electric and hybrid share", value: "29%", note: "Of new listings in the period" },
    ],
    priceBands: [
      { band: "Under £5k", share: 8 },
      { band: "£5k–£10k", share: 17 },
      { band: "£10k–£20k", share: 34 },
      { band: "£20k–£40k", share: 29 },
      { band: "Over £40k", share: 12 },
    ],
  },
  {
    id: "harrogate",
    name: "Harrogate district",
    country: "United Kingdom",
    level: "District",
    period: "Q3 2026",
    dataDate: "5 Oct 2026",
    method: "RR-M1",
    available: true,
    image: "/images/regional-reports/report-harrogate-muscle-car.webp",
    imageAlt: "A dark muscle car facing the camera on a car park road",
    sample: "212 listings",
    figures: [
      { label: "Active used-car listings", value: "212", note: "Average live listings per week" },
      { label: "Median asking price", value: "£15,200", note: "Asking price — not what cars sold for" },
      { label: "Median days listed", value: null, note: "Withheld — fewer than 50 listings ended in the period" },
      { label: "Electric and hybrid share", value: "19%", note: "Of new listings in the period" },
    ],
    priceBands: [
      { band: "Under £5k", share: null },
      { band: "£5k–£10k", share: 21 },
      { band: "£10k–£20k", share: 38 },
      { band: "£20k–£40k", share: 27 },
      { band: "Over £40k", share: null },
    ],
  },
  {
    id: "texas",
    name: "Texas",
    country: "United States",
    level: "State",
    period: "Q2 2026",
    dataDate: "8 Jul 2026",
    method: "RR-M0",
    available: false,
    image: "/images/regional-reports/report-texas-driving.webp",
    imageAlt: "A driver's hand on a steering wheel at dusk",
  },
];

export const methods: Record<string, string> = {
  "RR-M1": "Live used-car listings, de-duplicated across sellers. Medians, not averages. Figures from fewer than 50 listings are withheld.",
  "RR-M0": "Earlier method, retired. Not comparable with RR-M1.",
};

export const readingTips = [
  { icon: "file", title: "Source and date", text: "Every figure shows where it came from, the period it covers and when the data was taken." },
  { icon: "alert", title: "Withheld isn't zero", text: "Small samples are withheld. A missing figure doesn't mean nothing happened or that a market is weak." },
  { icon: "scale", title: "No rankings", text: "Reports describe a period. They don't name a “best” region, forecast prices or give financial advice." },
] as const;

export const faqs: Faq[] = [
  { q: "Are these real market figures?", a: "Not yet. No regional data source is connected. The figures shown are synthetic examples to show how reports would work." },
  {
    q: "Why are some figures missing?",
    a: "When a sample is too small, the figure is withheld so it can't mislead or identify anyone. Withheld isn't zero.",
  },
  {
    q: "Can I compare any two regions?",
    a: "Only reports that cover the same period and use the same method. Otherwise the differences could come from how the data was measured.",
  },
  { q: "Is asking price what cars sell for?", a: "No. Asking price is what sellers list a car for. Sale prices are often different and aren't shown here." },
  { q: "Do you rank the “best” region?", a: "No. Reports describe what happened in a period. They don't rank regions, forecast prices or give financial advice." },
  { q: "Is any of this sponsored?", a: "No. Regional reports contain no sponsored content, and no seller or partner can pay to change a figure." },
  { q: "How do I report a mistake?", a: "Contact us with the report name, the figure and what you think is wrong. Corrections are noted on the report with the date." },
  {
    q: "Can I download the data?",
    a: "Yes — open a published report and use “Download CSV”. The file includes the source, period, data date and method for every figure.",
  },
];
