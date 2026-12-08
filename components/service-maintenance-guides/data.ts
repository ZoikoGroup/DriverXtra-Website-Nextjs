import type { Faq } from "@/components/ui/FaqSection";
import type { Guide } from "@/components/parts-fitment-guides/data";
import { risks as partRisks } from "@/components/parts-fitment-guides/data";

/** Same risk levels as the parts guides, with service-specific wording. */
export const risks: typeof partRisks = {
  everyday: { ...partRisks.everyday, label: "Everyday checks", note: "Simple checks most owners can do safely." },
  care: { ...partRisks.care, note: "You can look, but know when to stop and ask a technician." },
  safety: { ...partRisks.safety, note: "Affects safety. If you notice a sign, have it checked by a qualified technician." },
  pro: { ...partRisks.pro, note: "Owners can do a few simple checks — everything else needs a qualified technician." },
};

const REVIEWED = "27 Nov 2026";
const img = (name: string) => `/images/service-maintenance-guides/${name}.webp`;

export const guides: Guide[] = [
  {
    id: "monthly-checks",
    title: "Monthly checks anyone can do",
    topic: "Owner checks",
    risk: "everyday",
    summary: "Tyres, lights, washer fluid and warning lights.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-monthly-checks-driving"),
    imageAlt: "A driver's hand on a steering wheel at dusk",
    decides: [
      "Tyre pressures, checked cold, against the label in the door pillar or fuel flap",
      "Tread depth and any cuts or bulges in the tyres",
      "All lights and indicators working",
      "Screenwash topped up and wiper blades clearing the screen",
      "No warning lights staying on after starting",
    ],
    have: ["A tyre pressure gauge", "A tread depth gauge or a coin to compare", "Someone to help check brake lights"],
    mixups: ["Checking pressures straight after a long drive", "Using the maximum pressure printed on the tyre instead of the car's figure"],
    professional: "If a tyre keeps losing pressure, shows a bulge, or a warning light stays on, have it checked.",
  },
  {
    id: "fluid-levels",
    title: "Understanding fluid levels",
    topic: "Owner checks",
    risk: "care",
    summary: "What you can check, and what to leave to a technician.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-fluids-workshop"),
    imageAlt: "A car with its door open in a workshop next to a red tool chest",
    decides: [
      "Engine oil — between the min and max marks, with the car level and the engine cool",
      "Coolant — between the marks on the expansion tank, only when cold",
      "Brake fluid — look at the level only; a drop can mean worn pads or a leak",
      "Screenwash — the one most owners top up themselves",
    ],
    have: ["Your handbook, for where each reservoir is and what it should contain", "A cloth and gloves", "A level surface and a cool engine"],
    mixups: ["Opening a hot coolant cap — it's under pressure", "Topping up with the wrong fluid type", "Overfilling the engine oil"],
    professional: "A falling brake fluid or coolant level means something needs fixing — have it checked rather than just topping up.",
  },
  {
    id: "what-happens",
    title: "What happens at a service",
    topic: "Servicing",
    risk: "everyday",
    summary: "Interim, full and major services — and comparing like with like.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-service-grey-coupe"),
    imageAlt: "A grey sports coupe parked on a country road",
    decides: [
      "Service names (interim, full, major) aren't standard — the task list is what counts",
      "The maker's schedule says which tasks are due at each interval",
      "A service usually includes an oil and filter change and a set of checks",
      "Some items, like brake fluid or timing belts, are due on their own interval",
    ],
    have: ["Your service book or digital service record", "Current mileage", "Any problems you've noticed"],
    mixups: ["Comparing a cheap ‘full service’ with a dealer service that includes more tasks", "Assuming a service includes fixing faults it finds"],
    professional: "Ask for the task list and price in writing before booking, and agree any extra work before it's done.",
  },
  {
    id: "warning-lights",
    title: "Dashboard warning lights",
    topic: "Symptoms",
    risk: "care",
    summary: "What the colours usually mean — and when to stop.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-warning-lights-workshop"),
    imageAlt: "A car with its headlights on inside a workshop",
    decides: [
      "Red usually means stop safely as soon as you can",
      "Amber usually means get it checked soon",
      "Green or blue lights show a system is on — not a fault",
      "A flashing light is often more urgent than a steady one",
    ],
    have: ["Your handbook's warning light page", "A note or photo of the light and when it came on", "Whether the car drives differently"],
    mixups: ["Clearing a fault code without fixing the cause", "Ignoring an amber light because the car seems fine"],
    professional: "For any red light, or an amber light that stays on, have the car checked. Don't keep driving with a red oil or temperature light.",
  },
  {
    id: "brake-wear",
    title: "Brake wear signs",
    topic: "Brakes",
    risk: "safety",
    summary: "Noises, vibration and pedal feel — and why to get them checked.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-brakes-grey-coupe"),
    imageAlt: "A grey BMW coupe parked on a road at dusk",
    decides: [
      "Squealing or grinding when braking",
      "Vibration through the pedal or steering wheel when braking",
      "A soft, spongy or low pedal",
      "The car pulling to one side when braking",
      "A brake warning light",
    ],
    have: ["When the sign happens (always, when cold, at speed)", "Your last brake work date or mileage"],
    mixups: ["Assuming a little squeal is always harmless", "Thinking brakes only need checking at a service"],
    professional: "Brakes are safety-critical. A soft pedal or grinding noise needs checking straight away — don't wait for the next service.",
  },
  {
    id: "electric-car",
    title: "Looking after an electric car",
    topic: "Electric vehicles",
    risk: "pro",
    summary: "What owners can check — and what only qualified technicians should touch.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-electric-car-charging"),
    imageAlt: "A charging connector plugged into an electric car",
    decides: [
      "Owners can check tyres, wipers, screenwash and lights as with any car",
      "Brakes can wear more slowly but still need checking — they can corrode from little use",
      "The 12 V battery still needs to be healthy for the car to start",
      "Orange cables and high-voltage parts are for qualified technicians only",
    ],
    have: ["The maker's EV service schedule", "Any charging or range warnings shown", "Charging cable condition"],
    mixups: ["Thinking EVs need no servicing", "Confusing the 12 V battery with the high-voltage battery"],
    professional: "Never open or work on high-voltage parts. Use a technician qualified for electric vehicles.",
  },
];

export type Urgency = "stop" | "soon" | "plan";

export const urgencies: Record<Urgency, { label: string; box: string; text: string }> = {
  stop: { label: "Stop safely and get help", box: "border-red-200 bg-red-50", text: "text-red-900" },
  soon: { label: "Get it checked soon", box: "border-amber-200 bg-amber-50", text: "text-amber-900" },
  plan: { label: "Plan it in", box: "border-sky-200 bg-sky-50", text: "text-sky-900" },
};

export const symptoms: { id: string; label: string; urgency: Urgency; system: string; advice: string }[] = [
  { id: "smoke", label: "Smoke or a burning smell", urgency: "stop", system: "Engine, brakes or electrics", advice: "Pull over when it's safe, switch off and get everyone out. Don't open the bonnet if you see flames — call emergency services." },
  { id: "brakes-soft", label: "Brakes feel soft or don't stop the car properly", urgency: "stop", system: "Brakes", advice: "Slow down carefully, stop when safe and don't drive on. Arrange recovery to a garage." },
  { id: "red-light", label: "Red warning light while driving", urgency: "stop", system: "Depends on the light — check your handbook", advice: "Stop safely as soon as you can and check what the light means. Red oil, temperature or brake lights mean don't continue." },
  { id: "steering", label: "Steering suddenly heavy or pulling hard", urgency: "stop", system: "Steering or tyres", advice: "Slow down and stop safely. Check for a flat tyre; if none, don't drive on — get it checked." },
  { id: "ev-hv", label: "EV high-voltage or battery warning", urgency: "stop", system: "High-voltage system", advice: "Stop safely and follow the message on screen. Contact the maker's assistance — don't touch high-voltage parts." },
  { id: "amber-engine", label: "Amber engine warning light", urgency: "soon", system: "Engine management or emissions", advice: "If the car drives normally, book a diagnostic check soon. If the light flashes or the car loses power, stop and get help." },
  { id: "squeal", label: "Squealing or grinding when braking", urgency: "soon", system: "Brake pads and discs", advice: "Grinding can mean pads are worn to the metal. Have the brakes checked within days, not weeks." },
  { id: "vibration", label: "Vibration through the steering wheel", urgency: "soon", system: "Wheels, tyres or brakes", advice: "Often wheel balance or a damaged tyre. Have it checked soon — sooner if it's getting worse." },
  { id: "service-reminder", label: "Service reminder on the dashboard", urgency: "plan", system: "Scheduled servicing", advice: "Not a fault. Book a service using the interval in your service book." },
];

export const serviceOptions = [
  { option: "Franchised dealer", typically: "Uses the maker's schedule and parts; often higher labour rates", ask: "Task list, price, recall checks" },
  { option: "Independent garage", typically: "Often lower labour rates; quality varies", ask: "Whether they follow the maker's schedule and parts spec for your warranty" },
  { option: "Mobile mechanic", typically: "Comes to you; limited to work without a lift", ask: "What they can't do on the driveway" },
  { option: "Service plan", typically: "Spreads cost monthly", ask: "Exactly what's covered, transferability, cancellation" },
];

export const RECALL_CHECK_URL = "https://www.gov.uk/check-vehicle-recall";

export const faqs: Faq[] = [
  {
    q: "Can a guide tell me what's wrong with my car?",
    a: "No. Symptoms are hints about which system to check. Only a qualified diagnosis can find the actual fault.",
  },
  {
    q: "What service interval does my car need?",
    a: "Use the service book or handbook for your exact engine and market. No manufacturer schedule source is connected here, so we don't show a universal interval.",
  },
  { q: "Do I need to sign in or give my VIN?", a: "No. Guides and the symptom checker work without signing in or a VIN, and nothing is saved." },
  {
    q: "Is a main dealer service better than an independent one?",
    a: "Not automatically. Compare the task list, parts and price for the same scope of work. Both can do a good job — or a poor one.",
  },
  {
    q: "Does servicing affect my warranty?",
    a: "It can. Many warranties require servicing to the maker's schedule with parts of matching specification. An independent garage can do this — keep the records.",
  },
  {
    q: "Is a recall part of servicing?",
    a: "No. Recalls are safety fixes done free by the manufacturer, whatever your service history. Check for recalls separately using the official service.",
  },
  {
    q: "Why are there no fluid types or torque figures?",
    a: "They vary by engine and market, and a wrong figure can cause damage. Use your handbook or the maker's workshop information.",
  },
  { q: "Are guides sponsored?", a: "No. No brand, garage or partner pays to appear in or change a guide." },
];
