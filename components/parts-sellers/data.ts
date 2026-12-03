import type { Faq } from "@/components/ui/FaqSection";

export const img = (file: string) => `/images/parts-sellers/${file}`;

export const sellerTypes = ["Independent parts seller", "Distributor", "Recycler or refurbisher"] as const;
export type SellerType = (typeof sellerTypes)[number];

/** Extra context under the checklist, which depends on the kind of seller. */
export const sellerNote: Record<SellerType, string> = {
  "Independent parts seller": "Supplier invoices are usually the simplest way to show where parts come from.",
  Distributor: "Brand authorization matters most if you say you're an authorized distributor.",
  "Recycler or refurbisher": "Any licence for handling end-of-life vehicles or hazardous parts may apply.",
};

export type ChecklistItem = { id: string; title: string; text: string };

export const checklist: ChecklistItem[] = [
  { id: "identity", title: "Business identity", text: "Legal and trading name, registered address." },
  { id: "rep", title: "Representative", text: "A named person authorized to act for the business." },
  { id: "source", title: "Where your parts come from", text: "Supplier invoices or records showing provenance." },
  { id: "brand", title: "Brand authorization", text: "Only if you claim to be an authorized seller of a brand." },
  { id: "licence", title: "Licences", text: "Any licence your market needs — for example to handle end-of-life vehicle parts." },
  { id: "contact", title: "Customer contact", text: "A working support contact and returns address." },
];

export type CategoryStatus = "safety" | "restricted" | "shipping" | "notAllowed";

export const statusStyle: Record<CategoryStatus, { label: string; className: string; dot: string }> = {
  safety: { label: "Safety-critical", className: "text-amber-700", dot: "bg-amber-500" },
  restricted: { label: "Restricted", className: "text-slate-500", dot: "border border-slate-400" },
  shipping: { label: "Restricted shipping", className: "text-slate-500", dot: "border border-slate-400" },
  notAllowed: { label: "Not allowed", className: "text-red-700", dot: "bg-red-600" },
};

export const categories: { name: string; status: CategoryStatus; meaning: string }[] = [
  {
    name: "Brakes, steering, suspension",
    status: "safety",
    meaning: "Allowed with exact part numbers and source-backed fitment. No safety claims beyond the manufacturer's.",
  },
  { name: "Airbags and seat-belt parts", status: "restricted", meaning: "Often prohibited used. Market rules decide; not listed until a policy exists." },
  { name: "EV high-voltage batteries", status: "restricted", meaning: "Special shipping and handling. Qualified sellers only, by policy." },
  { name: "Aerosols and fluids", status: "shipping", meaning: "Allowed with hazard information; shipping may be limited." },
  { name: "Emissions defeat devices", status: "notAllowed", meaning: "Can't be sold." },
  { name: "Counterfeit or replica-branded parts", status: "notAllowed", meaning: "Can't be sold." },
];

export const fitmentSources = ["Current", "Outdated", "None"] as const;
export type FitmentSource = (typeof fitmentSources)[number];

export const conditions = ["New", "Used", "Remanufactured"] as const;
export type Condition = (typeof conditions)[number];

export const fitmentExample: Record<FitmentSource, { tone: "ok" | "warn" | "none"; claim: string; note: string }> = {
  Current: {
    tone: "ok",
    claim: "Fits 2021 Volkswagen Golf GTI 2.0 TSI",
    note: "Source: example supplier application data, revision 2026-10 (checked 1 Oct 2026). Front axle, 312 mm discs only.",
  },
  Outdated: {
    tone: "warn",
    claim: "Fitment data may be out of date",
    note: "Source last checked 3 Jan 2023. Confirm with your VIN or ask the seller before buying.",
  },
  None: {
    tone: "none",
    claim: "No fitment source — not shown as compatible",
    note: "Without source-backed data, this listing can't say it fits any vehicle.",
  },
};

export const conditionExample: Record<Condition, { text: string; price: string; extra?: string }> = {
  New: { text: "New — Sealed in original packaging.", price: "£58.00" },
  Used: { text: "Used — Removed from a 2021 Golf at 38,000 miles; light surface rust on edges.", price: "£24.00" },
  Remanufactured: {
    text: "Remanufactured — Machined to specification by the remanufacturer.",
    price: "£39.00",
    extra: "+ £10.00 core charge, refunded when the old part is returned",
  },
};

export const returnsTable: { row: string; values: Record<Condition, string> }[] = [
  {
    row: "Warranty",
    values: { New: "Manufacturer's, where offered", Used: "Seller's stated terms, if any", Remanufactured: "Remanufacturer's stated terms" },
  },
  {
    row: "Returns",
    values: {
      New: "Your policy plus consumer rights",
      Used: "Your policy plus consumer rights",
      Remanufactured: "Your policy plus consumer rights; core charges stated",
    },
  },
  {
    row: "Common exclusions",
    values: { New: "Fitted or damaged items", Used: "Wear consistent with the description", Remanufactured: "Core not returned" },
  },
];

export const faqs: Faq[] = [
  {
    q: "Can anyone sell automotive parts?",
    a: "Not necessarily. Eligibility depends on the actual supported market, merchant requirements, and part class.",
  },
  {
    q: "Does registration mean I am verified?",
    a: "No. Creating an account doesn't verify anything. A verified label would only appear after the checks for your market are completed.",
  },
  {
    q: "Does a verified seller guarantee genuine parts?",
    a: "No. Verification confirms who the business is. It doesn't test or certify every part they sell.",
  },
  {
    q: "What information identifies a part?",
    a: "The manufacturer part number, brand and, where available, a GTIN. Your own SKU helps you track stock but doesn't identify the part to buyers.",
  },
  {
    q: "Can I import an ACES or PIES catalog?",
    a: "Only where a supported, approved feed exists for your market. See Inventory Feeds and Developers & Integrations.",
  },
  {
    q: "Does saving a vehicle guarantee compatibility?",
    a: "No. A saved vehicle helps filter results, but fit depends on the source data and qualifiers like axle, trim or build date.",
  },
  {
    q: "Can I list used or refurbished parts?",
    a: "Where your market and the part class allow it, with honest condition notes. Some safety parts can't be sold used.",
  },
  {
    q: "What if a part is under recall?",
    a: "Don't list it. Parts under an open recall would be removed, and buyers may be told.",
  },
  {
    q: "What if a product has no GTIN?",
    a: "You can still list it with the manufacturer part number and brand. Say that no GTIN is available rather than inventing one.",
  },
  {
    q: "Can I say I am an OEM-authorized distributor?",
    a: "Only with evidence from the brand. Authorization would be checked and shown separately, scoped to the brands it covers.",
  },
  {
    q: "Who decides shipping restrictions?",
    a: "The law in your market and the carrier's rules. DriverXtra may add its own limits for hazardous or oversized items.",
  },
  {
    q: "Can I offer free returns?",
    a: "Yes. Your returns policy can be more generous than the law requires, but never less.",
  },
  {
    q: "Does a price include tax and delivery?",
    a: "Show the item price, fees, shipping and tax basis separately, so buyers see the total before checkout.",
  },
  {
    q: "Will a feed update publish products immediately?",
    a: "No. New or changed products are checked for required fields before they go live.",
  },
  {
    q: "Can multiple staff manage one seller account?",
    a: "Yes. Each person would get their own sign-in and a role, rather than sharing one login.",
  },
  {
    q: "How can I report a counterfeit or unsafe part?",
    a: "Use Report a concern. No sign-in is needed, and you don't need to include personal details you don't need to.",
  },
  {
    q: "Can I appeal a declined application?",
    a: "If declined, you'd be told why and how to challenge the decision.",
  },
  {
    q: "How is my identity evidence protected?",
    a: "Evidence would only be accepted through a secure upload once applications open. Don't email or message documents.",
  },
];
