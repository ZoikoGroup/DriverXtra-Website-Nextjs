import { FileCheck, Info, Lock, type LucideIcon } from "lucide-react";
import type { Faq } from "@/components/ui/FaqSection";

export const comparison = [
  { row: "When it's typically used", soft: "Early on, to explore whether lenders may consider you", hard: "When you formally apply for credit" },
  { row: "Who can see it on your file", soft: "Usually only you", hard: "Usually other lenders too" },
  { row: "Effect on credit scores", soft: "Typically none, depending on the bureau and market", hard: "Can have a small, temporary effect" },
  { row: "Does it mean approval?", soft: "No", hard: "No — the lender still decides" },
  { row: "Your permission", soft: "Asked for clearly before it happens", hard: "Asked for again before any application" },
];

export const stages: { title: string; text: string; icon: LucideIcon; details: string[] }[] = [
  {
    title: "Learn",
    text: "Read what a soft check is, who would run it and why. That's this page.",
    icon: Info,
    details: ["No details are asked for on this page.", "Opening or reading it doesn't check your credit.", "You can leave at any point."],
  },
  {
    title: "Review and agree",
    text: "On a private screen, see who will check, what they'll see and why, then choose to agree — or not.",
    icon: FileCheck,
    details: ["The provider and the organisation asking are named first.", "Agreeing is a separate, unticked choice.", "Marketing permission is separate and optional."],
  },
  {
    title: "Private result",
    text: "See a result only you can view, with its date and what it does and doesn't mean.",
    icon: Lock,
    details: ["The result shows the date it was produced.", "It isn't an approval, a rate or finance terms.", "Applying for a loan is a separate step with its own hard check."],
  },
];

export type ResultTone = "green" | "grey" | "amber";
export const results: { title: string; text: string; tone: ResultTone; next: string }[] = [
  {
    title: "Likely match",
    text: "Based on the information checked, one or more lenders may consider an application. This isn't an approval or a rate offer.",
    tone: "green",
    next: "Compare options before applying. A full application still involves a hard check and a lender decision.",
  },
  {
    title: "Not enough information",
    text: "The check couldn't find enough to say either way. It isn't a rejection.",
    tone: "grey",
    next: "Check your credit file is up to date with the credit reference agencies, then try again later.",
  },
  {
    title: "Identity needs review",
    text: "Some details didn't match. You can correct them safely and try again, within limits.",
    tone: "amber",
    next: "Check your name, address history and date of birth match your records, then retry on the private screen.",
  },
  {
    title: "Technical problem",
    text: "The check didn't complete. Nothing is assumed — you can try again later.",
    tone: "grey",
    next: "Wait a little and try again. Nothing was recorded against you.",
  },
];

export const toneStyles: Record<ResultTone, { dot: string; text: string; panel: string }> = {
  green: { dot: "bg-emerald-600", text: "text-emerald-700", panel: "bg-emerald-50 text-emerald-900" },
  grey: { dot: "border border-slate-400 bg-white", text: "text-slate-600", panel: "bg-slate-50 text-slate-700" },
  amber: { dot: "bg-amber-600", text: "text-amber-700", panel: "bg-amber-50 text-amber-900" },
};

export const choices = ["Agreeing to a check is a separate, unticked choice.", "Marketing permission is separate and optional.", "You're told how long data is kept before you agree."];

export const otherWays = ["Get Pre-Qualified", "APR & Interest Guide", "Deposit / Down Payment", "Help Center", "Contact DriverXtra"];

export const creditLinks = [
  { label: "MoneyHelper: your credit file", href: "https://www.moneyhelper.org.uk/en/everyday-money/credit/how-to-improve-your-credit-score" },
  { label: "ICO: credit", href: "https://ico.org.uk/for-the-public/credit/" },
];

export const faqs: Faq[] = [
  { q: "What is a soft credit check?", a: "A kind of credit-report inquiry generally used for screening or review that ordinarily does not affect credit scores; actual use and classification depend on the provider and market." },
  { q: "How does it differ from a hard inquiry?", a: "A hard inquiry happens when you formally apply for credit and is usually visible to other lenders. A soft check is usually visible only to you." },
  { q: "Does opening this page check my credit?", a: "No. This page is information only and doesn't ask for any personal details." },
  { q: "Can I run a soft check everywhere?", a: "No. Soft checks are offered only where permitted and where a provider is available in your market." },
  { q: "Will my credit score always be unchanged?", a: "Typically, yes, but treatment depends on the credit bureau and market. You'll be told before you agree." },
  { q: "Is a soft check the same as approval?", a: "No. A lender only decides after a full application, which usually involves a hard check." },
  { q: "Will I receive an interest rate?", a: "Not from a soft check result. Any rate comes from a lender after you apply." },
  { q: "Who sees my credit information?", a: "The credit-check provider and the organisation asking for the check, both named before you agree. The result is shown only to you." },
  { q: "Do I have to consent?", a: "Yes. Nothing happens unless you choose to agree on the private screen. You can say no." },
  { q: "Is marketing consent required?", a: "No. Marketing permission is a separate, optional choice and doesn't affect the check." },
  { q: "What information is collected?", a: "Typically identity details such as name, address history and date of birth — only on a private, secure screen." },
  { q: "What if I cannot verify my identity?", a: "You'll see “Identity needs review”. You can correct your details and try again, within limits." },
  { q: "What if a provider is unavailable?", a: "You'll see a technical problem result. Nothing is assumed, and you can try again later." },
  { q: "Can I cancel a request?", a: "You can stop before you agree. After you agree, the provider explains what can be withdrawn and how." },
  { q: "Does an expired preliminary result still count?", a: "No. Results are dated and expire. Run a new check if you need an up-to-date indication." },
  { q: "What happens when I apply for a vehicle loan?", a: "The lender asks for permission again and usually runs a hard check before making a decision." },
  { q: "How can I correct credit-report information?", a: "Contact the credit reference agency that holds the record and ask them to correct it. MoneyHelper and the ICO explain how." },
  { q: "Does this page provide legal or lending advice?", a: "No. It's general information. For advice, speak to a qualified adviser." },
];
