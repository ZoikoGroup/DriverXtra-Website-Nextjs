import type { Faq } from "@/components/ui/FaqSection";

/** All figures on this page are synthetic examples — no data source is connected. */

export const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep"].map((short) => ({ short, label: `${short} 2026` }));
export const PERIOD = "Apr–Sep 2026";

export type MarketId = "uk" | "us";

type Row = { bev: number; phev: number; all: number };

export type Market = {
  id: MarketId;
  name: string;
  /** What each new vehicle is counted as — the two markets don't measure the same thing. */
  basis: "registrations" | "sales";
  scope: string;
  source: string;
  dataDate: string;
  rows: Row[];
  charging: { label: string; value: number; source: string; asOf: string; note: string };
};

export const markets: Record<MarketId, Market> = {
  uk: {
    id: "uk",
    name: "United Kingdom",
    basis: "registrations",
    scope: "New car registrations",
    source: "Example national registration statistics",
    dataDate: "6 Oct 2026",
    rows: [
      { bev: 24800, phev: 11300, all: 118000 },
      { bev: 28700, phev: 12800, all: 132000 },
      { bev: 33100, phev: 14600, all: 148000 },
      { bev: 27200, phev: 11900, all: 121000 },
      { bev: 16900, phev: 7000, all: 72000 },
      { bev: 68200, phev: 29800, all: 310000 },
    ],
    charging: {
      label: "Public charging devices",
      value: 74200,
      source: "Example infrastructure statistics",
      asOf: "1 Oct 2026",
      note: "A device can have more than one connector. Doesn't show whether chargers are working.",
    },
  },
  us: {
    id: "us",
    name: "United States",
    basis: "sales",
    scope: "New light-vehicle sales (estimated)",
    source: "Example industry sales estimates",
    dataDate: "8 Oct 2026",
    rows: [
      { bev: 108400, phev: 27600, all: 1352000 },
      { bev: 115200, phev: 29100, all: 1438000 },
      { bev: 110900, phev: 28400, all: 1365000 },
      { bev: 117600, phev: 30200, all: 1402000 },
      { bev: 121300, phev: 31800, all: 1446000 },
      { bev: 126500, phev: 33100, all: 1318000 },
    ],
    charging: {
      label: "Public charging ports",
      value: 198400,
      source: "Example alternative-fuel station data",
      asOf: "1 Oct 2026",
      note: "Ports, not stations — one station can have many. Doesn't show whether chargers are working.",
    },
  },
};

export const marketIds = Object.keys(markets) as MarketId[];

export type MeasureId = "plugin" | "bev" | "bevCount" | "phevCount";

export const measureIds: MeasureId[] = ["plugin", "bev", "bevCount", "phevCount"];

/** Labels depend on the market because the UK counts registrations and the US estimates sales. */
export function measureLabel(id: MeasureId, m: Market) {
  const noun = m.basis === "registrations" ? "registrations" : "sales";
  return {
    plugin: "Plug-in share (BEV + PHEV)",
    bev: "BEV share",
    bevCount: `New BEV ${noun}`,
    phevCount: `New PHEV ${noun}`,
  }[id];
}

export const measureNote: Record<MeasureId, string> = {
  plugin: "Plug-in hybrids included; non-plug-in hybrids excluded.",
  bev: "Battery-electric only; plug-in hybrids excluded.",
  bevCount: "A count of new vehicles, not a share or vehicles in use.",
  phevCount: "A count of new vehicles, not a share or vehicles in use.",
};

export const isShare = (id: MeasureId) => id === "plugin" || id === "bev";

/** Share as a percentage with one decimal place. */
export const pct = (part: number, all: number) => Math.round((part / all) * 1000) / 10;

/** Fixed order: BEV is always the dark step, PHEV the light step (validated pair, light surface). */
export const COLORS = { bev: "#1d4ed8", phev: "#5b8def" };

export const powertrains = [
  { type: "BEV — battery electric", is: "Runs only on a battery charged from the grid", counted: "Yes" },
  { type: "PHEV — plug-in hybrid", is: "Battery you can plug in, plus a petrol or diesel engine", counted: "Yes, shown separately" },
  { type: "HEV — hybrid", is: "Battery charged by the engine; can't be plugged in", counted: "No" },
  { type: "Petrol and diesel", is: "Engine only", counted: "No" },
];

export const chargingTerms = [
  { term: "Station", text: "a location" },
  { term: "Charging point or port", text: "can charge one vehicle at a time" },
  { term: "Connector", text: "a plug type; a point may have several" },
];

export const officialSources = [
  { label: "UK: Department for Transport vehicle statistics", href: "https://www.gov.uk/government/collections/vehicles-statistics" },
  {
    label: "UK: EV charging infrastructure statistics",
    href: "https://www.gov.uk/government/collections/electric-vehicle-charging-infrastructure-statistics",
  },
  { label: "US: Alternative Fuels Data Center", href: "https://afdc.energy.gov/" },
];

export const faqs: Faq[] = [
  {
    q: "Is EV adoption one number?",
    a: "No. New BEV registrations, plug-in share and vehicles in use are different measures. Each is labelled separately here.",
  },
  {
    q: "Are hybrids counted?",
    a: "Plug-in hybrids (PHEV) are counted in plug-in share and always shown separately from battery-electric cars. Hybrids that can't be plugged in (HEV) aren't counted.",
  },
  {
    q: "Why can't I compare the UK and US directly?",
    a: "The UK figures are new registrations from official statistics; the US figures are estimated sales of light vehicles. The sources, vehicle types and timing differ, so the two are shown side by side, never as one series.",
  },
  { q: "Do you forecast EV adoption?", a: "No. These pages describe what was recorded in a period. They don't forecast, rank markets or give financial advice." },
  {
    q: "What do the charging numbers show?",
    a: "How many public charging devices or ports were recorded. They give context but don't measure adoption, and don't show whether chargers are working or available.",
  },
  { q: "Are these real figures?", a: "Not yet. No data source is connected. Every figure on this page is a synthetic example to show how the page would work." },
  {
    q: "Why might numbers change later?",
    a: "Official sources revise figures as late registrations arrive and errors are corrected. When a figure changes, the data date changes with it.",
  },
  {
    q: "Where can I find official figures?",
    a: "Use the official sources listed on this page — the UK Department for Transport and the US Alternative Fuels Data Center publish the underlying statistics.",
  },
];
