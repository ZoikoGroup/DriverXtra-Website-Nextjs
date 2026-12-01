import type { LucideIcon } from "lucide-react";
import { BadgeCheck, Building2, FileText, Layers, ShieldCheck, UserRound, Wrench } from "lucide-react";
import type { Faq } from "@/components/ui/FaqSection";
import type { StatusTone } from "@/components/ui/StatusDot";

export const img = (file: string) => `/images/provider-verification/${file}`;

export const steps = [
  "Provider applies for named services and areas",
  "Evidence is shared through a secure channel",
  "A reviewer checks each item with its source",
  "A separate approval decides",
  "Only approved services are shown publicly",
  "Checks are renewed — or removed when they lapse",
];

export const subjects: { title: string; text: string; icon: LucideIcon; image: string; alt: string }[] = [
  {
    title: "The organization",
    text: "The business itself — its identity and registration.",
    icon: Building2,
    image: img("organization-grey-coupe.webp"),
    alt: "A grey sports coupe parked outdoors at dusk",
  },
  {
    title: "The person applying",
    text: "That they're authorized to act for the organization.",
    icon: UserRound,
    image: img("person-team-briefing.webp"),
    alt: "A person presenting to a small team in an office",
  },
  {
    title: "The services and areas",
    text: "Each service and market is approved separately. Verified for one doesn't mean verified for all.",
    icon: Layers,
    image: img("services-workshop-at-night.webp"),
    alt: "A dimly lit workshop with a car's tail lights glowing",
  },
];

export const checks: { check: string; confirms: string; source: string; icon: LucideIcon }[] = [
  {
    check: "Business identity",
    confirms: "That the organization exists and the person applying can act for it.",
    source: "Checked against an official business register, where available.",
    icon: UserRound,
  },
  {
    check: "Business registration",
    confirms: "Registration or trading status in the market.",
    source: "Checked with the issuing register.",
    icon: FileText,
  },
  {
    check: "Licence or permit",
    confirms: "A licence the service needs in that market, if any.",
    source: "Checked with the issuing authority, where one exists.",
    icon: BadgeCheck,
  },
  {
    check: "Insurance",
    confirms: "That relevant business insurance is in force for the period shown.",
    source: "Checked with the insurer or a certificate, with dates.",
    icon: ShieldCheck,
  },
  {
    check: "Specialist credentials",
    confirms: "For example high-voltage EV training or refrigerant handling.",
    source: "Checked with the training or certification body, where possible.",
    icon: Wrench,
  },
];

export const statuses: { status: string; meaning: string; shown: string; tone: StatusTone }[] = [
  { status: "Submitted", meaning: "Received — not a passed check, and nothing is published.", shown: "No", tone: "muted" },
  { status: "More information needed", meaning: "A reviewer has asked for a specific item through the secure channel.", shown: "No", tone: "muted" },
  { status: "In review", meaning: "A reviewer is checking sources against the services applied for.", shown: "No", tone: "muted" },
  { status: "Checks complete — awaiting decision", meaning: "No public badge until a separate approval and release.", shown: "No", tone: "muted" },
  {
    status: "Verified for named services",
    meaning: "Shown publicly only for the approved services, markets and dates.",
    shown: "Yes, for named services only",
    tone: "green",
  },
  { status: "Not approved", meaning: "Criteria weren't met. A private explanation and next steps are given.", shown: "No", tone: "muted" },
  { status: "Expired", meaning: "A check lapsed. Public verification is removed immediately.", shown: "No", tone: "muted" },
  { status: "Withdrawn", meaning: "Public verification is removed. Details stay private.", shown: "No", tone: "muted" },
];

export const faqs: Faq[] = [
  {
    q: "What does Provider Verification mean?",
    a: "It would mean specified, current checks were completed for a named provider, service and market under a documented policy; not a warranty of performance.",
  },
  {
    q: "Does verification mean a service provider is safe?",
    a: "No. It confirms specific facts — such as registration or insurance — at the time they were checked. It doesn't assess the quality or safety of any individual job.",
  },
  {
    q: "Does verifying a business confirm every employee?",
    a: "No. Checks cover the organization and the person applying for it. Individual staff aren't verified unless a specialist credential is shown as checked for them.",
  },
  {
    q: "Does verification confirm licensing?",
    a: "Only where a licence is listed as checked for that service and market. Some services don't need a licence, and some licences can't be confirmed with an issuing authority.",
  },
  {
    q: "Does verification guarantee insurance coverage?",
    a: "No. It confirms that relevant insurance was in force for the dates shown. It doesn't confirm what the policy covers in your situation, or that a claim would be paid.",
  },
  {
    q: "How does verification differ from user reviews?",
    a: "Verification checks documents against their sources. Reviews describe customers' experiences. One doesn't replace the other.",
  },
  {
    q: "Can a provider apply to be verified here?",
    a: "Not yet. The secure provider portal isn't available. Service providers can register interest in the meantime.",
  },
  {
    q: "What documents may be requested?",
    a: "Only what's needed for the services applied for — for example a business registration record, a licence, an insurance certificate or a training certificate.",
  },
  {
    q: "Can I send identity documents through chat?",
    a: "No. Don't send ID, licences or insurance documents by chat, email or messages. Evidence is only accepted through the secure provider portal.",
  },
  {
    q: "What happens after an application is submitted?",
    a: "A reviewer checks each item with its source and may ask for more information. A separate approval then decides. Nothing is shown publicly until approved services are released.",
  },
  {
    q: "How long does verification take?",
    a: "No review times are promised. It depends on how quickly sources can be reached and whether more information is needed.",
  },
  {
    q: "What if a record can't be checked?",
    a: "An earlier positive result isn't reused. Verification is shown as unavailable until the record is confirmed.",
  },
  {
    q: "Can verification expire or be withdrawn?",
    a: "Yes. When a check lapses, public verification is removed immediately. It can also be withdrawn; the reasons stay private.",
  },
  {
    q: "Can a provider appeal a decision?",
    a: "A provider who isn't approved receives a private explanation and next steps, including how to ask for a decision to be reviewed.",
  },
  {
    q: "Are uploaded documents public?",
    a: "No. Documents and case statuses are private to the provider. Only an approved, current verification is ever shown publicly.",
  },
  {
    q: "Does a verification badge mean I can book today?",
    a: "No. Verification and availability are separate. Check the provider's listing for booking and availability details.",
  },
  {
    q: "How can I report inaccurate verification information?",
    a: "Use Report a Listing on the provider's page. Reports are reviewed, and verification can be suspended while it's checked.",
  },
  {
    q: "Does DriverXtra certify these providers?",
    a: "No. DriverXtra checks specific facts against their sources. It doesn't certify, endorse or guarantee any provider's work.",
  },
];
