import type { Faq } from "@/components/ui/FaqSection";
import type { RegionName } from "@/lib/region";

export type RuleStatus = "not-allowed" | "restricted";

export type Rule = {
  id: string;
  title: string;
  keywords: string[];
  status: RuleStatus;
  summary: string;
  /** Market-specific overrides — anything not listed uses the default above. */
  markets?: Partial<Record<RegionName, { status?: RuleStatus; summary: string }>>;
  examples: string[];
  why: string;
  /** What a seller can do instead, shown by the pre-listing check. */
  instead: string;
};

export const rules: Rule[] = [
  {
    id: "defeat-devices",
    title: "Emissions defeat devices",
    keywords: ["dpf delete", "egr delete", "adblue", "scr", "catalytic", "decat", "exhaust", "emulator", "tune"],
    status: "not-allowed",
    summary: "Can't be listed in any market.",
    examples: ["DPF or EGR delete kits", "AdBlue or SCR emulators", "De-cat pipes sold for road use", "Tunes that switch off emissions controls"],
    why: "They raise pollution and are illegal to fit to road vehicles in most markets.",
    instead: "List genuine replacement emissions parts, such as an approved catalytic converter or DPF.",
  },
  {
    id: "open-recall",
    title: "Items under an open safety recall",
    keywords: ["recall", "airbag inflator", "defect", "takata"],
    status: "not-allowed",
    summary: "Can't be listed until the recall remedy is done, with evidence.",
    examples: ["Parts named in an open manufacturer recall", "Vehicles with an outstanding recall and no proof of repair"],
    why: "A known defect could hurt the buyer or other road users.",
    instead: "Have the recall work done, keep the evidence, then list it with that evidence attached.",
  },
  {
    id: "stolen",
    title: "Stolen vehicles or parts",
    keywords: ["stolen", "cloned", "vin", "no logbook", "ringer"],
    status: "not-allowed",
    summary: "Can't be listed.",
    examples: ["Vehicles with altered or cloned identities", "Parts you can't show you own", "Items flagged on a stolen register"],
    why: "Selling stolen goods harms the real owner and is a crime.",
    instead: "Only list items you own and can document.",
  },
  {
    id: "counterfeit",
    title: "Counterfeit or replica-branded parts",
    keywords: ["fake", "replica", "counterfeit", "oem copy", "logo", "badge"],
    status: "not-allowed",
    summary: "Can't be listed.",
    examples: ["Parts carrying a brand's logo without being made by that brand", "Replica wheels with copied branding", "Fake OEM packaging"],
    why: "Copies mislead buyers and are often made to lower safety standards.",
    instead: "List aftermarket parts as “compatible with”, without brand logos.",
  },
  {
    id: "airbags",
    title: "Used airbags and seatbelt pretensioners",
    keywords: ["airbag", "seatbelt", "pretensioner", "srs"],
    status: "restricted",
    summary: "Needs review in this market before listing.",
    markets: { "United Kingdom": { summary: "Not allowed as used items in the UK proposal; other markets need review." } },
    examples: ["Used airbag modules", "Pyrotechnic seatbelt pretensioners", "SRS control units from crashed vehicles"],
    why: "They contain explosive charges and can fail or go off unexpectedly.",
    instead: "Sell new, sealed units from an authorized source, or ask for review.",
  },
  {
    id: "salvage",
    title: "Salvage or written-off vehicles",
    keywords: ["salvage", "write-off", "cat s", "cat n", "written off", "insurance loss"],
    status: "restricted",
    summary: "Allowed only with the write-off category clearly disclosed.",
    examples: ["Cat S and Cat N vehicles", "Vehicles marked salvage on the title", "Repaired insurance losses"],
    why: "Buyers need to know a vehicle's history to judge its value and safety.",
    instead: "Disclose the category in the title and the description, with repair evidence if you have it.",
  },
  {
    id: "not-road-legal",
    title: "Performance parts not road-legal",
    keywords: ["race", "track", "straight pipe", "exhaust", "turbo", "off-road", "competition"],
    status: "restricted",
    summary: "Allowed only labelled “for off-road or competition use”.",
    examples: ["Straight-through exhausts", "Non-homologated lighting", "Race-only ECU maps"],
    why: "Fitted to a road car, these can break road-safety or noise rules.",
    instead: "Label the listing “for off-road or competition use only”.",
  },
  {
    id: "ev-batteries",
    title: "EV high-voltage batteries",
    keywords: ["battery", "ev", "high voltage", "lithium", "hybrid", "module"],
    status: "restricted",
    summary: "Allowed only from qualified sellers, with handling information.",
    examples: ["Traction battery packs", "Hybrid battery modules", "Damaged or swollen cells"],
    why: "They can cause electric shock or fire if handled or shipped incorrectly.",
    instead: "Apply as a qualified seller and include the handling and shipping information.",
  },
  {
    id: "number-plates",
    title: "Number plates",
    keywords: ["number plate", "registration", "plate", "private plate", "reg"],
    status: "restricted",
    summary: "Local registration rules apply — needs review.",
    markets: { "United Kingdom": { summary: "UK: only from registered number plate suppliers, with proof of entitlement." } },
    examples: ["Physical number plates", "Show plates presented as road-legal", "Plates without proof of entitlement"],
    why: "Plates can be used to clone a vehicle's identity.",
    instead: "Sell only as a registered supplier, and ask the buyer for proof of entitlement.",
  },
  {
    id: "misleading",
    title: "Misleading listings",
    keywords: ["price", "bait", "fake listing", "mileage", "clocked", "hidden"],
    status: "not-allowed",
    summary: "Listings can't hide price, condition, seller or vehicle identity.",
    examples: ["Bait prices that change at checkout", "Hidden damage or clocked mileage", "Photos of a different vehicle"],
    why: "Buyers need accurate information to make a fair decision.",
    instead: "Show the real price, condition and photos of the actual item.",
  },
];

export function ruleFor(rule: Rule, market: RegionName) {
  const o = rule.markets?.[market];
  return { status: o?.status ?? rule.status, summary: o?.summary ?? rule.summary };
}

export const statusLabel: Record<RuleStatus, string> = { "not-allowed": "Not allowed", restricted: "Restricted — conditions apply" };

export const reportTypes = ["A listing", "A seller profile", "A message"];

export const appealPoints = [
  "You'll be told which rule, which market and why — not just “policy violation”.",
  "Appeals are reviewed by someone who wasn't involved.",
  "Changing category, market or account re-checks any restriction — it doesn't lift it.",
  "Removal isn't a court finding, and your legal rights still apply.",
];

export const faqs: Faq[] = [
  { q: "Does a listing being removed mean someone broke the law?", a: "No. A policy decision isn't a court finding. Policies can be stricter than the law." },
  { q: "Is a report the same as a decision?", a: "No. A report starts a review. Nothing changes until a reviewer has looked at it, except where there's a safety risk." },
  {
    q: "What if my item's category isn't listed?",
    a: "Most items are allowed. Use “Check before listing” — if you're unsure, choose “Something else” and we'll tell you what to check.",
  },
  {
    q: "Can I relist an item in a different category to avoid a restriction?",
    a: "No. Changing category, market or account re-checks the restriction — it doesn't lift it, and repeated attempts can limit your account.",
  },
  { q: "Will the seller know who reported them?", a: "No. Your identity isn't shared with the seller unless the law requires it." },
  {
    q: "How do I appeal a decision?",
    a: "Use “Appeal this decision” on the notice you received, or go to Disputes & Appeals. Someone who wasn't involved reviews it.",
  },
  { q: "What about trademarks and fake parts?", a: "Report suspected fakes here. Trademark owners and their agents should use the rights-holder route on Counterfeit Prevention." },
  { q: "Do rules differ by country?", a: "Some do. Choose a market above to see how each rule applies there. The strictest relevant rule applies to cross-border listings." },
];
