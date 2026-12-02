import type { Faq } from "@/components/ui/FaqSection";

export const img = (file: string) => `/images/service-providers/${file}`;

export type ProviderType = {
  id: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  /** Shown on the Qualifications card once this type is picked. */
  qualification: string;
};

export const providerTypes: ProviderType[] = [
  {
    id: "repair-shop",
    title: "Repair shop",
    text: "Workshop-based servicing and repairs.",
    image: "repair-shop-garage.webp",
    alt: "A car parked inside a dimly lit workshop",
    qualification: "Technician qualifications for the repairs you list, plus any garage registration your market requires.",
  },
  {
    id: "mobile-mechanic",
    title: "Mobile mechanic",
    text: "Work at the customer's location.",
    image: "mobile-mechanic-driving.webp",
    alt: "A driver's hand on a steering wheel at dusk",
    qualification: "Qualifications for the work you do on-site, and insurance that covers working at customers' locations.",
  },
  {
    id: "diagnostics",
    title: "Diagnostics",
    text: "Fault-finding and electrical investigation.",
    image: "diagnostics-data-screen.webp",
    alt: "Charts and data on a laptop screen",
    qualification: "Diagnostic and electrical qualifications; EV systems need separate high-voltage training.",
  },
  {
    id: "tyres",
    title: "Tyres",
    text: "Fitting, balancing and alignment.",
    image: "tyres-car-on-road.webp",
    alt: "A dark sports saloon driving on a road",
    qualification: "Tyre fitting training, and calibration records for balancing and alignment equipment.",
  },
  {
    id: "specialist",
    title: "Specialist",
    text: "EV/high-voltage, ADAS, bodywork or recovery.",
    image: "specialist-ev-charging.webp",
    alt: "A charging cable plugged into an electric car",
    qualification: "Specialist certification for each area — high-voltage, ADAS calibration, bodywork or recovery — checked per technician.",
  },
];

export const readinessItems = [
  { id: "registered", text: "My business is registered, and I know who can sign for it" },
  { id: "licences", text: "I have the licences my services need, or I know none are required" },
  { id: "insurance", text: "My insurance covers customer vehicles in my care" },
  { id: "qualifications", text: "My technicians' qualifications match the work we'd offer" },
  { id: "prices", text: "I can show clear prices and estimates before work starts" },
];

export const teamRoles: [string, string][] = [
  ["Owner", "Manage the business, branches and staff"],
  ["Branch admin", "Manage one branch's services, hours and staff"],
  ["Dispatcher", "Assign and reschedule bookings at a branch"],
  ["Technician", "See and complete their own jobs"],
  ["Reviewer", "Read-only access for quality checks"],
];

export const exampleFees: [string, string][] = [
  ["Inspection fee", "£45.00"],
  ["Call-out", "Not applicable (premises only)"],
  ["Labour after the first hour", "£68.00 per hour"],
  ["Parts and materials", "Quoted separately before fitting"],
  ["VAT", "Included"],
];

export const consentRules = [
  "Get the customer's authorization before starting work.",
  "A diagnosis isn't permission to repair — quote first.",
  "Extra work needs a new approval (a change order) before you do it.",
];

export const pathSteps = [
  { title: "Submitted", text: "We received your application — not a decision." },
  { title: "Validating", text: "Evidence is being checked with its sources." },
  { title: "Decision", text: "Approved for named services, or declined with reasons." },
  { title: "Approved", text: "You can publish the approved services." },
  { title: "Expired", text: "A check lapsed — renew to stay live." },
];

export const statusWords: [string, string][] = [
  ["Eligible", "You meet the published criteria. Not yet approved."],
  ["Approved", "A reviewer decided you can offer named services."],
  ["Verified", "Specific checks are current, on a stated date."],
  ["Active", "Your service is published and can take requests."],
];

export const faqs: Faq[] = [
  {
    q: "Who may apply as a service provider?",
    a: "The supported business types and markets depend on an approved operating programme. This page is guidance until one is confirmed.",
  },
  {
    q: "Does registration mean I am verified?",
    a: "No. Creating an account doesn't verify anything. Verified means specific checks are current, on a stated date.",
  },
  {
    q: "What documents might I need?",
    a: "Usually business registration, who can sign for the business, licences, insurance and technician qualifications. The full list is on Provider Requirements.",
  },
  {
    q: "Can a mobile mechanic participate?",
    a: "Where the market supports it. You'd show your travel radius instead of premises, and insurance that covers work at customers' locations.",
  },
  {
    q: "Is a diagnostic scan a complete diagnosis?",
    a: "No. A scan reads stored fault codes. A diagnosis may need further testing, and your offer should say what's included.",
  },
  {
    q: "Can I advertise EV high-voltage work?",
    a: "Only with current high-voltage qualifications for the technicians who do the work, checked per technician.",
  },
  {
    q: "Does a licence cover every service?",
    a: "No. A licence covers what it names. Each service you offer is checked against what your licences and qualifications actually cover.",
  },
  {
    q: "Does my insurance certificate guarantee coverage?",
    a: "No. A check confirms a policy was in force for the dates shown, not what it pays for in a particular claim.",
  },
  {
    q: "Will submission create a public listing?",
    a: "No. Nothing is published until services are approved, and then only the approved services.",
  },
  {
    q: "Will I get bookings as soon as I apply?",
    a: "No. Applying doesn't make you bookable, and being listed doesn't guarantee bookings.",
  },
  {
    q: "Can I set my own prices?",
    a: "Yes. You set your prices, but they must be shown clearly — with fees, call-outs and tax — before work starts.",
  },
  {
    q: "Can customers request additional work?",
    a: "Yes, but extra work needs a new approval from the customer before you do it.",
  },
  {
    q: "Do reviews prove service quality?",
    a: "No. Reviews reflect customers' experiences of completed bookings. They aren't a quality certification.",
  },
  {
    q: "What if my licence expires?",
    a: "Any service that relied on it is paused until a current licence is checked again.",
  },
  {
    q: "Can I add staff and branches?",
    a: "Yes. Each person gets a role, such as branch admin, dispatcher or technician, scoped to a branch.",
  },
  {
    q: "What if my application is declined?",
    a: "You'd get a private explanation and next steps, including how to ask for a review.",
  },
  {
    q: "Can I see or edit other businesses' records?",
    a: "No. You only see your own business, branches and bookings.",
  },
  {
    q: "Is DriverXtra guaranteeing safety or outcomes?",
    a: "No. Checks confirm specific facts on a stated date. They don't guarantee the quality or safety of any job.",
  },
];
