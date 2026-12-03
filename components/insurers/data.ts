export type RoleItem = {
  icon: "shield" | "user" | "building";
  title: string;
  text: string;
};

export const ROLES: RoleItem[] = [
  {
    icon: "shield",
    title: "Underwriter",
    text: "The insurer carries the risk, sets the policy wording and pays valid claims.",
  },
  {
    icon: "user",
    title: "Producer or intermediary",
    text: "A broker or agent arranges cover. They may give advice or collect premium only if authorized to.",
  },
  {
    icon: "building",
    title: "Marketplace",
    text: "A platform can show information. Comparing, advising or collecting premium are separate permissions — DriverXtra's aren't confirmed.",
  },
];

export const AUTH_RECORDED_ITEMS = [
  "Registered legal name, exactly as on the regulator's record",
  "Licence or authorization number, and the regulator",
  "Authorized insurance classes",
  "The date it was checked",
];

export const PRODUCT_FACTS = [
  { term: "Insurer", value: "[Insurer legal name]" },
  { term: "Policy form", value: "[Form reference]" },
  { term: "Excess", value: "Compulsory and voluntary, shown separately" },
  { term: "Key exclusions", value: "Listed in full — comprehensive isn't “all risks”" },
  { term: "Content owner", value: "[Signed owner]" },
  { term: "Revision", value: "[Revision date]" },
];

export const QUOTE_LIFECYCLE_STEPS = [
  {
    step: "Request",
    description: "A customer asks for a price. Nothing is promised.",
  },
  {
    step: "Indication",
    description: "A rough price with stated assumptions. Not an offer.",
  },
  {
    step: "Quote",
    description: "A formal offer from the insurer, with an expiry time.",
  },
  {
    step: "Bind",
    description: "Cover starts — only by someone authorized to bind.",
  },
];

export const DO_NOT_SEND_ITEMS = [
  "Licences or authorization documents by email",
  "Customer personal data of any kind",
  "Confidential contracts or rate files",
];

export const READINESS_CHECKS = [
  "We're authorized for vehicle insurance in the market, and can show the record",
  "We know which of our people can sign agreements",
  "We can explain who may sell, advise or collect premium",
  "We have a complaints process for customers",
  "We can exchange data only through approved secure channels",
];

export const REGISTER_INFO: Record<string, { title: string; body: string }> = {
  uk: {
    title: "United Kingdom",
    body: "Check the Financial Conduct Authority (FCA) Financial Services Register and Prudential Regulation Authority (PRA) records for firm reference numbers, permissions, and appointed representatives.",
  },
  us: {
    title: "United States",
    body: "Check the relevant State Department of Insurance and the National Association of Insurance Commissioners (NAIC) Consumer Insurance Search for company and producer licensing.",
  },
};

export type InsurerFaqItem = {
  q: string;
  a: string;
};

export const INSURER_FAQS: InsurerFaqItem[] = [
  {
    q: "What is the Insurers page for?",
    a: "It explains possible insurer partnership requirements; an operating programme is not confirmed by the navigation screenshot.",
  },
  {
    q: "Does DriverXtra currently partner with insurers?",
    a: "No operating insurer partnership programme is confirmed as live. Any future arrangement would require signed agreements, verified regulatory authorization, and completed security checks.",
  },
  {
    q: "Can an insurance broker apply as an insurer?",
    a: "No. An underwriter (insurer) carries the risk and pays valid claims, while a broker or intermediary arranges cover. Each role has its own authorization and would be checked separately.",
  },
  {
    q: "What proves a company can write motor insurance?",
    a: "Official regulator records showing the entity's registered legal name, licence or authorization number, the regulating authority, and the specific motor insurance classes it is authorized to underwrite.",
  },
  {
    q: "Is company registration enough?",
    a: "No. A company registration alone never shows that a business can carry insurance risk or conduct regulated insurance activity.",
  },
  {
    q: "Can an MGA bind insurance?",
    a: "Only where the managing general agent (MGA) holds documented delegated binding authority from an authorized underwriter and holds the required regulatory permissions in the relevant market.",
  },
  {
    q: "Are quotes available immediately?",
    a: "No. Quotes are not live on this page, and any future quote flow would follow the Request, Indication, Quote, and Bind lifecycle with clear timestamps and ownership.",
  },
  {
    q: "Does a published premium guarantee coverage?",
    a: "No. A price illustration or indication is not a binding offer. Cover only starts at the Bind step when issued by an entity authorized to bind.",
  },
  {
    q: "Who determines insurance price?",
    a: "The underwriting insurer sets pricing, terms, and policy wording. A marketplace platform does not underwrite risk or set insurance rates.",
  },
  {
    q: "Who handles claims?",
    a: "The insurer handles claims and complaints under its own procedures. DriverXtra makes no universal claims-resolution promise.",
  },
  {
    q: "Does “partner” mean “licensed”?",
    a: "No. Calling an organization a partner never substitutes for active regulatory authorization. A partner label would only appear with current verified evidence.",
  },
  {
    q: "Can DriverXtra collect a premium?",
    a: "Collecting premium requires specific regulatory permission. DriverXtra's permissions for comparing, advising, or collecting premium are not confirmed.",
  },
  {
    q: "What data may be shared?",
    a: "A customer's details would only go to an insurer after they have agreed, with a clear record of what was shared, with whom, and why.",
  },
  {
    q: "Can a partner withdraw information?",
    a: "Yes. Product details require a signed content owner and revision date, and information or badges are removed when a licence, agreement, or product lapses.",
  },
  {
    q: "How are policy exclusions disclosed?",
    a: "Key exclusions and compulsory versus voluntary excess must be listed clearly alongside product details so comprehensive cover is never presented as “all risks”.",
  },
  {
    q: "Is a paid insurer placement a recommendation?",
    a: "No. Any commercial placement or sponsorship would be disclosed separately and never constitutes advice or a personal recommendation.",
  },
  {
    q: "What if an insurer loses its authorization?",
    a: "Routing and partner badges are suspended first, and records are retained securely while regulatory status is verified.",
  },
  {
    q: "How do complaints and appeals work?",
    a: "Policyholder complaints are handled by the insurer under its regulatory complaints procedure. Partnership application declines include reasons and a correction or appeal route.",
  },
];
