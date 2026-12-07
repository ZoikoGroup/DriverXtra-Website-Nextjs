import type { Faq } from "@/components/ui/FaqSection";

export const statuses = [
  { icon: "shield", title: "Seller identity status", text: "About the seller account — not every item it sells.", link: { label: "Verified Seller", key: "Verified Parts Sellers" } },
  { icon: "file", title: "Item claim", text: "What's claimed about this specific part, and whether it's backed by evidence." },
  { icon: "flag", title: "Reported concern", text: "Someone raised a concern. It's under review — not a finding." },
  { icon: "alert", title: "Safety action", text: "A listing paused or restricted for safety after review." },
] as const;

export type ListingStateId = "no-proof" | "aftermarket" | "concern" | "safety-hold" | "restricted" | "restored";

export type Tone = "neutral" | "info" | "warn" | "danger" | "ok";

export const listingStates: {
  id: ListingStateId;
  label: string;
  role: string;
  tone: Tone;
  message: string;
  buyable: boolean;
}[] = [
  { id: "no-proof", label: "No proof", role: "Stated as branded part", tone: "neutral", message: "Product authenticity has not been independently established.", buyable: true },
  {
    id: "aftermarket",
    label: "Aftermarket declared",
    role: "Aftermarket — compatible with, not made by, the vehicle brand",
    tone: "info",
    message: "The seller declares this as an aftermarket part. It doesn't claim to be original equipment.",
    buyable: true,
  },
  {
    id: "concern",
    label: "Concern received",
    role: "Stated as branded part",
    tone: "warn",
    message: "A concern about this listing is under review. That isn't a finding against the seller.",
    buyable: true,
  },
  {
    id: "safety-hold",
    label: "Safety hold",
    role: "Stated as branded part",
    tone: "danger",
    message: "Paused while a safety concern is reviewed. It can't be bought for now.",
    buyable: false,
  },
  {
    id: "restricted",
    label: "Restricted",
    role: "Stated as branded part",
    tone: "danger",
    message: "Restricted after review. The seller was told why and how to respond.",
    buyable: false,
  },
  {
    id: "restored",
    label: "Restored",
    role: "Stated as branded part",
    tone: "ok",
    message: "Restored after review. Product authenticity still hasn't been independently established.",
    buyable: true,
  },
];

export const concerns = [
  { id: "counterfeit", label: "I think it's counterfeit" },
  { id: "misleading", label: "The brand or OEM claim is misleading" },
  { id: "unsafe", label: "The part is unsafe or has failed" },
] as const;

export const reporterRoles = ["Rights holder", "Authorized agent"];
export const rightTypes = ["Registered trademark", "Unregistered trademark", "Registered design", "Copyright"];

export const whatYouSee = [
  "The exact claim, the evidence summary and the policy it relates to",
  "What you can do: correct catalog facts, or respond with documents",
  "A reasoned history of any action — never a public accusation",
];

export const avoidProblems: { ok: boolean; text: string }[] = [
  { ok: true, text: "Say “compatible with” for aftermarket parts — never imply OEM" },
  { ok: true, text: "Keep supplier invoices for branded stock" },
  { ok: false, text: "Don't use brand logos unless you're authorized" },
];

export const faqs: Faq[] = [
  {
    q: "Does DriverXtra check that every part is genuine?",
    a: "No. Product authenticity hasn't been independently established unless a listing says so for that specific item, with evidence.",
  },
  {
    q: "Does a Verified Seller badge mean the parts are genuine?",
    a: "No. Verified Seller is about the seller account. It doesn't confirm that any particular item is genuine.",
  },
  { q: "Do I need to prove a trademark to report something?", a: "No. Tell us what you noticed. Only rights holders and their agents use the intellectual-property notice." },
  {
    q: "What happens after I report?",
    a: "A reviewer looks at the listing and any evidence. The listing may stay up, be paused for safety, or be restricted. A report isn't a finding.",
  },
  {
    q: "Will I be anonymous?",
    a: "Your details aren't shown to the seller. We only share the information needed to resolve the report, and some legal processes may require more.",
  },
  {
    q: "Will a listing be taken down straight away?",
    a: "Not usually. Listings can be paused quickly for a serious safety concern; otherwise action follows a review.",
  },
  {
    q: "I bought a part I think is fake — what now?",
    a: "Stop using it if it's safety-related, keep the packaging and your order details, report the listing, and contact the seller or open a dispute.",
  },
  { q: "Can a seller appeal?", a: "Yes. Sellers are told the claim, the evidence summary and the policy, and can respond or appeal through Disputes & Appeals." },
];
