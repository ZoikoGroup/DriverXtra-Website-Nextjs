import type { Faq } from "@/components/ui/FaqSection";

export type Risk = "everyday" | "care" | "safety" | "pro";

export const risks: Record<Risk, { label: string; dot: string; text: string; note: string }> = {
  everyday: { label: "Everyday", dot: "bg-emerald-600", text: "text-emerald-700", note: "Usually simple to check yourself." },
  care: { label: "Take care", dot: "bg-amber-500", text: "text-amber-700", note: "Easy to get wrong — check every detail before buying." },
  safety: { label: "Safety-critical", dot: "bg-red-600", text: "text-red-700", note: "A wrong part affects safety. Have the work done or checked by a qualified technician." },
  pro: { label: "Professionals only", dot: "bg-red-800", text: "text-red-800", note: "Not a DIY job. Only qualified technicians should work on these systems." },
};

export const riskIds = Object.keys(risks) as Risk[];

export type Guide = {
  id: string;
  title: string;
  topic: string;
  risk: Risk;
  summary: string;
  version: string;
  reviewed: string;
  image: string;
  imageAlt: string;
  decides: string[];
  have: string[];
  mixups: string[];
  professional: string;
};

const REVIEWED = "27 Nov 2026";
const img = (name: string) => `/images/parts-fitment-guides/${name}.webp`;

export const guides: Guide[] = [
  {
    id: "part-numbers",
    title: "Reading a part number",
    topic: "Basics",
    risk: "everyday",
    summary: "What OE, aftermarket, cross-reference and superseded numbers mean.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-part-number-paperwork"),
    imageAlt: "A person signing paperwork at a desk",
    decides: [
      "The OE (original equipment) number is the vehicle maker's own reference for a part.",
      "Aftermarket makers use their own numbers, often listed against one or more OE numbers.",
      "A cross-reference is a source saying two numbers fit the same uses — not that the parts are identical.",
      "A superseded number has been replaced by a newer one from the same maker.",
    ],
    have: ["The number printed on the old part, if you can read it", "Your vehicle's details, ideally from the registration document", "Where the number came from (catalogue, invoice, the part itself)"],
    mixups: ["Treating a similar-looking number as the same part", "Assuming a cross-reference means the parts are identical", "Using a superseded number without checking what replaced it"],
    professional: "If the number is unreadable or several numbers are listed, ask a parts specialist to confirm.",
  },
  {
    id: "wipers",
    title: "Wiper blades: sizes and connectors",
    topic: "Visibility",
    risk: "everyday",
    summary: "Length, side and arm connector all matter.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-wipers-saloon-road"),
    imageAlt: "A black saloon car driving on a motorway",
    decides: ["Blade length — driver and passenger sides are often different", "The connector type on the wiper arm (hook, pin, side-lock and others)", "Front or rear — rear blades often use a different fitting"],
    have: ["Driver-side length", "Passenger-side length", "Rear blade length, if you have one", "A photo of the arm connector"],
    mixups: ["Buying a pair of the same length when the sides differ", "Assuming an adaptor fits every arm"],
    professional: "If the arm is bent or the blade won't lock, have the arm checked — a loose blade can come off at speed.",
  },
  {
    id: "bulbs",
    title: "Bulbs and lamp units",
    topic: "Visibility",
    risk: "care",
    summary: "Bulb codes, LED units and what's road-legal.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-bulbs-headlights"),
    imageAlt: "A dark car facing the camera with its headlights on",
    decides: ["The bulb code for each position (e.g. dipped, main, side, indicator)", "Whether the lamp uses a replaceable bulb or a sealed LED unit", "Road-legal approval markings for your country"],
    have: ["The bulb code from the handbook or the old bulb", "Which lamp position it's for", "Whether your car has halogen, xenon or LED lamps"],
    mixups: ["Fitting LED retrofit bulbs to lamps not approved for them", "Assuming every position uses the same bulb"],
    professional: "Xenon lamps use high voltage, and sealed LED units are often replaced as a whole — leave both to a technician.",
  },
  {
    id: "tyres",
    title: "Tyres: reading the sidewall",
    topic: "Wheels and tyres",
    risk: "care",
    summary: "Size, load index and speed rating explained.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-tyres-driving"),
    imageAlt: "A driver's hand on a steering wheel at dusk",
    decides: ["Size — width, profile and rim diameter (e.g. 205/55 R16)", "Load index — at least the figure your vehicle needs", "Speed rating — at least the figure your vehicle needs"],
    have: ["The full size from your current tyres or the door-pillar label", "The load index and speed rating", "Whether your car needs run-flat or specific approval marks"],
    mixups: ["Matching the size but fitting a lower load index", "Mixing tyre types on the same axle"],
    professional: "Tyres should be fitted and balanced by a tyre fitter. Check pressure-sensor compatibility if your car has one.",
  },
  {
    id: "batteries",
    title: "12 V batteries",
    topic: "Electrical",
    risk: "care",
    summary: "Size, terminal layout, capacity and start-stop types.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-battery-garage"),
    imageAlt: "A dark workshop with a car's rear lights glowing",
    decides: ["Physical size and how it's held down", "Terminal layout — which side positive is on", "Capacity (Ah) and cold-cranking amps", "Start-stop cars usually need an EFB or AGM battery"],
    have: ["The code or size on the old battery", "Whether your car has start-stop", "Where the battery is fitted (bonnet, boot, under a seat)"],
    mixups: ["Fitting a standard battery to a start-stop car", "Reversed terminals that don't reach the cables"],
    professional: "Many newer cars need the new battery registered with the car's computer. Have it fitted by a garage if so.",
  },
  {
    id: "brakes",
    title: "Brake pads and discs: what decides fitment",
    topic: "Brakes",
    risk: "safety",
    summary: "Why year, make and model aren't enough for brakes.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-brakes-grey-coupe"),
    imageAlt: "A grey sports coupe parked on a country road at dusk",
    decides: ["Front or rear axle", "Disc diameter and thickness", "The brake caliper make and type", "Wear-sensor type, if fitted"],
    have: ["Your VIN or registration details", "Disc size, often stamped on the disc", "Caliper make", "Whether the car has a sports or performance brake option"],
    mixups: ["Two cars of the same model with different brake sizes", "Pads without the right wear-sensor connector"],
    professional: "Brakes are safety-critical. Have pads and discs fitted or checked by a qualified technician.",
  },
  {
    id: "airbags",
    title: "Airbags and seatbelts",
    topic: "Restraint systems",
    risk: "pro",
    summary: "Why these are professional-only.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-airbags-suv"),
    imageAlt: "A blue SUV parked on a mountain road at sunset",
    decides: ["Parts are matched to the exact vehicle and often coded to it", "Airbags contain explosive charges and are regulated", "Seatbelt pretensioners work with the airbag system"],
    have: ["Your VIN", "Any warning light or fault code shown", "Service history if a part was replaced before"],
    mixups: ["Buying used airbags — they may not be safe or legal", "Assuming a warning light is just a sensor"],
    professional: "Professionals only. Never remove, fit or test airbags or pretensioners yourself.",
  },
  {
    id: "ev-hv",
    title: "EV high-voltage parts",
    topic: "Electric vehicles",
    risk: "pro",
    summary: "Orange cables mean qualified technicians only.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("guide-ev-charging-port"),
    imageAlt: "A charging connector plugged into an electric car",
    decides: ["High-voltage parts are marked with orange cables or labels", "Parts are matched to the battery and drive system", "Work needs the system made safe first"],
    have: ["Your VIN", "Any warning shown on the dashboard", "The charging or drive problem you've noticed"],
    mixups: ["Thinking the 12 V battery is part of the high-voltage system", "Assuming a charging cable fault is a car fault"],
    professional: "Professionals only. High-voltage systems can kill — only qualified EV technicians should work on them.",
  },
];

export const topics = Array.from(new Set(guides.map((g) => g.topic)));

/** Checklist: details that decide fitment for each part type. */
export const partTypes: { id: string; label: string; details: string[]; pro?: boolean }[] = [
  { id: "brakes", label: "Brake pads and discs", details: ["VIN or registration details", "Front or rear axle", "Disc diameter", "Caliper make", "Wear-sensor type"] },
  { id: "tyres", label: "Tyres", details: ["Width, profile and rim size", "Load index", "Speed rating", "Run-flat or approval marks"] },
  { id: "wipers", label: "Wiper blades", details: ["Driver-side length", "Passenger-side length", "Rear blade length", "Arm connector type"] },
  { id: "bulbs", label: "Bulbs", details: ["Lamp position", "Bulb code", "Halogen, xenon or LED lamps"] },
  { id: "battery", label: "12 V battery", details: ["Battery size or code", "Terminal layout", "Start-stop or not", "Capacity (Ah)"] },
  { id: "filters", label: "Oil and air filters", details: ["VIN or registration details", "Engine code", "Filter part number from the old filter"] },
  { id: "airbags", label: "Airbags or seatbelts", details: [], pro: true },
  { id: "ev", label: "EV high-voltage parts", details: [], pro: true },
];

export const terms = [
  { claim: "Fits (compatible)", means: "Listed for your exact vehicle details by a named source", not: "That it's genuine, safe or in stock" },
  { claim: "OE / original equipment", means: "The vehicle maker's own part reference", not: "That a seller's part is genuine — check separately" },
  { claim: "Cross-reference", means: "A source says two numbers fit the same uses", not: "That the parts are identical" },
  { claim: "Superseded", means: "The maker replaced an old number with a new one", not: "That any lookalike part is equivalent" },
  { claim: "“OE-style” or “looks identical”", means: "A seller's description", not: "Anything about fitment — treat with care" },
];

export const relatedChecks = ["Fitment Help", "Use My Garage", "Parts Authenticity", "Counterfeit Prevention"];

export const faqs: Faq[] = [
  {
    q: "Do these guides tell me a part fits my car?",
    a: "No. They explain what decides fitment. To check a specific part, use Fitment Confidence or the listing's fitment details.",
  },
  {
    q: "Why isn't year, make and model enough?",
    a: "Cars of the same model and year can have different engines, brake sizes, lamps and trims. The VIN and the details in each guide narrow it down.",
  },
  {
    q: "Do you give torque settings or wiring steps?",
    a: "No. Guides are educational and don't give repair instructions. Use the maker's workshop information or a qualified technician.",
  },
  {
    q: "Does a guide say whether a part is genuine?",
    a: "No. Fitment and authenticity are different questions. See Parts Authenticity and Counterfeit Prevention for how to check.",
  },
  { q: "Do I need to enter my VIN to read a guide?", a: "No. Guides and the checklist work without a VIN, and nothing you tick is saved." },
  {
    q: "Who writes these guides?",
    a: "DriverXtra's editorial team, reviewed against public maker information. Each guide shows its version and the date it was last reviewed.",
  },
  {
    q: "What if a guide is wrong?",
    a: "Tell us through Contact DriverXtra with the guide name and what you think is wrong. Corrections update the version and review date.",
  },
  { q: "Are guides sponsored?", a: "No. No brand, seller or partner pays to appear in or change a guide." },
];
