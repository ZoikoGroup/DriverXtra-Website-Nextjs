import type { Faq } from "@/components/ui/FaqSection";

export type ProblemId = "slow" | "unreadable" | "mismatch" | "no-camera" | "sign-in" | "misuse" | "disagree";

/** case = open an identity support case here; signin = handled by account recovery; urgent = possible identity misuse. */
export type ProblemKind = "case" | "signin" | "urgent";

export const problems: { id: ProblemId; title: string; kind: ProblemKind; heading: string; text: string; tips: string[] }[] = [
  {
    id: "slow",
    title: "My verification is taking a long time",
    kind: "case",
    heading: "Most checks finish quickly, but some need a manual review",
    text: "Manual reviews can take longer, especially for documents from some regions. You don't need to resubmit — doing so can restart the queue.",
    tips: ["Check the status shown in your account first", "If it's been more than 3 working days, open a case", "Don't send the same document again unless you're asked to"],
  },
  {
    id: "unreadable",
    title: "My document couldn't be read",
    kind: "case",
    heading: "Usually a photo problem — try again before opening a case",
    text: "Glare, blur and cut-off corners are the most common reasons a document can't be read.",
    tips: ["All four corners visible, on a dark surface", "No glare — turn off the flash, avoid direct light", "The text is sharp when you zoom in"],
  },
  {
    id: "mismatch",
    title: "My details don't match",
    kind: "case",
    heading: "The name or date of birth on your account must match your document",
    text: "Common causes are a recent name change, a missing middle name or a typo on your profile. Support can't change the details on your document.",
    tips: ["Compare your profile with your document, character by character", "Correct any typo in your profile, then try again", "Changed your name? Open a case and say so — we'll tell you what we can accept"],
  },
  {
    id: "no-camera",
    title: "I can't use a camera or need another way",
    kind: "case",
    heading: "You can upload a file, or ask about assisted options",
    text: "Upload a clear photo or scan instead of using the camera. If neither works for you, open a case and ask about assisted methods — availability depends on your region.",
    tips: ["Uploads accept JPG, PNG or PDF", "Tell us what you need — you don't have to explain why", "Accessibility adjustments never cost extra"],
  },
  {
    id: "sign-in",
    title: "I can't sign in to my account",
    kind: "signin",
    heading: "Sign-in problems are handled by secure account recovery",
    text: "Identity support can't restore account access, and a photo ID never resets your password or sign-in method.",
    tips: [],
  },
  {
    id: "misuse",
    title: "Someone may be using my identity",
    kind: "urgent",
    heading: "Act now",
    text: "Secure your own accounts first, then tell us. We'll review any DriverXtra account that may be using your details. Don't send a copy of your ID unless a reviewer asks for it through your case.",
    tips: ["Change your email password and turn on two-step sign-in", "Note any listings, messages or payments you don't recognise", "Report it to your local police or fraud authority if money was taken"],
  },
  {
    id: "disagree",
    title: "I disagree with a verification decision",
    kind: "case",
    heading: "You can ask for the decision to be reviewed",
    text: "A different reviewer looks at it again. Tell us what you think was missed and add anything new — a review can confirm, change or reverse the decision.",
    tips: ["Say which decision and when you got it", "Explain what you think was missed", "Add new evidence only if you have it"],
  },
];

export const ways = [
  { icon: "camera", title: "Camera", text: "Take a photo when you choose to. The camera never turns on by itself." },
  { icon: "upload", title: "Upload", text: "A clear photo or scan from your device — JPG, PNG or PDF." },
  { icon: "assist", title: "Assisted method", text: "If you can't use either, ask about assisted options. Availability depends on your region." },
] as const;

export const photoTips = ["All four corners visible, on a dark surface", "No glare — turn off the flash, avoid direct light", "The text is sharp when you zoom in"];

export const acceptedTypes = ["image/jpeg", "image/png", "application/pdf"];
export const maxBytes = 10 * 1024 * 1024;

export type CaseStage = 0 | 1 | 2 | 3;
export const caseStages = ["Received", "In review", "Waiting for you", "Resolved"];

export const faqs: Faq[] = [
  {
    q: "Can identity support restore access to my account?",
    a: "No. Account access is handled separately through secure recovery. A photo ID never resets a password or sign-in method.",
  },
  {
    q: "Why was my document rejected?",
    a: "Usually because it couldn't be read — glare, blur or cut-off corners — or because it had expired. The message you received says which, and what to try next.",
  },
  { q: "How long does review take?", a: "Most automated checks take a few minutes. Manual reviews usually take 1–3 working days, and can take longer at busy times." },
  {
    q: "Can I email my ID to support?",
    a: "No — please don't. Email isn't secure enough for identity documents. Only upload documents inside your support case, and only when you're asked.",
  },
  { q: "What if I can't use a camera?", a: "You can upload a photo or scan instead. If neither works, ask about assisted options in your case — availability depends on your region." },
  {
    q: "Will support tell me why the details don't match?",
    a: "We'll tell you which detail didn't match, such as your name or date of birth. For security, we won't show you data from the document check itself.",
  },
  { q: "Can I challenge a decision?", a: "Yes. Choose “I disagree with a verification decision” and open a case. A different reviewer looks at it again." },
  {
    q: "I think someone used my identity — what do I do?",
    a: "Secure your own email and accounts, then open a case marked as possible identity misuse. If money was taken, report it to your local police or fraud authority too.",
  },
];
