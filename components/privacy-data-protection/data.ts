import type { Faq } from "@/components/ui/FaqSection";

export const dataUses = [
  { area: "Account", data: "Name, email, sign-in details", why: "Running your account and keeping it secure", kept: "While your account is open, then [period to be confirmed]" },
  { area: "Listings and messages", data: "Vehicle details, photos, messages", why: "Showing listings and letting buyers and sellers talk", kept: "[Period to be confirmed]" },
  { area: "Orders and payments", data: "Order details, masked payment references", why: "Completing orders, refunds and legal records", kept: "As required by tax and consumer law" },
  { area: "Verification", data: "Identity or business evidence", why: "Checks you choose to start", kept: "[Period to be confirmed]" },
  { area: "Safety", data: "Reports, device and sign-in signals", why: "Preventing fraud and keeping people safe", kept: "[Period to be confirmed]" },
  { area: "Optional analytics and marketing", data: "Usage events, preferences", why: "Only if you choose — never needed to use DriverXtra", kept: "Until you withdraw" },
];

export type RightId = "access" | "correct" | "delete" | "restrict" | "portability" | "object" | "opt-out" | "withdraw";

export const rightLabels: Record<RightId, { label: string; text: string }> = {
  access: { label: "See your data", text: "Get a copy of the personal data we hold about you." },
  correct: { label: "Correct it", text: "Fix anything that's wrong or incomplete." },
  delete: { label: "Delete it", text: "Ask us to erase data we no longer need — some records must be kept by law." },
  restrict: { label: "Limit its use", text: "Pause how we use your data while a concern is checked." },
  portability: { label: "Take it with you", text: "Get data you gave us in a reusable format." },
  object: { label: "Object", text: "Object to uses based on our legitimate interests, including profiling." },
  "opt-out": { label: "Opt out of sale or sharing", text: "Stop your data being sold or shared for targeted advertising." },
  withdraw: { label: "Withdraw consent", text: "Turn off anything you agreed to, such as marketing or analytics." },
};

export type Jurisdiction = { id: string; label: string; law: string; rights: RightId[]; response: string; authority: { name: string; href: string } | null; note?: string };

export const jurisdictions: Jurisdiction[] = [
  {
    id: "GB",
    label: "United Kingdom",
    law: "UK GDPR and the Data Protection Act 2018",
    rights: ["access", "correct", "delete", "restrict", "portability", "object", "withdraw"],
    response: "1 month, extendable by 2 months for complex requests",
    authority: { name: "Information Commissioner's Office (ICO)", href: "https://ico.org.uk/make-a-complaint/" },
  },
  {
    id: "DE",
    label: "Germany",
    law: "EU GDPR",
    rights: ["access", "correct", "delete", "restrict", "portability", "object", "withdraw"],
    response: "1 month, extendable by 2 months for complex requests",
    authority: { name: "your federal state's data protection authority", href: "https://www.bfdi.bund.de/" },
  },
  {
    id: "FR",
    label: "France",
    law: "EU GDPR",
    rights: ["access", "correct", "delete", "restrict", "portability", "object", "withdraw"],
    response: "1 month, extendable by 2 months for complex requests",
    authority: { name: "CNIL", href: "https://www.cnil.fr/" },
  },
  {
    id: "US",
    label: "United States",
    law: "State privacy laws, such as California's CCPA",
    rights: ["access", "correct", "delete", "opt-out", "withdraw"],
    response: "45 days in most states, extendable once",
    authority: null,
    note: "Rights depend on your state. Where your state has no privacy law, we'll still answer access and deletion requests where we can.",
  },
  {
    id: "CA",
    label: "Canada",
    law: "PIPEDA and provincial laws",
    rights: ["access", "correct", "withdraw"],
    response: "30 days, extendable in some cases",
    authority: { name: "Office of the Privacy Commissioner of Canada", href: "https://www.priv.gc.ca/" },
  },
  {
    id: "IN",
    label: "India",
    law: "Digital Personal Data Protection Act 2023",
    rights: ["access", "correct", "delete", "withdraw"],
    response: "Within the time set by the rules, once in force",
    authority: null,
    note: "Some parts of the Act are still coming into force.",
  },
  {
    id: "AU",
    label: "Australia",
    law: "Privacy Act 1988",
    rights: ["access", "correct", "withdraw"],
    response: "30 days",
    authority: { name: "Office of the Australian Information Commissioner (OAIC)", href: "https://www.oaic.gov.au/" },
  },
  {
    id: "AE",
    label: "UAE",
    law: "Federal Decree-Law No. 45 of 2021 (PDPL)",
    rights: ["access", "correct", "delete", "restrict", "object", "withdraw"],
    response: "Within the time set by the implementing regulations",
    authority: null,
  },
  {
    id: "other",
    label: "Somewhere else",
    law: "Local law, where it applies",
    rights: ["access", "correct", "delete", "withdraw"],
    response: "We aim to reply within 30 days",
    authority: null,
    note: "We'll tell you which rights apply once we know where you live.",
  },
];

export const concernTypes = ["I think my data was exposed", "Someone is misusing personal information", "Something else"];

export const faqs: Faq[] = [
  { q: "Is DriverXtra “GDPR compliant”?", a: "We don't use badges like that. This page explains what we'd process and why, and how to use your rights where they apply." },
  {
    q: "Will deleting my account erase everything?",
    a: "Most of it. Some records — such as orders, payments and safety reports — must be kept for a set time by law, and we'll tell you which.",
  },
  { q: "Do I have to accept optional cookies?", a: "No. Optional analytics and advertising cookies are off until you choose, and the site works without them." },
  {
    q: "Can someone request my data by knowing my email?",
    a: "No. Requests are made from your signed-in account, or we verify your identity first. Knowing an email address isn't enough.",
  },
  { q: "How long will a request take?", a: "It depends on where you live — choose your location under “Use your privacy rights” to see the time that applies." },
  {
    q: "Can a seller get my data through a privacy request?",
    a: "No. A privacy request only covers your own data. Other people's information is removed or withheld.",
  },
  {
    q: "I think my data was exposed — what do I do?",
    a: "Change your password, check your sign-in activity in Account Security, then report it using “Report a privacy concern” on this page.",
  },
  {
    q: "Who is responsible for my data?",
    a: "DriverXtra is responsible for the data it processes for the marketplace. Sellers, payment providers and carriers are responsible for data they process for their own purposes.",
  },
];
