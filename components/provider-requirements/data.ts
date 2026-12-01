import type { Faq } from "@/components/ui/FaqSection";

export const img = (file: string) => `/images/provider-requirements/${file}`;

export const services = [
  "Maintenance & repair",
  "Diagnostics",
  "EV & hybrid servicing",
  "Detailing & cosmetics",
  "Vehicle transport & shipping",
  "Storage",
  "Roadside assistance",
  "Inspection & appraisal",
] as const;
export type Service = (typeof services)[number];

export const markets = ["United Kingdom", "United States"] as const;
export type Market = (typeof markets)[number];

export const workModes = ["At my premises", "Mobile — at the customer's location", "Both"] as const;
export type WorkMode = (typeof workModes)[number];

export const marks = ["Prepared", "Needs evidence", "Not applicable — subject to review"] as const;
export type Mark = (typeof marks)[number];

/**
 * required  — asked of every provider.
 * unconfirmed — may be asked; not confirmed for any service yet.
 * depends   — depends on the service chosen.
 * `relevantTo` narrows "unconfirmed"/"depends" items once a service is chosen.
 */
export type Requirement = "required" | "unconfirmed" | "depends";

export type Item = {
  id: string;
  title: string;
  text: string;
  requirement: Requirement;
  examples: string;
  source: string;
  relevantTo?: Service[];
};

const workshopServices: Service[] = ["Maintenance & repair", "Diagnostics", "EV & hybrid servicing", "Detailing & cosmetics"];

export const groups: { title: string; items: Item[] }[] = [
  {
    title: "Business",
    items: [
      {
        id: "business-identity",
        title: "Business identity",
        text: "Confirms the organization exists.",
        requirement: "required",
        examples: "Company or trading registration record, or sole trader details.",
        source: "The official business register, where one exists.",
      },
      {
        id: "authority",
        title: "Authority to act",
        text: "Confirms you can apply for the business.",
        requirement: "required",
        examples: "Being a listed director or owner, or a signed letter of authority.",
        source: "The business register, or the person who signed the authority.",
      },
      {
        id: "service-area",
        title: "Service area and premises",
        text: "Shows where you work, or that you're mobile.",
        requirement: "required",
        examples: "Premises address, or the areas a mobile service covers.",
        source: "A lease, utility bill or business rates record for premises.",
      },
    ],
  },
  {
    title: "Licensing & insurance",
    items: [
      {
        id: "licence",
        title: "Licence or permit",
        text: "Only where the service and place require one.",
        requirement: "unconfirmed",
        examples: "A trade, operator or local authority licence, if your service needs one.",
        source: "The authority that issued it.",
      },
      {
        id: "public-liability",
        title: "Public liability insurance",
        text: "Covers injury or damage to other people.",
        requirement: "required",
        examples: "An insurance certificate showing the insured name, cover and dates.",
        source: "The insurer, or a certificate it issued.",
      },
      {
        id: "customer-vehicles",
        title: "Cover for customer vehicles",
        text: "Covers vehicles in your care or being carried.",
        requirement: "unconfirmed",
        examples: "Motor trade, goods-in-transit or care, custody and control cover.",
        source: "The insurer, or a certificate it issued.",
        relevantTo: [...workshopServices, "Vehicle transport & shipping", "Storage", "Roadside assistance"],
      },
    ],
  },
  {
    title: "Capability & safety",
    items: [
      {
        id: "technician-qualifications",
        title: "Technician qualifications",
        text: "For the work you'll actually do.",
        requirement: "unconfirmed",
        examples: "Recognised trade qualifications or manufacturer training certificates.",
        source: "The awarding or training body.",
        relevantTo: ["Maintenance & repair", "Diagnostics", "EV & hybrid servicing", "Inspection & appraisal"],
      },
      {
        id: "high-voltage",
        title: "High-voltage safety training",
        text: "Required before working on EV and hybrid high-voltage systems.",
        requirement: "unconfirmed",
        examples: "A high-voltage awareness or EV repair qualification at the right level.",
        source: "The training or certification body.",
        relevantTo: ["EV & hybrid servicing"],
      },
      {
        id: "waste",
        title: "Waste and hazardous materials",
        text: "Safe disposal of oil, batteries, refrigerant.",
        requirement: "unconfirmed",
        examples: "A waste carrier registration or a contract with a licensed waste company.",
        source: "The waste regulator, or the licensed contractor.",
        relevantTo: ["Maintenance & repair", "EV & hybrid servicing", "Detailing & cosmetics"],
      },
    ],
  },
  {
    title: "Process & records",
    items: [
      {
        id: "pricing",
        title: "Clear pricing and estimates",
        text: "Customers see the price basis before work.",
        requirement: "required",
        examples: "A sample estimate or price list, with what's included.",
        source: "Your own documents — shown as stated by you.",
      },
      {
        id: "complaints",
        title: "Complaints process",
        text: "How customers can raise a problem with you.",
        requirement: "required",
        examples: "Your written complaints process, with contact details and response times.",
        source: "Your own documents — shown as stated by you.",
      },
      {
        id: "job-records",
        title: "Job records",
        text: "Lets completed jobs be confirmed for verified reviews.",
        requirement: "depends",
        examples: "A redacted job card or invoice — no customer names, addresses or plates.",
        source: "Your own records.",
        relevantTo: [...workshopServices, "Vehicle transport & shipping", "Roadside assistance", "Inspection & appraisal"],
      },
    ],
  },
];

export const allItems = groups.flatMap((g) => g.items);

export const nextSteps = [
  {
    title: "Become a service provider",
    text: "Register interest. No application ID, fee or timeline is given yet.",
    link: "Become a Service Provider",
  },
  {
    title: "How checks work",
    text: "Verification is separate from this checklist and has its own rules.",
    link: "Provider Verification",
  },
  {
    title: "Managing bookings",
    text: "Access comes only after you're approved and given a role — not from finishing this list.",
    link: "Manage Bookings",
  },
] as const;

export const faqs: Faq[] = [
  {
    q: "Is this checklist an application?",
    a: "No. It is readiness information. A real application and receipt require a separately authorized operational workflow.",
  },
  {
    q: "Does finishing the checklist make me verified?",
    a: "No. Your marks stay in this browser tab only and aren't sent anywhere. Verification happens separately, with each item checked against its source.",
  },
  {
    q: "Will all service providers need the same licenses?",
    a: "No. Licences depend on the service and where you offer it. Some services need none; others need one per location.",
  },
  {
    q: "What if I offer several service types?",
    a: "Each service is considered separately. Items needed for one service may not apply to another.",
  },
  {
    q: "Can I submit proof without signing in?",
    a: "No. Evidence would only be accepted through a secure upload once applications open. Don't email or message documents.",
  },
  {
    q: "What if my license or insurance expires?",
    a: "Anything that relied on it would be paused until a current document is checked again.",
  },
  {
    q: "Does having insurance guarantee any accident is covered?",
    a: "No. Cover depends on the policy terms. A check confirms a policy was in force for the dates shown, not what it pays for.",
  },
  {
    q: "Do you check all certificates with issuers?",
    a: "Where an issuer can be reached. Anything that can't be checked is shown as stated by the provider — not checked.",
  },
  {
    q: "Is experience enough to replace a license?",
    a: "No. Where a licence is legally required, experience doesn't replace it. Experience can support qualifications where no licence exists.",
  },
  {
    q: "May I use subcontractors?",
    a: "Rules for subcontractors haven't been published. Subcontractors may need to meet the same requirements for the work they do.",
  },
  {
    q: "What if I operate a mobile service?",
    a: "Show the areas you cover instead of premises. Insurance and waste handling may need to reflect working at customers' locations.",
  },
  {
    q: "Can I apply in more than one region?",
    a: "Each market is considered separately, and requirements may differ between them.",
  },
  {
    q: "How long does approval take?",
    a: "No timeline is promised. It depends on the services, markets and how quickly sources can be checked.",
  },
  {
    q: "Do I have to pay to join?",
    a: "No fees have been announced. Don't pay anyone claiming to speed up an application.",
  },
  {
    q: "Can I access Manage Bookings now?",
    a: "No. Access is given only after approval and a staff role is assigned.",
  },
  {
    q: "What if information is out of date?",
    a: "Out-of-date evidence can't be used. Prepare current documents with dates visible.",
  },
  {
    q: "Can I appeal a decision?",
    a: "A provider who isn't approved would get a private explanation and next steps, including how to ask for a review.",
  },
  {
    q: "Does DriverXtra guarantee customer jobs or revenue?",
    a: "No. Being listed doesn't guarantee bookings, jobs or income.",
  },
];
