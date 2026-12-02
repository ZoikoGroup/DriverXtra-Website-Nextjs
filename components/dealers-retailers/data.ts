import type { Faq } from "@/components/ui/FaqSection";

export const img = (file: string) => `/images/dealers-retailers/${file}`;

export const businessTypes = ["Independent dealer", "Dealer group", "Retailer"] as const;
export type BusinessType = (typeof businessTypes)[number];

export type Requirement = { title: string; text: string; image: string; alt: string };

export const requirements: Requirement[] = [
  {
    title: "Business identity",
    text: "Your legal name, trading name and registered location, matched to official records.",
    image: "grey-coupe-front.webp",
    alt: "Front of a grey coupé with its headlights on",
  },
  {
    title: "Who can act",
    text: "A named representative authorized to act for the business. Signing in alone doesn't prove this.",
    image: "team-presentation.webp",
    alt: "A person presenting to a team in an office",
  },
  {
    title: "Licences and policies",
    text: "Any dealer licence or registration your market requires. Unknown stays unknown.",
    image: "signing-documents.webp",
    alt: "A hand signing paperwork with a pen",
  },
];

/** Extra context for "Who can act", which depends on how the business is organized. */
export const actorNote: Record<BusinessType, string> = {
  "Independent dealer": "Usually the owner or a director.",
  "Dealer group": "One representative for the group; each branch adds its own staff.",
  Retailer: "Someone authorized for the retail business, not just a store login.",
};

export type EvidenceItem = { id: string; title: string; text: string };

export const evidence: EvidenceItem[] = [
  { id: "identity", title: "Business identity", text: "Legal name, trading name and registered address match official records." },
  { id: "actor", title: "Who can act for the business", text: "A named person authorized to set up and manage the account." },
  { id: "licence", title: "Licence or registration", text: "Any dealer licence or registration your market requires." },
  { id: "vin", title: "Vehicle identity", text: "VIN or stock number recorded for every listing." },
  { id: "mileage", title: "Mileage and condition", text: "An odometer reading with its date, and honest condition notes." },
  { id: "price", title: "Price and fees", text: "An advertised price and every mandatory fee, itemized." },
  { id: "photos", title: "Photo rights", text: "Photos you own or have permission to use, with plates and people handled." },
  { id: "warranty", title: "Warranty and returns", text: "Your warranty terms and any required buyer disclosures." },
];

export const inventoryTypes = ["New", "Used"] as const;
export type InventoryType = (typeof inventoryTypes)[number];

export const listingFields: Record<InventoryType, [string, string][]> = {
  New: [
    ["Vehicle identity", "VIN and stock number"],
    ["Specification", "Trim, engine and options as built — not as advertised elsewhere"],
    ["Condition", "New and unregistered, or say if it's pre-registered or a demonstrator"],
    ["Manufacturer warranty", "Start date and what it covers"],
    ["Availability", "In stock, in transit or to order — say which"],
  ],
  Used: [
    ["Vehicle identity", "VIN and stock number"],
    ["Mileage", "Odometer reading and the date it was read"],
    ["Condition", "Honest condition notes, including known faults and damage"],
    ["History", "Ownership and history details you hold — and say what you don't know"],
    ["Availability", "In stock now — remove it promptly when sold"],
  ],
};

export const listingSteps = [
  { title: "Draft", text: "You prepare the listing." },
  { title: "Checked", text: "Required fields and disclosures are checked." },
  { title: "Approved", text: "The listing meets the standards." },
  { title: "Live", text: "Buyers can see it." },
  { title: "Withdrawn", text: "Removed by you, or for a policy reason." },
];

export const priceRules: { ok: boolean; text: string }[] = [
  { ok: true, text: "Show the price a buyer actually pays, with every mandatory fee itemized." },
  { ok: true, text: "Where government fees are excluded, say so clearly." },
  { ok: false, text: "Don't add fees later that weren't shown." },
];

export const faqs: Faq[] = [
  {
    q: "Who can use Dealers & Retailers?",
    a: "Eligibility and supported business types depend on DriverXtra's approved market-specific program; this page does not prove a program is active.",
  },
  {
    q: "Does registration make me a verified dealer?",
    a: "No. Creating an account doesn't verify anything. A verified label would only appear after the checks for your market are completed.",
  },
  {
    q: "Can any employee apply?",
    a: "No. A named representative authorized to act for the business must apply. Other staff can be added later with a role.",
  },
  {
    q: "Which documents will I need?",
    a: "Usually proof of business identity, who can act for it, and any licence or registration your market requires. The exact list depends on the market.",
  },
  {
    q: "Is a dealer license always required?",
    a: "Not everywhere. Some markets and states require one; others don't. Where it isn't confirmed, it's shown as not confirmed rather than assumed.",
  },
  {
    q: "Can I sell new and used vehicles?",
    a: "Where your program allows it. New and used listings have different required fields, shown in the inventory standards above.",
  },
  {
    q: "Will my vehicles appear immediately?",
    a: "No. Each listing is checked for required fields and disclosures before it can go live.",
  },
  {
    q: "Does VIN validation prove ownership?",
    a: "No. A valid VIN confirms the number is well formed and matches a vehicle record. It doesn't prove who owns the vehicle or that it's free of finance.",
  },
  {
    q: "Does DriverXtra verify dealer inventory?",
    a: "Listings are checked for required information, not physically inspected. You remain responsible for the accuracy of what you list.",
  },
  {
    q: "How must I show price and fees?",
    a: "Show the price a buyer actually pays, with every mandatory fee itemized. If government fees are excluded, say so clearly.",
  },
  {
    q: "Can I advertise a finance-only discount?",
    a: "Only if the conditions are shown next to the offer, and the full price without finance is still shown.",
  },
  {
    q: "What is the Used Car Buyers Guide?",
    a: "In the United States, dealers must display the FTC Buyers Guide on used vehicles, stating whether the car is sold with a warranty or as is. Other markets have their own disclosure rules.",
  },
  {
    q: "Can I import my inventory feed?",
    a: "A partner feed is only an option where a supported, approved feed exists for your market. Otherwise, listings are entered manually.",
  },
  {
    q: "What if stock is reserved or sold?",
    a: "Mark it reserved or remove it promptly. Listings for vehicles that aren't available may be withdrawn.",
  },
  {
    q: "Can team members manage different branches?",
    a: "Yes. Each person gets a role at a specific branch and sees only that branch's inventory and enquiries.",
  },
  {
    q: "Are sponsored listings ranked by quality?",
    a: "No. Sponsored placement is paid and is labelled as sponsored. It doesn't mean the vehicle or dealer is better.",
  },
  {
    q: "How do I report misleading dealer information?",
    a: "Use Report a listing. The report keeps the evidence as it was when you reported it.",
  },
  {
    q: "Is joining free and how long is review?",
    a: "No subscription price or review timeline has been published. Any fees would be set out in signed terms before you start.",
  },
];
