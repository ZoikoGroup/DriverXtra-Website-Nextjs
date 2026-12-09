import type { Faq } from "@/components/ui/FaqSection";

export const POLICY_VERSION = "0.3";

export const commitments = [
  { icon: "file", title: "Sourced", text: "Every significant fact has a named source, a date and a record of how it was checked." },
  { icon: "scale", title: "Independent", text: "Advertisers and partners can't change our evaluations, rankings or conclusions." },
  { icon: "flag", title: "Labelled", text: "Sponsored, affiliate and partner content is labelled in words, where you'll see it — not hidden in a footer." },
  { icon: "check", title: "Corrected openly", text: "Material mistakes are corrected with a dated note. We don't quietly change what we said." },
  { icon: "shield", title: "Specialist-reviewed", text: "Finance, insurance, safety-critical repair and fitment content gets a specialist review." },
  { icon: "user", title: "Accountable", text: "A named editor is responsible for every published piece — including anything drafted with AI tools." },
] as const;

export type LabelId = "editorial" | "affiliate" | "sponsored" | "partner";

export const labels: Record<LabelId, { name: string; dot: string; text: string; byline: string; note: string }> = {
  editorial: {
    name: "Editorial",
    dot: "bg-emerald-600",
    text: "text-emerald-700",
    byline: "By [author] · reviewed by [specialist]",
    note: "Written by DriverXtra Insights. No one paid for it, and no advertiser saw it before publishing.",
  },
  affiliate: {
    name: "Contains affiliate links",
    dot: "bg-amber-500",
    text: "text-amber-700",
    byline: "By [author] · reviewed by [specialist]",
    note: "Written by DriverXtra Insights. If you buy through some links, we may earn a commission — it doesn't change what we say or which products we include.",
  },
  sponsored: {
    name: "Sponsored",
    dot: "bg-violet-600",
    text: "text-violet-700",
    byline: "Paid for by [sponsor] · checked by [editor]",
    note: "Paid for by [sponsor]. Our editors checked it for accuracy and labelling, but it isn't independent editorial and doesn't affect our evaluations.",
  },
  partner: {
    name: "Partner content",
    dot: "bg-sky-600",
    text: "text-sky-700",
    byline: "Written with [partner] · edited by [editor]",
    note: "Written with [partner], who supplied information for it. Our evaluations and rankings are separate and the partner can't change them.",
  },
};

export const labelIds = Object.keys(labels) as LabelId[];

export const factChecks = [
  "Every significant claim has a named source, the date range it covers and whether we have the right to use it.",
  "Figures are checked against the source by someone other than the writer before publishing.",
  "Unknown or missing data is shown as unknown — never filled in or rounded to zero.",
  "Words like “verified”, “independent”, “best”, “safe” or “accident-free” need documented evidence for that exact claim.",
  "Regulated and safety-critical topics carry clear “not advice” notices and say what we don't know.",
];

export const independence = [
  { decision: "What to cover", editorial: "Decides", commercial: "Can suggest; can't require" },
  { decision: "Evaluations, scores and rankings", editorial: "Decides", commercial: "No access before publishing; can't change" },
  { decision: "Which sources to trust", editorial: "Decides", commercial: "No role" },
  { decision: "Sponsored content", editorial: "Reviews for accuracy and labelling", commercial: "Commissions; labelled “Sponsored”" },
  { decision: "Corrections", editorial: "Decides and publishes", commercial: "Can report an error like any reader" },
];

export const aiAllow = ["Drafting, summarising and translation support", "Checking for missing sources or inconsistent figures"];

export const aiRequire: { text: string; ok: boolean }[] = [
  { text: "A named editor checks every fact and is accountable", ok: true },
  { text: "Where AI substantially shaped a piece, we say so on it", ok: true },
  { text: "No AI-generated figures, sources, quotes, part numbers or safety instructions", ok: false },
];

export const versions = [
  { version: "0.3", status: "Draft", date: "27 Nov 2026", changed: "Added AI-assisted content rules and specialist review for EV high-voltage topics." },
  { version: "0.2", status: "Draft", date: "6 Nov 2026", changed: "Added the commercial-influence firewall and labels for partner content." },
  { version: "0.1", status: "Draft", date: "2 Oct 2026", changed: "First draft." },
];

export const faqs: Faq[] = [
  { q: "Is this policy in effect?", a: `Not yet. It's a draft (version ${POLICY_VERSION}) awaiting approval, so it has no effective date.` },
  {
    q: "Do advertisers influence your reviews or rankings?",
    a: "No. Advertising and partnership teams have no access to evaluations before publishing and can't change them. They can suggest topics, but can't require coverage.",
  },
  {
    q: "How do I know if something is sponsored?",
    a: "Every piece shows a label in words at the top — Editorial, Contains affiliate links, Sponsored or Partner content. It isn't hidden in a footer or shown only as an icon.",
  },
  {
    q: "Do you use AI to write articles?",
    a: "AI tools can help with drafting, summarising and translation. A named editor checks every fact, and AI never supplies figures, sources, quotes, part numbers or safety instructions.",
  },
  {
    q: "What counts as a material correction?",
    a: "A change to a fact, figure, recommendation or safety statement. These get a dated note explaining what changed. Typos and formatting fixes don't.",
  },
  {
    q: "Who reviews finance or safety content?",
    a: "A specialist with relevant expertise reviews finance, insurance, safety-critical repair and fitment content before it's published.",
  },
  {
    q: "Do you call things “verified” or “best”?",
    a: "Only with documented evidence for that exact claim. Otherwise we describe what was checked and by whom, in plain words.",
  },
  {
    q: "Do the organisations behind the standards you follow approve DriverXtra?",
    a: "No. Following a published standard doesn't mean its authors endorse or certify us, and we don't claim they do.",
  },
];
