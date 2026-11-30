import type { Faq } from "@/components/ui/FaqSection";

export const plans = ["A single vehicle", "Expanding a fleet", "Renewing a fleet", "Something else"] as const;
export const roles = ["Business owner", "Procurement", "Fleet manager", "Adviser"] as const;
export const conditions = ["Not sure", "New", "Used", "A mix"] as const;
export type Plan = (typeof plans)[number];
export type Role = (typeof roles)[number];
export type Condition = (typeof conditions)[number];

export const planTips: Record<Plan, string> = {
  "A single vehicle": "One vehicle can often be funded with a business loan or hire purchase. Fleet terms usually start at a minimum number of vehicles.",
  "Expanding a fleet": "Providers may look at how your current fleet is funded. Mixing structures across vehicle types is common.",
  "Renewing a fleet": "Check end-of-term conditions on your current agreements — return dates, mileage and damage charges can affect timing.",
  "Something else": "Use the fleet builder below to set out what you need, then talk to a provider about the right structure.",
};

export const roleTips: Record<Role, string> = {
  "Business owner": "A director or owner may be asked for a personal guarantee, depending on the provider and your business.",
  Procurement: "Compare total cost over the full term, including end-of-term charges, not just the monthly amount.",
  "Fleet manager": "Ask how maintenance, replacements and mileage changes are handled during the agreement.",
  Adviser: "Providers set their own eligibility. Confirm which entity will be the borrower or lessee before requesting quotes.",
};

export const conditionTips: Record<Condition, string | null> = {
  "Not sure": null,
  New: "New vehicles may come with manufacturer fleet programmes. Eligibility is set by the manufacturer or provider.",
  Used: "Some providers limit vehicle age or mileage for used commercial vehicles.",
  "A mix": "New and used vehicles can sit on different terms or structures.",
};

export const structures = [
  { name: "Business loan", owner: "You own the vehicles from the start (subject to any security).", end: "Yes", ret: "No", option: "—", balloon: "Optional, if agreed" },
  { name: "Hire purchase", owner: "You own them after the final payment.", end: "After the final payment", ret: "No", option: "Usually a small option fee", balloon: "Sometimes" },
  { name: "Finance lease", owner: "The lessor owns them; you usually take on most of the risks and rewards.", end: "Not usually", ret: "Depends on the agreement", option: "Varies", balloon: "Often a residual" },
  { name: "Operating lease", owner: "The lessor owns them; you return them at the end.", end: "No", ret: "Yes", option: "Rarely", balloon: "Lessor sets the residual" },
] as const;

export const structureChoices = ["Business loan", "Hire purchase", "Finance lease", "Operating lease", "Not sure"] as const;
export type StructureChoice = (typeof structureChoices)[number];

export const structureNotes: Record<Exclude<StructureChoice, "Business loan">, string> = {
  "Hire purchase": "Hire purchase payments depend on option fees, deposits and how the provider structures the final payment, so a standard formula can't illustrate them reliably. Ask a provider for a quote.",
  "Finance lease": "Finance lease rentals depend on the residual value and the provider's terms. Ask a provider for an illustration based on your fleet.",
  "Operating lease": "Operating lease rentals include the lessor's view of residual value, mileage and sometimes maintenance. Only a provider quote can show them.",
  "Not sure": "Compare the structures in the table above, then choose one. Only a business loan can be illustrated with a standard formula here.",
};

export const vehicleClasses = ["Van", "Car", "Pickup", "Minibus", "Truck / HGV", "Electric van", "Other"] as const;

export type LabelKind = "verified" | "assumption" | "unknown" | "expired";
export const labels: Record<LabelKind, { label: string; text: string; dot: string; tone: string }> = {
  verified: { label: "Verified source", text: "From a provider or official document, with a date.", dot: "bg-emerald-600", tone: "text-emerald-700" },
  assumption: { label: "Your assumption", text: "A figure you entered.", dot: "bg-amber-600", tone: "text-amber-700" },
  unknown: { label: "Unknown", text: "Not provided. Never counted as zero.", dot: "border border-slate-400 bg-white", tone: "text-slate-600" },
  expired: { label: "Expired", text: "Too old to rely on.", dot: "bg-red-600", tone: "text-red-700" },
};

/** Price source on each fleet line, and the label it carries. */
export const priceSources: { value: string; label: LabelKind }[] = [
  { value: "My estimate", label: "assumption" },
  { value: "Provider quote (in date)", label: "verified" },
  { value: "Quote has expired", label: "expired" },
  { value: "Not known yet", label: "unknown" },
];

export const faqs: Faq[] = [
  { q: "What is commercial / fleet finance?", a: "A general term for ways a business might fund one or more work vehicles. Actual loans, leases, rates and qualifying entities depend on available providers and local requirements." },
  { q: "Can any business qualify?", a: "No. Providers set their own criteria, such as trading history, accounts and credit file. Sole traders, partnerships and companies may be treated differently." },
  { q: "Can I finance just one van?", a: "Often, yes — usually with a business loan or hire purchase. Some fleet programmes need a minimum number of vehicles." },
  { q: "Can I finance used commercial vehicles?", a: "Many providers do, but some limit vehicle age or mileage. Ask before you agree a purchase." },
  { q: "What is the difference between a loan and a lease?", a: "With a loan you own the vehicles. With a lease the lessor owns them and you pay to use them; at the end you may return them, depending on the agreement." },
  { q: "Are quoted prices binding?", a: "Only on the terms and dates a provider states. Prices on this page are your own estimates." },
  { q: "Does this page run a business credit check?", a: "No. Nothing you enter is shared or stored." },
  { q: "Will a director need to guarantee the loan?", a: "Sometimes. Some providers ask for a personal guarantee from a director or owner, depending on the business." },
  { q: "How should I compare total fleet financing cost?", a: "Compare the total over the full term for the whole fleet, including deposits, balloons, end-of-term charges and fees — not just the monthly amount." },
  { q: "Can a fleet include different vehicle classes?", a: "Yes. Add a line for each vehicle type in the fleet builder. Providers may finance them on different terms." },
  { q: "Are upfits and tools financeable?", a: "Sometimes. Racking, conversions and equipment may be included or financed separately — ask the provider." },
  { q: "Are fleet purchases tax deductible?", a: "It depends on your market, structure and business. Ask a qualified tax adviser — this page doesn't give tax advice." },
  { q: "Can I see fleet-wide and per-vehicle totals?", a: "Yes. The fleet builder shows each line and the fleet subtotal, and the business loan illustration shows a per-vehicle monthly amount." },
  { q: "Does a submitted RFQ mean my funding is approved?", a: "No. A request for quote starts a conversation. Sending an enquiry is never an acceptance of terms or an approval." },
  { q: "What if a quote expires?", a: "Mark it as expired in the fleet builder and ask the provider for an updated quote. Expired figures shouldn't be relied on." },
  { q: "What documents might be required?", a: "Typically company accounts, bank statements, ID for directors and details of the vehicles. Share them only through a provider's secure process." },
  { q: "What if I need an electric commercial fleet?", a: "Add electric vans as a separate line. Charging infrastructure and incentives may be funded separately — see EV Finance." },
  { q: "Where do I get help or disclosures?", a: "See Finance Disclosures for who provides finance, or contact the fleet team through Fleets & Enterprise." },
];
