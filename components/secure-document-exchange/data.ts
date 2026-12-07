import type { Faq } from "@/components/ui/FaqSection";

export const steps = [
  { title: "Upload", text: "Inside your transaction" },
  { title: "Check", text: "File type and known threats" },
  { title: "Review", text: "Redact personal details if needed" },
  { title: "Share", text: "One person, one purpose, one time limit" },
  { title: "Expire", text: "Access ends — or revoke it sooner" },
];

export type DocTypeId = "registration" | "service" | "inspection" | "invoice" | "identity";

export const documents: { id: DocTypeId; name: string; supported: boolean; note: string; redactionRequired?: boolean }[] = [
  {
    id: "registration",
    name: "Vehicle registration document (V5C / title)",
    supported: true,
    note: "A redacted copy is required — hide addresses and reference numbers.",
    redactionRequired: true,
  },
  { id: "service", name: "Service history", supported: true, note: "Hide anything personal you don't need to share." },
  { id: "inspection", name: "Inspection report", supported: true, note: "Hide anything personal you don't need to share." },
  { id: "invoice", name: "Invoice or receipt", supported: true, note: "Hide anything personal you don't need to share." },
  { id: "identity", name: "Identity document", supported: false, note: "Identity checks happen separately through Identity Verified." },
];

export const purposes = ["Confirm ownership before purchase", "Review service history", "Review an inspection", "Confirm payment or price"];

export const expiries = [
  { value: 1, label: "24 hours" },
  { value: 3, label: "3 days" },
  { value: 7, label: "7 days" },
];

export const acceptedTypes = ["application/pdf", "image/jpeg", "image/png"];
export const maxBytes = 10 * 1024 * 1024;

export const does = [
  "Check file type and scan for known threats before sharing",
  "Limit access to one chosen participant, purpose and time",
  "Record who accessed what, and when",
  "Notify without attaching the document",
];

export const doesnt = [
  "Prove a document is genuine or legally sufficient",
  "Stop someone photographing their screen",
  "Delete copies already downloaded",
  "Make redaction perfect — always review the result",
];

export const related = ["Document Upload Guidance", "Vehicle History", "Seller Safety", "Buyer Safety", "Report Fraud", "Disputes & Appeals"];

export const faqs: Faq[] = [
  { q: "Who can see a document I share?", a: "Only the transaction participant you choose, for the version, purpose and time you set." },
  {
    q: "Is it completely secure?",
    a: "No system is completely secure. Files are checked before sharing and access is limited and recorded, but a recipient could still photograph their screen.",
  },
  { q: "Can I take access back?", a: "Yes. You can revoke access at any time before it expires. Copies already downloaded can't be deleted." },
  {
    q: "Does viewing a document prove it's genuine?",
    a: "No. Exchange limits who sees a document and when — it doesn't confirm a document is authentic or legally sufficient.",
  },
  {
    q: "Why can't I share an identity document here?",
    a: "Identity documents carry more risk if exposed. Identity checks happen separately through Identity Verified, and the documents are never passed to the other party.",
  },
  {
    q: "Why does a logbook need redacting?",
    a: "A registration document can show your address and reference numbers that could be misused. The buyer only needs to see that the details match the vehicle.",
  },
  { q: "Will the email include the document?", a: "No. Notifications say a document is waiting; the recipient opens it inside the transaction." },
  {
    q: "What if I shared with the wrong person?",
    a: "Revoke access straight away. Access is limited to transaction participants, and if you think a document has been misused, report it.",
  },
];
