import type { Faq } from "@/components/ui/FaqSection";
import type { RegionName } from "@/lib/region";

export const factors = [
  { icon: "globe", title: "Where it's listed", text: "The market the listing appears in sets the starting rule pack." },
  { icon: "user", title: "Who's selling", text: "Private sellers and traders have different duties, based on what they actually do." },
  { icon: "car", title: "What's being sold", text: "Vehicles, parts, salvage and number plates each have their own rules." },
  { icon: "card", title: "How it's sold", text: "Fixed price, auction and deposits can change what has to be shown first." },
  { icon: "truck", title: "Where it's going", text: "Delivery to another place can add import, customs or registration rules." },
] as const;

export type Status = "allowed" | "conditional" | "restricted" | "prohibited" | "review" | "not-offered";

export const statuses: { id: Status; label: string; meaning: string; tone: string; dot: string }[] = [
  { id: "allowed", label: "Allowed (proposed)", meaning: "Supported under the proposed rules, with the standard disclosures.", tone: "text-emerald-700", dot: "bg-emerald-600" },
  { id: "conditional", label: "Conditional", meaning: "Supported only if specific evidence or disclosures are provided.", tone: "text-amber-700", dot: "bg-amber-500" },
  { id: "restricted", label: "Restricted", meaning: "Only certain sellers or routes are permitted.", tone: "text-red-700", dot: "bg-red-600" },
  { id: "prohibited", label: "Prohibited", meaning: "Can't be listed or sold in this context.", tone: "text-red-700", dot: "bg-red-600" },
  {
    id: "review",
    label: "Review required",
    meaning: "The rules are unclear or missing. Nothing is published until it's resolved — the weaker rule is never chosen automatically.",
    tone: "text-slate-600",
    dot: "border border-slate-400 bg-white",
  },
  { id: "not-offered", label: "Not offered here", meaning: "DriverXtra doesn't offer this here. No workaround is suggested.", tone: "text-slate-600", dot: "border border-slate-400 bg-white" },
];

/** Worst first — the strictest result always wins. */
const severity: Status[] = ["prohibited", "not-offered", "restricted", "review", "conditional", "allowed"];

export const sellers = ["Private seller", "Trader", "Verified business"] as const;
export const items = ["Used vehicle", "New vehicle", "Vehicle parts", "Salvage or written-off vehicle", "Imported vehicle", "Number plate"] as const;
export const methods = ["Fixed price", "Auction", "Deposit to reserve", "Delivery to another country"] as const;

export type Seller = (typeof sellers)[number];
export type Item = (typeof items)[number];
export type Method = (typeof methods)[number];

const auctionMarkets: RegionName[] = ["United Kingdom", "United States", "Canada", "Australia"];

export type CheckResult = { status: Status; reasons: string[]; needs: string[] };

/** Illustrative rule pack LC-DEMO-0.1 — not legal advice and not a list of launched markets. */
export function evaluate(market: RegionName, seller: Seller, item: Item, how: Method): CheckResult {
  const found: { status: Status; reason?: string; needs?: string[] }[] = [{ status: "allowed", needs: ["Accurate title, photos and condition", "Total price including mandatory fees"] }];
  const trader = seller !== "Private seller";

  if (trader) found.push({ status: "allowed", needs: ["Trading name and address", "Buyers' statutory rights information"] });

  if (item === "New vehicle" && !trader) found.push({ status: "restricted", reason: "New vehicles can only be listed by traders or dealers." });
  if (item === "Salvage or written-off vehicle") found.push({ status: "conditional", reason: "Write-off history must be disclosed.", needs: ["Write-off category in the title and description", "Repair evidence, if repaired"] });
  if (item === "Imported vehicle") found.push({ status: "conditional", reason: "Import status affects registration.", needs: ["Import and registration documents", "Conformity or approval evidence"] });
  if (item === "Number plate") {
    if (market === "United Kingdom") {
      found.push(
        trader
          ? { status: "conditional", reason: "UK plates need a registered number plate supplier.", needs: ["Registered supplier number", "Buyer's proof of entitlement"] }
          : { status: "restricted", reason: "In the UK, only registered number plate suppliers can sell physical plates." },
      );
    } else found.push({ status: "review", reason: `The number plate rules for ${market} haven't been confirmed yet.` });
  }

  if (how === "Auction" && !auctionMarkets.includes(market)) found.push({ status: "not-offered", reason: `Auctions aren't offered in ${market}.` });
  if (how === "Deposit to reserve") found.push({ status: "conditional", reason: "Deposits need clear terms first.", needs: ["Deposit amount and refund terms, shown before payment"] });
  if (how === "Delivery to another country") {
    found.push(
      item === "Vehicle parts"
        ? { status: "conditional", reason: "Cross-border parts can carry customs duties.", needs: ["Customs and duty information", "Destination restrictions checked"] }
        : { status: "review", reason: "Cross-border vehicle sales need the destination's import rules, which aren't confirmed yet." },
    );
  }

  const status = severity.find((s) => found.some((f) => f.status === s)) ?? "allowed";
  return {
    status,
    reasons: found.flatMap((f) => (f.reason ? [f.reason] : [])),
    needs: status === "prohibited" || status === "not-offered" || status === "restricted" ? [] : [...new Set(found.flatMap((f) => f.needs ?? []))],
  };
}

export const traderSigns = ["You buy vehicles or parts to resell them", "You sell many items over a short period", "Selling is a business or regular income"];

export const disclosurePoints = [
  "Disclosures stay visible on every screen size.",
  "Private permits and licence documents are never shown to buyers.",
  "If anything material changes, it's checked again before you can order.",
];

export const faqs: Faq[] = [
  { q: "Is DriverXtra available in my country?", a: "No market is confirmed yet. This page shows how availability would be decided — it isn't a list of launched countries." },
  { q: "Is this legal advice?", a: "No. It's general guidance about how DriverXtra would apply its own rules. For your situation, speak to a qualified adviser." },
  {
    q: "Am I a private seller or a trader?",
    a: "It depends on what you do, not what you choose. Buying to resell, selling many items quickly, or selling as regular income usually means you're a trader.",
  },
  {
    q: "If I can list in one country, can I deliver to another?",
    a: "Not automatically. Delivery to another place is checked against that destination's rules, and some routes need review first.",
  },
  {
    q: "Who's responsible for what?",
    a: "Duties attach to the right party — seller, DriverXtra, carrier, importer or payment provider — and aren't shifted between them.",
  },
  { q: "What if the rules aren't clear?", a: "The result is “Review required” and nothing is published until it's resolved. The weaker rule is never chosen automatically." },
  {
    q: "Does a compliance result certify my vehicle?",
    a: "No. It only says whether a listing could be supported. It doesn't certify roadworthiness, history or legal status.",
  },
  {
    q: "What happens if the rules change after I list?",
    a: "Live listings are checked again. You'll be told what changed and what to do, and a listing may be paused until it meets the new rules.",
  },
];
