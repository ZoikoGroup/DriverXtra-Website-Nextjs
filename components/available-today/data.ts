import type { Faq } from "@/components/ui/FaqSection";

export const services = ["Maintenance & Repair", "Tires & Installation", "Diagnostics", "Detailing & Cosmetics"] as const;
export type Service = (typeof services)[number];

export const timesOfDay = [
  { id: "any", label: "Any time today" },
  { id: "morning", label: "Morning (before 12:00)" },
  { id: "afternoon", label: "Afternoon (12:00–17:00)" },
  { id: "evening", label: "Evening (after 17:00)" },
] as const;
export type TimeOfDay = (typeof timesOfDay)[number]["id"];

export const sortOptions = ["Relevance", "Earliest time", "Nearest", "Recently checked"] as const;
export type SortOption = (typeof sortOptions)[number];

export type StatusId = "available" | "open" | "request" | "stale" | "none";

export const statuses: Record<StatusId, { label: string; tone: "green" | "amber" | "muted"; means: string; action: string }> = {
  available: {
    label: "Available today — time to confirm",
    tone: "green",
    means: "The provider shared specific times today, checked recently.",
    action: "Request a time. It's not booked until they accept.",
  },
  open: {
    label: "Open now — availability not confirmed",
    tone: "amber",
    means: "Their hours say they're open, but no specific times are shared.",
    action: "Contact or request — there may be no capacity.",
  },
  request: {
    label: "Request a time",
    tone: "muted",
    means: "They accept requests but don't publish times.",
    action: "Send a request and wait for a reply.",
  },
  stale: {
    label: "Availability needs rechecking",
    tone: "muted",
    means: "The last check is too old to rely on.",
    action: "Recheck, or try another provider.",
  },
  none: {
    label: "No times left today",
    tone: "muted",
    means: "The provider's schedule has no times left today.",
    action: "Try another day or another provider.",
  },
};

export type ExampleProvider = {
  id: string;
  name: string;
  town: string;
  /** Postcode areas the town falls in, for postcode-area searches. */
  postcodeAreas: string[];
  lat: number;
  lng: number;
  service: Service;
  status: StatusId;
  /** Minutes since availability was last checked. */
  checkedMinsAgo: number;
  /** "HH:MM", only for providers that shared specific times. */
  slots: string[];
};

export const exampleProviders: ExampleProvider[] = [
  { id: "auto-care", name: "Example Auto Care", town: "Leeds", postcodeAreas: ["LS"], lat: 53.8, lng: -1.549, service: "Maintenance & Repair", status: "available", checkedMinsAgo: 4, slots: ["11:15", "12:45", "15:00"] },
  { id: "tyre-centre", name: "Sample Tyre Centre", town: "Leeds", postcodeAreas: ["LS"], lat: 53.79, lng: -1.53, service: "Tires & Installation", status: "available", checkedMinsAgo: 9, slots: ["10:45", "12:00"] },
  { id: "northside", name: "Northside Diagnostics", town: "Bradford", postcodeAreas: ["BD"], lat: 53.795, lng: -1.759, service: "Diagnostics", status: "open", checkedMinsAgo: 6, slots: [] },
  { id: "mobile", name: "Example Mobile Mechanics", town: "Wakefield", postcodeAreas: ["WF"], lat: 53.683, lng: -1.499, service: "Maintenance & Repair", status: "request", checkedMinsAgo: 12, slots: [] },
  { id: "detailing", name: "Sample Detailing Co.", town: "Leeds", postcodeAreas: ["LS"], lat: 53.81, lng: -1.56, service: "Detailing & Cosmetics", status: "stale", checkedMinsAgo: 180, slots: [] },
  { id: "inspections", name: "Example Inspections", town: "Leeds", postcodeAreas: ["LS"], lat: 53.805, lng: -1.54, service: "Diagnostics", status: "none", checkedMinsAgo: 3, slots: [] },
];

export const faqs: Faq[] = [
  {
    q: "What does Available Today mean?",
    a: "It means the platform has current evidence of same-day provider availability, if supported in your area. A time is not booked until accepted.",
  },
  { q: "Is “Open now” the same as a free appointment?", a: "No. Open now only means their opening hours say they're open. They may have no capacity left." },
  { q: "Why does a time show a different date?", a: "Times are shown in the provider's local time. If you're in a different time zone, or it's close to midnight, the date may differ." },
  { q: "Can I browse without location permission?", a: "Yes. Enter a town, city or postcode area instead. Location is optional, rounded and never saved." },
  { q: "Why did an available time disappear?", a: "Someone else may have requested it, or the provider updated their schedule. Times are rechecked regularly." },
  { q: "Is a request a confirmed booking?", a: "No. A request is only confirmed when the provider accepts it." },
  { q: "Does Available Today guarantee same-day repair?", a: "No. A same-day time is for the provider to see your vehicle. How long the work takes depends on what's needed." },
  { q: "Are every provider's credentials verified?", a: "No. Check each provider's verification status, and what it covers, on their profile." },
  { q: "Can I choose any service type?", a: "You can filter by the service categories shown. Not every provider offers every service." },
  { q: "Can I reserve multiple vehicles?", a: "Send a separate request for each vehicle, or tell the provider in your request. They'll confirm what they can fit in." },
  { q: "Will the listed time change?", a: "It can. Until the provider accepts, a time may be taken or changed." },
  { q: "Are prices always final?", a: "No. Prices are only final once the provider confirms the work, parts and any fees." },
  { q: "What if I need emergency assistance?", a: "If you're broken down or unsafe, contact roadside assistance or emergency services. This page isn't for emergencies." },
  { q: "Can I book without an account?", a: "You can browse without one. Sending a request may need you to sign in so the provider can reply." },
  { q: "How do I change or cancel?", a: "Contact the provider through your request. Their cancellation terms apply." },
  { q: "What if the search fails?", a: "Try again, or widen your area. If location doesn't work, type a town or postcode area instead." },
  { q: "Why is a provider nearby but not in results?", a: "They may not share availability, may not offer the service you chose, or may have no times left today." },
  { q: "Does the platform guarantee a provider result?", a: "No. Results depend on which providers share availability in your area." },
];
