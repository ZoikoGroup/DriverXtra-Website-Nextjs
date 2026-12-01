import type { Faq } from "@/components/ui/FaqSection";
import type { StatusTone } from "@/components/ui/StatusDot";

export const img = (file: string) => `/images/browse-verified-providers/${file}`;

export const services = [
  "Maintenance & Repair",
  "Diagnostics",
  "Inspection & Appraisal",
  "Tires & Installation",
  "Transport & Shipping",
  "Detailing & Cosmetics",
  "Storage",
] as const;
export type Service = (typeof services)[number];

export const sortOptions = ["Relevance", "Most recently checked", "Name (A–Z)"] as const;
export type SortOption = (typeof sortOptions)[number];

export type VerificationId = "complete" | "partial" | "renewal" | "lapsed" | "incomplete";

export const verificationStatuses: Record<VerificationId, { label: string; tone: StatusTone; meaning: string; current: boolean }> = {
  complete: { label: "Verification checks completed", tone: "green", meaning: "All the checks listed were recorded as current, for the services shown.", current: true },
  partial: { label: "Verified for some services", tone: "green", meaning: "Checks are current for some of the provider's services or areas only.", current: true },
  renewal: { label: "Checks due for renewal", tone: "amber", meaning: "A renewal is due. No current badge is shown until it's completed.", current: false },
  lapsed: { label: "Verification not current", tone: "muted", meaning: "A required check has lapsed. This isn't a finding against the provider.", current: false },
  incomplete: { label: "Checks incomplete", tone: "amber", meaning: "Checks haven't been completed yet.", current: false },
};

export type CheckResult = "Recorded" | "Due for renewal" | "Lapsed" | "Not yet recorded";

export const checkNames = ["Business identity", "Trading address", "Liability insurance", "Technician qualifications", "Service area"] as const;
export type CheckName = (typeof checkNames)[number];

export type ExampleProvider = {
  id: string;
  name: string;
  town: string;
  services: Service[];
  /** Services the current checks cover, when only some are verified. */
  verifiedFor?: Service[];
  mobile: boolean;
  premises: boolean;
  status: VerificationId;
  checkedOn: string;
  checks: Record<CheckName, CheckResult>;
  image?: string;
};

const allRecorded: Record<CheckName, CheckResult> = {
  "Business identity": "Recorded",
  "Trading address": "Recorded",
  "Liability insurance": "Recorded",
  "Technician qualifications": "Recorded",
  "Service area": "Recorded",
};

export const exampleProviders: ExampleProvider[] = [
  {
    id: "auto-care",
    name: "Example Auto Care",
    town: "Leeds",
    services: ["Maintenance & Repair", "Diagnostics"],
    mobile: false,
    premises: true,
    status: "complete",
    checkedOn: "2026-10-14",
    checks: allRecorded,
    image: img("example-auto-care.webp"),
  },
  {
    id: "northside",
    name: "Northside Diagnostics",
    town: "Bradford",
    services: ["Diagnostics", "Inspection & Appraisal"],
    verifiedFor: ["Diagnostics"],
    mobile: true,
    premises: true,
    status: "partial",
    checkedOn: "2026-10-02",
    checks: { ...allRecorded, "Technician qualifications": "Not yet recorded" },
    image: img("northside-diagnostics.webp"),
  },
  {
    id: "tyre-centre",
    name: "Sample Tyre Centre",
    town: "Leeds",
    services: ["Tires & Installation"],
    mobile: true,
    premises: true,
    status: "complete",
    checkedOn: "2026-10-21",
    checks: allRecorded,
    image: img("sample-tyre-centre.webp"),
  },
  {
    id: "transport",
    name: "Example Vehicle Transport",
    town: "Leeds",
    services: ["Transport & Shipping"],
    mobile: true,
    premises: false,
    status: "complete",
    checkedOn: "2026-10-09",
    checks: { ...allRecorded, "Technician qualifications": "Not yet recorded" },
    image: img("example-vehicle-transport.webp"),
  },
  {
    id: "body-shop",
    name: "Sample Body Repairs",
    town: "Wakefield",
    services: ["Maintenance & Repair", "Detailing & Cosmetics"],
    mobile: false,
    premises: true,
    status: "renewal",
    checkedOn: "2025-11-28",
    checks: { ...allRecorded, "Liability insurance": "Due for renewal" },
  },
  {
    id: "storage",
    name: "Example Secure Storage",
    town: "Huddersfield",
    services: ["Storage"],
    mobile: false,
    premises: true,
    status: "lapsed",
    checkedOn: "2025-08-03",
    checks: { ...allRecorded, "Liability insurance": "Lapsed" },
  },
  {
    id: "mobile-valet",
    name: "Example Mobile Valeting",
    town: "Leeds",
    services: ["Detailing & Cosmetics"],
    mobile: true,
    premises: false,
    status: "incomplete",
    checkedOn: "2026-11-18",
    checks: { ...allRecorded, "Liability insurance": "Not yet recorded", "Service area": "Not yet recorded" },
  },
];

export const faqs: Faq[] = [
  {
    q: "What does “verified” mean?",
    a: "It indicates specified checks are recorded as current for stated services/market. The actual checks and limits must be explained; it is not a guarantee.",
  },
  { q: "Does verification guarantee a safe repair?", a: "No. Verification records specific checks about a business. It doesn't guarantee the quality or safety of any work." },
  { q: "Do all verified providers have a licence?", a: "Not every service needs a licence. Where one is required and checked, it's listed under View checks." },
  { q: "Does “insured” mean my loss is covered?", a: "No. It means the provider's own liability insurance was recorded. Whether it covers a particular loss depends on their policy." },
  { q: "How often is provider status checked?", a: "Checks have their own renewal dates. Statuses on this page are refreshed when the page loads, not continuously." },
  { q: "Can a verified provider lose its status?", a: "Yes. If a required check lapses or is due for renewal, the current badge is removed until it's renewed." },
  { q: "Can I browse without an account?", a: "Yes. You can browse and compare providers without signing in." },
  { q: "Must I share my precise location?", a: "No. Enter a town, city or area instead. Results don't need your exact location." },
  { q: "Why are there no verified providers nearby?", a: "There may be none with current checks in your area yet. Try a wider area, or untick “Only currently verified”." },
  { q: "Are ratings the same as verification?", a: "No. Ratings reflect customer opinions; verification records specific checks. Ratings aren't used to sort this list." },
  { q: "Can a provider pay to be verified?", a: "No. Verification depends on checks, not payment, and there's no paid placement on this list." },
  { q: "Can I book straight from this list?", a: "No. Contact or request a service from the provider directly. Nothing is booked from this page." },
  { q: "Is the quoted price final?", a: "No. Prices are only final once the provider confirms the work, parts and any fees." },
  { q: "What if a provider claims the badge is wrong?", a: "Providers can ask for their checks to be reviewed through the provider dispute process." },
  { q: "How do I report inaccurate information?", a: "Use Report a Listing and tell us which provider and what seems wrong." },
  { q: "Will my documents be displayed publicly?", a: "No. Only the check results and dates are shown — never the documents themselves." },
  { q: "Why has a provider disappeared?", a: "Their checks may have lapsed while “Only currently verified” is ticked, or they may have left the platform." },
  { q: "Does DriverXtra endorse these providers?", a: "No. Verification records checks; it isn't an endorsement or recommendation." },
];
