export type PartnerTypeFilter =
  | "all"
  | "Lender"
  | "Insurer"
  | "Dealer or retailer"
  | "Parts seller"
  | "Service provider";

export const STANDARD_CATEGORIES = [
  "All standards",
  "Entity",
  "Representatives",
  "Licensing",
  "Identity",
  "Security",
  "Data sharing",
  "Conduct",
  "Sponsored",
  "Consumers",
  "Service levels",
] as const;

export type StandardCategory = (typeof STANDARD_CATEGORIES)[number];

export type StandardItem = {
  id: string;
  category: Exclude<StandardCategory, "All standards">;
  eyebrow: string;
  requirement: string;
  appliesToLabel: string;
  appliesToTypes: Exclude<PartnerTypeFilter, "all">[] | "all";
  why: string;
};

export const STANDARDS_LIST: StandardItem[] = [
  {
    id: "entity",
    category: "Entity",
    eyebrow: "Eligibility and legal entity",
    requirement:
      "Be a registered legal entity in each market you operate in, with a verifiable registered address.",
    appliesToLabel: "all partner types.",
    appliesToTypes: "all",
    why: "Every partner needs a business that can be held accountable.",
  },
  {
    id: "representatives",
    category: "Representatives",
    eyebrow: "Authorized representatives",
    requirement:
      "Name the people who can act for the business, with proof they're authorized (for example a board record or letter of authority).",
    appliesToLabel: "all partner types.",
    appliesToTypes: "all",
    why: "Signing in alone doesn't prove someone can bind the business.",
  },
  {
    id: "licensing-regulated",
    category: "Licensing",
    eyebrow: "Licensing and regulated activity",
    requirement:
      "Hold any authorization the activity needs — named by issuer, activity and how it's checked.",
    appliesToLabel: "Lender, Insurer, Dealer or retailer.",
    appliesToTypes: ["Lender", "Insurer", "Dealer or retailer"],
    why: "Lending, insurance and vehicle dealing are commonly regulated activities.",
  },
  {
    id: "licensing-trade",
    category: "Licensing",
    eyebrow: "Licensing and regulated activity",
    requirement:
      "Hold any trade licence your service or products need, where one exists.",
    appliesToLabel: "Parts seller, Service provider.",
    appliesToTypes: ["Parts seller", "Service provider"],
    why: "Some services (for example transport or refrigerant handling) need specific licences.",
  },
  {
    id: "identity",
    category: "Identity",
    eyebrow: "Identity and ownership",
    requirement:
      "Provide only the ownership and identity details needed to meet a legal requirement, with the reason stated.",
    appliesToLabel: "all partner types.",
    appliesToTypes: "all",
    why: "Collecting the minimum keeps personal data safer.",
  },
  {
    id: "security",
    category: "Security",
    eyebrow: "Security and privacy",
    requirement:
      "Protect any customer data you receive to the level of its risk tier, with named security contacts.",
    appliesToLabel: "all partner types.",
    appliesToTypes: "all",
    why: "Partners may handle personal or financial information.",
  },
  {
    id: "data-sharing",
    category: "Data sharing",
    eyebrow: "Data sharing and subprocessors",
    requirement:
      "Disclose any subprocessors and where data is transferred, before it happens.",
    appliesToLabel: "Lender, Insurer.",
    appliesToTypes: ["Lender", "Insurer"],
    why: "Credit and insurance decisions often involve third-party processors.",
  },
  {
    id: "conduct",
    category: "Conduct",
    eyebrow: "Commercial conduct and conflicts",
    requirement:
      "Disclose conflicts of interest and don't pressure customers. Conduct standards are separate from any paid promotion.",
    appliesToLabel: "all partner types.",
    appliesToTypes: "all",
    why: "Customers need to trust that standards aren't for sale.",
  },
  {
    id: "sponsored",
    category: "Sponsored",
    eyebrow: "Sponsored content",
    requirement:
      "Label any paid placement or material connection clearly, wherever it appears.",
    appliesToLabel: "all partner types.",
    appliesToTypes: "all",
    why: "Paid promotion must never look like an independent recommendation.",
  },
  {
    id: "consumers",
    category: "Consumers",
    eyebrow: "Consumer protection",
    requirement:
      "Show total prices, refund and cancellation terms, and how to complain — before a customer commits.",
    appliesToLabel: "all partner types.",
    appliesToTypes: "all",
    why: "Customers should know the full deal and how to get help.",
  },
  {
    id: "service-levels",
    category: "Service levels",
    eyebrow: "Service levels and incidents",
    requirement:
      "Report security incidents promptly and meet agreed service levels.",
    appliesToLabel: "all partner types.",
    appliesToTypes: "all",
    why: "Expectations here are proposed. Only a signed agreement sets binding service levels.",
  },
];

export const EVIDENCE_ROWS = [
  {
    evidence: "Business registration record",
    owner: "Trust & Safety",
    location: "Restricted evidence store",
    publicVisibility: "Business name and status only",
  },
  {
    evidence: "Representative authority",
    owner: "Trust & Safety",
    location: "Restricted evidence store",
    publicVisibility: "No",
  },
  {
    evidence: "Licence or authorization",
    owner: "Compliance",
    location: "Restricted evidence store",
    publicVisibility: "Licence type and check date, if approved",
  },
  {
    evidence: "Security questionnaire",
    owner: "Security",
    location: "Restricted security system",
    publicVisibility: "No",
  },
  {
    evidence: "Signed agreement",
    owner: "Legal",
    location: "Contract system",
    publicVisibility: "No",
  },
];

export const ASSESSMENT_STEPS = [
  {
    step: 1,
    title: "Receipt",
    description: "We've got it — not a decision.",
  },
  {
    step: 2,
    title: "Validation",
    description: "Evidence checked with its source.",
  },
  {
    step: 3,
    title: "Review",
    description: "An independent reviewer assesses it.",
  },
  {
    step: 4,
    title: "Contract",
    description: "Signed by authorized people.",
  },
  {
    step: 5,
    title: "Activation",
    description: "Approved scope goes live.",
  },
];

export const RENEWAL_CARDS = [
  {
    icon: "clock" as const,
    title: "Renewal",
    text: "Evidence is rechecked on a schedule, and when a licence or agreement changes.",
  },
  {
    icon: "alert" as const,
    title: "Expiry",
    text: "When evidence lapses, the related partner status and any badge are removed straight away.",
  },
  {
    icon: "lock" as const,
    title: "Suspension",
    text: "Serious concerns can pause routing and badges while they're investigated. Records are preserved securely.",
  },
];

export const PARTNER_STANDARDS_FAQS = [
  {
    q: "What are Partner Standards?",
    a: "Proposed rules explaining obligations by partner type, activity and market. They are not proof of certification or acceptance.",
  },
  {
    q: "Does reading this page make me an approved partner?",
    a: "No. Reviewing Partner Standards is informational only and does not grant approval, authorization, or partner status.",
  },
  {
    q: "Do the same rules apply to every company?",
    a: "Baseline standards such as entity registration, authorized representatives, security, and consumer protection apply to all partner types, while licensing and subprocessor rules depend on your activity and market.",
  },
  {
    q: "Is there a live application?",
    a: "No. There is no approved self-serve application form on this page yet. Use the general partnerships contact without sending documents.",
  },
  {
    q: "Which documents will be requested?",
    a: "Only the evidence required for your partner type and market—such as business registration, representative authority, applicable licences, security questionnaires, and a signed agreement.",
  },
  {
    q: "Does a company registration prove licensing?",
    a: "No. A company registration only identifies the legal entity; regulated activities such as lending, insurance, or vehicle dealing require separate regulatory authorization.",
  },
  {
    q: "Does insurance paperwork guarantee claims coverage?",
    a: "No. Policy terms, exclusions, and claim decisions remain governed by the insurer's policy wording and procedures.",
  },
  {
    q: "Is a Partner Standards badge a quality guarantee?",
    a: "No. Any partner badge only reflects that required evidence was checked at a specific date and remains valid, not an endorsement or quality guarantee.",
  },
  {
    q: "Can a partner purchase higher trust status?",
    a: "No. Conduct and verification standards are strictly separate from any paid placement or sponsored content.",
  },
  {
    q: "When should a commercial relationship be disclosed?",
    a: "Any paid placement, sponsorship, or material connection must be clearly labelled wherever it appears before a customer interacts with it.",
  },
  {
    q: "What happens after a document upload?",
    a: "Submissions follow five separate steps: Receipt, Validation against the source, independent Review, Contract signing, and Activation.",
  },
  {
    q: "Can we use DriverXtra APIs after a review?",
    a: "API and sandbox access are conditional on completing all checks, security review, and signing the governing agreement.",
  },
  {
    q: "Can we operate in another country after approval?",
    a: "No. Approval is scoped to the specific markets, entities, and activities that were verified and contracted.",
  },
  {
    q: "How do standards change?",
    a: "Standards are reviewed periodically to reflect regulatory updates, market requirements, and security practices, with renewals scheduled accordingly.",
  },
  {
    q: "What if evidence expires?",
    a: "When required evidence lapses or is not renewed, the related partner status and any associated badge are removed immediately.",
  },
  {
    q: "Can a partner dispute a decision?",
    a: "Yes. Decisions can be appealed to an independent reviewer who was not involved in the original assessment.",
  },
  {
    q: "Who can see our compliance materials?",
    a: "Evidence is stored in restricted internal systems with access limited to authorized Trust & Safety, Compliance, Security, and Legal teams—never on public pages.",
  },
  {
    q: "Who should I contact about a concern?",
    a: "Use the Report a concern option on this page to notify us without including unnecessary customer personal data.",
  },
];
