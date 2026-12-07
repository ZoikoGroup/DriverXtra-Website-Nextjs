import type { Faq } from "@/components/ui/FaqSection";

export type Audience = "Everyone" | "Buyers" | "Sellers" | "Partners";
export type Topic = "Legal & accounts" | "Privacy" | "Selling" | "Safety" | "Accessibility";

export const audiences = ["Anyone", "Buyers", "Sellers", "Partners"] as const;
export const topics: Topic[] = ["Legal & accounts", "Privacy", "Selling", "Safety", "Accessibility"];

export const policies: { title: string; href: string; audience: Audience; topic: Topic; version: string | null; key: string }[] = [
  { title: "Terms of Use", href: "/terms-of-use", audience: "Everyone", topic: "Legal & accounts", version: null, key: "TERMS" },
  { title: "Privacy Policy", href: "/privacy-policy", audience: "Everyone", topic: "Privacy", version: null, key: "PRIV" },
  { title: "Privacy & Data Protection notice", href: "/privacy-data-protection", audience: "Everyone", topic: "Privacy", version: "PDP-DEMO-0.1", key: "PDP" },
  { title: "Cookie Policy", href: "/cookie-policy", audience: "Everyone", topic: "Privacy", version: null, key: "COOK" },
  { title: "Prohibited Content", href: "/prohibited-content", audience: "Sellers", topic: "Selling", version: "PC-DEMO-1.0", key: "PC" },
  { title: "Sponsored Listing Standards", href: "/sponsored-listing-standards", audience: "Sellers", topic: "Selling", version: "SLS-DEMO-0.1", key: "SLS" },
  { title: "Partner Standards", href: "/partner-standards", audience: "Partners", topic: "Legal & accounts", version: "PSTD-DEMO-0.1", key: "PSTD" },
  { title: "Local Compliance", href: "/local-compliance", audience: "Sellers", topic: "Selling", version: "LC-DEMO-0.1", key: "LC" },
  { title: "Disputes & Appeals", href: "/disputes-appeals", audience: "Everyone", topic: "Safety", version: "DA-DEMO-1.0", key: "DA" },
  { title: "Verified Seller policy", href: "/verified-seller", audience: "Sellers", topic: "Selling", version: "VS-DEMO-2.0", key: "VS" },
  { title: "Counterfeit Prevention", href: "/counterfeit-prevention", audience: "Everyone", topic: "Safety", version: "CFP-DEMO-1.0", key: "CFP" },
  { title: "Accessibility statement", href: "/accessibility-statement", audience: "Everyone", topic: "Accessibility", version: null, key: "ACC" },
];

/** Synthetic draft versions of Prohibited Content. Clause numbers stay stable across versions. */
export const versions = [
  {
    id: "0.8",
    label: "0.8 — draft",
    note: "Draft only — never in effect",
    clauses: {
      "§2.1": "Emissions defeat devices can't be listed.",
      "§2.4": "Used airbags are restricted.",
      "§3.2": "Where no rule exists for a market, the default rule applies.",
      "§4.1": "Sellers can ask for a decision to be looked at again.",
    },
  },
  {
    id: "0.9",
    label: "0.9 — draft",
    note: "Draft only — never in effect",
    clauses: {
      "§2.1": "Emissions defeat devices can't be listed in the UK.",
      "§2.4": "Used airbags are restricted in some markets.",
      "§3.2": "Where no rule exists for a market, the most similar market's rule applies.",
      "§4.1": "Sellers can ask for a review within 14 days.",
    },
  },
  {
    id: "1.0",
    label: "1.0 — proposed",
    note: "Proposed — effective date not set",
    clauses: {
      "§2.1": "Emissions defeat devices can't be listed in any market.",
      "§2.4": "Used airbags and seatbelt pretensioners are restricted. UK: not allowed as used items. Other markets: review required.",
      "§3.2": "Where no rule exists for a market, the item needs review — it's never automatically allowed.",
      "§3.5": "Changing category, market or account re-checks any active restriction.",
      "§4.1": "Sellers can appeal. Appeal periods follow the decision notice.",
    },
  },
] as const;

export const clauseOrder = ["§2.1", "§2.4", "§3.2", "§3.5", "§4.1"] as const;

export const noticeRows = [
  { k: "Applies to", v: "Sellers listing parts in the United Kingdom" },
  { k: "What changes", v: "Used seatbelt pretensioners join used airbags as restricted items (§2.4)." },
  { k: "Takes effect", v: "[Date to be approved] — at least [notice period] after this notice" },
  { k: "What you can do", v: "Review your listings. If you don't agree, you can stop listing these items or close your account." },
];

export const noticePoints = [
  "Notices go only to people the change affects, before it takes effect.",
  "Receiving or opening a notice doesn't mean you've accepted anything.",
  "Signed-in users would see their notices in their account.",
];

export const decisionContents = [
  "What was affected — the listing, message or account",
  "What happened — removed, limited, labelled",
  "Which rule and version, for which market",
  "Why — the facts relied on",
  "How to appeal, and by when",
];

export const reportSections = [
  { title: "Reports received", text: "By category and by who reported — users, rights holders or authorities." },
  { title: "Actions taken", text: "Removed, limited or labelled — and how many were automated." },
  { title: "Appeals", text: "How many were made, and how many decisions changed." },
  { title: "Response times", text: "Median time to a first decision, and to an appeal outcome." },
];

export const faqs: Faq[] = [
  { q: "Are these policies in effect?", a: "Not yet. Every policy listed is a proposal and shows “No effective date set”. When one takes effect, its date will be shown." },
  {
    q: "What's the difference between “last updated” and “effective”?",
    a: "“Last updated” is when the text last changed. “Effective” is when that version starts to apply. A policy can be updated well before it takes effect.",
  },
  { q: "Can old versions be changed?", a: "No. Each version is kept unchanged, so you can always see exactly what applied and when." },
  {
    q: "Will I be told about changes?",
    a: "Yes, if a change affects you. You'd get a notice before it takes effect, saying what changes and what you can do.",
  },
  { q: "Do all policies apply everywhere?", a: "No. Each policy says who it applies to, and some clauses only apply in certain markets." },
  {
    q: "Does DriverXtra publish moderation statistics?",
    a: "Not yet — no transparency report has been published. When one is, it will explain what's counted, the period covered, and why some small figures are withheld.",
  },
  {
    q: "Why was my listing restricted?",
    a: "Your decision notice says which rule and version applied, for which market, and why. You can appeal from the notice or through Disputes & Appeals.",
  },
  { q: "Who owns these policies?", a: "DriverXtra writes and maintains them. Each policy has a key, such as PC, so changes can be tracked across versions." },
];
