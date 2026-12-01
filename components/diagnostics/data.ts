import type { Faq } from "@/components/ui/FaqSection";

export const img = (file: string) => `/images/diagnostics/${file}`;

export const serviceTypes = ["Code scan", "Diagnostic investigation", "Specialist assessment"] as const;
export type ServiceType = (typeof serviceTypes)[number];

export type ConcernId = "warning-light" | "wont-start" | "noise" | "steering" | "ev-hybrid" | "other";

export const concerns: { id: ConcernId; label: string; suggested: ServiceType; text: string; safety?: string }[] = [
  {
    id: "warning-light",
    label: "Warning light",
    suggested: "Code scan",
    text: "A code scan is often a good first step. Note the light's colour and whether it's steady or flashing.",
    safety: "A red or flashing light can mean stop safely as soon as you can. Check your handbook.",
  },
  {
    id: "wont-start",
    label: "Won't start",
    suggested: "Diagnostic investigation",
    text: "Starting problems can have many causes, from the battery to fuel or electrics. A technician may need to test several systems.",
    safety: "If you're stranded somewhere unsafe, call roadside assistance first.",
  },
  {
    id: "noise",
    label: "Unusual noise",
    suggested: "Diagnostic investigation",
    text: "Noises rarely leave a fault code. Note when it happens — braking, turning, accelerating or at a certain speed.",
  },
  {
    id: "steering",
    label: "Steering or handling",
    suggested: "Diagnostic investigation",
    text: "Pulling, vibration or a heavy wheel usually needs a physical inspection, not just a scan.",
    safety: "If the car feels unsafe to steer or brake, don't drive it.",
  },
  {
    id: "ev-hybrid",
    label: "Electric or hybrid system",
    suggested: "Specialist assessment",
    text: "High-voltage systems need a technician trained for them. Ask about qualifications before booking.",
    safety: "Never touch orange high-voltage cables or components.",
  },
  {
    id: "other",
    label: "Something else",
    suggested: "Diagnostic investigation",
    text: "Describe what you notice, when it started and when it happens. A technician can suggest the right check.",
  },
];

export const serviceTable: { service: ServiceType; what: string; get: string; limits: string }[] = [
  {
    service: "Code scan",
    what: "Reads stored fault codes from the vehicle's computer.",
    get: "A list of codes and what they commonly relate to.",
    limits: "A fault code isn't a final diagnosis — it shows where to look.",
  },
  {
    service: "Diagnostic investigation",
    what: "Tests and inspects to find the cause of a symptom.",
    get: "The technician's findings and suggested repair.",
    limits: "Some faults take time to find; fees may be time-based.",
  },
  {
    service: "Specialist assessment",
    what: "For EV/hybrid high-voltage systems, ADAS or complex electrical faults.",
    get: "Assessment by a technician trained for that system.",
    limits: "Not every provider offers it; ask about qualifications.",
  },
];

export type ExampleProvider = {
  name: string;
  town: string;
  /** Approximate town centre, used only to sort by distance from an approximate location. */
  lat: number;
  lng: number;
  services: ServiceType[];
  ev: boolean;
  verified: boolean;
  priceBasis: string;
  availability: string;
};

export const exampleProviders: ExampleProvider[] = [
  {
    name: "Northside Diagnostics",
    town: "Bradford",
    lat: 53.795,
    lng: -1.759,
    services: ["Code scan", "Diagnostic investigation"],
    ev: true,
    verified: true,
    priceBasis: "£45 scan, then hourly (example)",
    availability: "Provider hasn't confirmed availability",
  },
  {
    name: "Example Auto Care",
    town: "Leeds",
    lat: 53.8,
    lng: -1.549,
    services: ["Code scan", "Diagnostic investigation"],
    ev: false,
    verified: true,
    priceBasis: "Fees unknown",
    availability: "Provider hasn't confirmed availability",
  },
  {
    name: "Sample EV Workshop",
    town: "Leeds",
    lat: 53.8,
    lng: -1.549,
    services: ["Diagnostic investigation", "Specialist assessment"],
    ev: true,
    verified: false,
    priceBasis: "Quote after assessment",
    availability: "Provider hasn't confirmed availability",
  },
  {
    name: "Example Mobile Mechanics",
    town: "Wakefield",
    lat: 53.683,
    lng: -1.499,
    services: ["Code scan"],
    ev: false,
    verified: false,
    priceBasis: "£35 call-out (example)",
    availability: "Provider hasn't confirmed availability",
  },
];

export const providerQuestions = [
  "What does the fee include, and is it charged if I go ahead with the repair?",
  "Who will do the work, and what are they qualified in?",
  "Will you ask before doing any repair work?",
];

export const faqs: Faq[] = [
  {
    q: "What does a vehicle diagnostic service do?",
    a: "A provider may investigate symptoms and test systems; the exact service and conclusions depend on professional assessment.",
  },
  { q: "Is a fault-code scan the same as a diagnosis?", a: "No. A scan reads stored codes, which point to where a problem may be. A diagnosis finds the actual cause, often with further tests." },
  { q: "Can DriverXtra read my vehicle remotely?", a: "No. This page can't connect to or diagnose your vehicle. Only a provider who inspects it can." },
  { q: "Do I need a VIN to browse?", a: "No. You can browse without a VIN or any vehicle details. A provider may ask for them later." },
  { q: "What should I do with a flashing warning light?", a: "A flashing or red light can mean a serious fault. Stop safely as soon as you can and check your handbook before driving further." },
  { q: "Does a check-engine light always mean the same repair?", a: "No. The same light can come on for many different faults, from a loose fuel cap to an engine problem." },
  { q: "Can the service check an EV?", a: "Some providers can, but EV and hybrid high-voltage systems need specially trained technicians. Ask before booking." },
  { q: "Can I request ADAS calibration?", a: "Some specialist providers offer it, often after windscreen or bodywork repairs. Check that the provider has the right equipment." },
  { q: "How much does diagnosis cost?", a: "It varies. Some charge a fixed scan fee, others charge by the hour. Ask for the price basis before work starts." },
  { q: "Is a diagnostic fee always free if I repair the car?", a: "Not always. Some providers waive or deduct it if you go ahead with the repair; others don't. Ask first." },
  { q: "Is an online request a confirmed appointment?", a: "No. An appointment is only confirmed when the provider confirms it." },
  { q: "How long will a diagnosis take?", a: "A code scan can be quick. Intermittent or electrical faults can take much longer to find." },
  { q: "Does a verified provider guarantee a correct repair?", a: "No. Verification checks specific business details. It doesn't guarantee the outcome of any work." },
  { q: "Can I see providers without sharing my precise location?", a: "Yes. You can enter a town or area instead. If you use your location, it's only approximate, and your browser asks first." },
  { q: "Are customer reviews verified?", a: "Only reviews marked as verified-transaction reviews are linked to a completed booking. Check how each review is labelled." },
  { q: "Can I upload diagnostic reports?", a: "Not on this page. Share reports only directly with the provider you choose." },
  { q: "Does diagnosis authorize repairs?", a: "No. A provider should ask before doing any repair work. Agreeing to a diagnostic isn't agreeing to repairs." },
  { q: "Where can I report a misleading provider listing?", a: "Use Report a Listing. Tell us which listing it is and what seems wrong." },
];
