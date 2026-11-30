import type { Faq } from "@/components/ui/FaqSection";
import type { RegionName } from "@/lib/region";

export type RoleId = "dealer" | "provider" | "broker" | "unsure";

export const roles: { id: RoleId; title: string; text: string; image: string; alt: string }[] = [
  {
    id: "dealer",
    title: "Vehicle dealer",
    text: "Sells vehicles and may introduce customers to finance options at the point of sale.",
    image: "/images/partner-eligibility/role-vehicle-dealer.webp",
    alt: "A grey coupe parked at dusk",
  },
  {
    id: "provider",
    title: "Finance provider",
    text: "Provides the money for loans or leases and makes credit decisions under its own permissions.",
    image: "/images/partner-eligibility/role-finance-provider.webp",
    alt: "Financial paperwork and a calculator on a desk",
  },
  {
    id: "broker",
    title: "Broker or referrer",
    text: "Introduces customers to lenders but doesn't provide the money. Referral activity can itself be regulated.",
    image: "/images/partner-eligibility/role-broker-referrer.webp",
    alt: "A team meeting in a bright office",
  },
  {
    id: "unsure",
    title: "Not sure yet",
    text: "Compare the roles above. The right category depends on whose money is lent and what you do with customers.",
    image: "/images/partner-eligibility/role-not-sure.webp",
    alt: "A truck on an open road",
  },
];

/** Indicative review criteria and evidence to have ready, per role. */
export const criteria: Record<Exclude<RoleId, "unsure">, { criteria: string[]; evidence: string[] }> = {
  dealer: {
    criteria: [
      "Business registration and trading history",
      "Any permission needed to introduce customers to finance in your market",
      "How vehicles are sourced, described and priced",
      "Complaint handling and customer communications",
    ],
    evidence: ["Company registration details", "Proof of trading address", "Finance-introduction permission or licence, if required", "Complaints procedure", "Sample vehicle listing"],
  },
  provider: {
    criteria: [
      "Lending or leasing authorisation in each market you serve",
      "Responsible lending and affordability approach",
      "How credit decisions, disclosures and adverse decisions are communicated",
      "Data protection and security controls",
    ],
    evidence: ["Regulatory authorisation reference", "Credit policy summary", "Standard customer disclosures", "Data protection contact and policy", "Complaints and dispute process"],
  },
  broker: {
    criteria: [
      "Permission for credit broking or referral activity, where required",
      "How you're paid, and how that's disclosed to customers",
      "Which lenders you introduce to, and how customers are matched",
      "Record keeping and complaint handling",
    ],
    evidence: ["Broking or referral permission, if required", "Commission disclosure wording", "Lender panel summary", "Complaints procedure", "Data protection policy"],
  },
};

export const unsureQuestions = [
  "Do you lend your own money, or arrange it from someone else?",
  "Do you sell vehicles, or only introduce customers to finance?",
  "Are you paid by lenders for introductions?",
];

export const steps = ["Learn", "Choose a role", "Review requirements", "Send an inquiry (optional)", "Private review", "Decision", "Contract, if offered"];

export const statuses = [
  { status: "Self-check", meaning: "Your own reading of the criteria on this page. Nothing is sent." },
  { status: "Inquiry received", meaning: "An organization has sent an inquiry and has a reference. Not a review." },
  { status: "Incomplete", meaning: "More information is needed. Not a rejection." },
  { status: "Under review", meaning: "A reviewer is assessing the information." },
  { status: "Accepted for next steps", meaning: "Review passed. No contract or access yet." },
  { status: "Contracted", meaning: "A signed agreement is in place." },
  { status: "Closed", meaning: "The inquiry or relationship has ended." },
];

/** General licensing pointers only — not legal advice. */
export const licensing: Record<RegionName, string> = {
  "United Kingdom": "Consumer credit lending and broking are generally regulated by the Financial Conduct Authority (FCA).",
  "United States": "Lending and brokering often need state-level licences, and federal consumer-protection rules also apply.",
  Canada: "Consumer lending and vehicle dealing are largely regulated at provincial level.",
  Germany: "Lending generally needs authorisation from BaFin; credit intermediaries may need separate registration.",
  France: "Lending generally needs authorisation from the ACPR; credit intermediaries usually need ORIAS registration.",
  India: "Lending is regulated by the Reserve Bank of India; non-bank lenders generally need RBI registration.",
  Australia: "Credit activities generally need an Australian Credit Licence from ASIC, or to act as a credit representative.",
  UAE: "Finance activities are generally regulated by the Central Bank of the UAE.",
};

export const faqs: Faq[] = [
  { q: "Who is this page for?", a: "For organizations exploring possible DriverXtra finance-related partnerships; accepted types and availability must be confirmed by Product." },
  { q: "Does DriverXtra accept dealers, banks or brokers?", a: "Those are the roles being explored. Which types are accepted, and where, hasn't been confirmed yet." },
  { q: "Does completing a checklist mean I qualify?", a: "No. The checklist is a self-check to help you prepare. Nothing is sent, and it isn't a review." },
  { q: "What requirements might be considered?", a: "Choose a role above to see indicative criteria. Final requirements would be set out during a private review." },
  { q: "Can I submit an application here?", a: "No. There's no application or inquiry form on this page yet." },
  { q: "Will my company be verified instantly?", a: "No. Any review would be carried out privately by a reviewer, and could take time." },
  { q: "What documents will I need?", a: "It depends on your role and market. The evidence checklist shows typical items — but don't send any documents yet." },
  { q: "Can my customers get loans through a partnership?", a: "Only if a partnership is agreed and a lender approves each customer. Nothing on this page offers customer finance." },
  { q: "How long will a review take?", a: "There's no fixed timescale. You'd be told what's needed and kept informed during a review." },
  { q: "Are any fees or commissions guaranteed?", a: "No. No commissions, referral payments, rates or deal volumes are offered or implied on this page." },
  { q: "How is business information protected?", a: "Documents would only be requested through a protected, private workflow — never by email or on a public page." },
  { q: "What if I selected the wrong partner category?", a: "Choose another role at any time. If you're unsure, the questions under “Not sure yet” can help." },
  { q: "What if my market is not supported?", a: "Partnerships may not be available in every market. Contact the team to register your interest." },
  { q: "Does partner approval authorize credit checks?", a: "No. Any credit check on a customer needs that customer's own permission, under the rules for that check." },
  { q: "Can a declined organization appeal?", a: "You'd be told why and how to respond. Asking for clarification isn't an accusation or a rejection." },
  { q: "What happens when a license or agreement expires?", a: "The partnership may be paused until it's renewed. Keep your permissions up to date." },
  { q: "Is a “Verified Parts Seller” the same as a finance partner?", a: "No. Verified Parts Seller checks relate to parts sellers, not finance partnerships." },
  { q: "Where can I learn about consumer financing instead?", a: "See Get Pre-Qualified, the APR & Interest Guide and Compare Vehicle Finance." },
];
