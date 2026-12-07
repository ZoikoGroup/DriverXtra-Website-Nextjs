import type { Faq } from "@/components/ui/FaqSection";

export type Process = "dispute" | "appeal" | "payment" | "urgent";
export type SituationId = "order" | "payment" | "listing" | "account" | "verification" | "danger";

export const situations: { id: SituationId; title: string; text: string; process: Process; prepare: string[] }[] = [
  {
    id: "order",
    title: "A problem with an order or item",
    text: "Not as described, not received, wrong part — a dispute between you and the other party.",
    process: "dispute",
    prepare: ["Your order reference", "Photos of the item and packaging", "Messages with the other party"],
  },
  {
    id: "payment",
    title: "A payment or charge problem",
    text: "Your bank or payment provider has its own process. We'll help with order details.",
    process: "payment",
    prepare: ["The charge date and amount", "Your order reference", "Any receipt or confirmation"],
  },
  {
    id: "listing",
    title: "A decision about my listing",
    text: "Removed, limited or labelled by DriverXtra — you can appeal.",
    process: "appeal",
    prepare: ["The decision notice", "Why you think it's wrong", "Evidence such as invoices or photos"],
  },
  {
    id: "account",
    title: "A restriction on my account",
    text: "Limited or suspended by DriverXtra — you can appeal.",
    process: "appeal",
    prepare: ["The decision notice", "Why you think it's wrong", "Anything that's changed since"],
  },
  {
    id: "verification",
    title: "A verification decision",
    text: "Identity, seller or business verification wasn't approved — you can appeal.",
    process: "appeal",
    prepare: ["The decision notice", "Corrected or clearer documents", "Why you think it's wrong"],
  },
  {
    id: "danger",
    title: "Someone is in danger or a part is unsafe",
    text: "Report this immediately — it's handled first.",
    process: "urgent",
    prepare: [],
  },
];

export const disputeSteps = [
  "You submit, with evidence",
  "The other party is told and can respond",
  "You can agree a resolution",
  "If not, a reviewer decides",
  "You can request review of that decision",
];

export const appealSteps = [
  "You receive a decision notice",
  "You appeal with your reasons",
  "Someone not involved reviews it",
  "Decision maintained, changed or sent back",
  "You're told why, and what's next",
];

export const outcomes = ["Refund", "Replacement or repair", "Return the item", "Reverse the decision", "Something else"];

export type CaseItem = {
  ref: string;
  kind: "dispute" | "appeal";
  title: string;
  stage: number;
  status: string;
  updated: string;
};

/** Sample case shown after the demo sign-in. Synthetic. */
export const sampleCase: CaseItem = {
  ref: "DSP-•••312",
  kind: "dispute",
  title: "Order item not as described",
  stage: 1,
  status: "Waiting for the other party to respond",
  updated: "2 days ago",
};

export const otherOptions = [
  { label: "Card payments:", text: "your card issuer may offer a chargeback." },
  { label: "UK:", link: { text: "Citizens Advice — consumer help", href: "https://www.citizensadvice.org.uk/consumer/" } },
  { label: "US:", link: { text: "FTC — report fraud", href: "https://reportfraud.ftc.gov/" } },
];

export const faqs: Faq[] = [
  {
    q: "What's the difference between a dispute and an appeal?",
    a: "A dispute is a disagreement between you and another user, such as a buyer and seller. An appeal asks DriverXtra to review a decision it made, such as removing a listing.",
  },
  { q: "Does submitting a dispute mean I'll get a refund?", a: "No. Submitting starts a review — it doesn't decide the outcome. You'll be told the result and the reasons." },
  { q: "How long will it take?", a: "It depends on the case and how quickly each side responds. You'll see the current stage and any deadlines in your case." },
  {
    q: "Who sees my evidence?",
    a: "The people involved in the case and the reviewer. Personal details that aren't needed may be hidden. Case details are never shown publicly.",
  },
  { q: "Is the appeal reviewer independent?", a: "An appeal is reviewed by someone who wasn't involved in the original decision." },
  {
    q: "Can I still go to my bank or a regulator?",
    a: "Yes. A bank, regulator, ADR body or court may have separate processes. Using this process doesn't replace your statutory rights.",
  },
  {
    q: "What if I miss a deadline?",
    a: "The case may go ahead on the information available. If you had a good reason, tell us — late responses can sometimes still be considered.",
  },
  {
    q: "Is a dispute the same as reporting fraud?",
    a: "No. If you think you've been scammed, use Report Fraud as well — fraud reports are handled separately and urgently.",
  },
];
