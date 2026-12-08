import type { Faq } from "@/components/ui/FaqSection";

export const costKinds = [
  { icon: "wrench", title: "Scheduled maintenance", text: "Services at set distances or times, from your vehicle's own schedule." },
  { icon: "gauge", title: "Wear items and tyres", text: "Tyres, brake pads and discs, wipers, batteries — replaced as they wear." },
  { icon: "alert", title: "Unscheduled repairs", text: "Faults that can't be planned. Budget a range, not a fixed figure." },
  { icon: "shield", title: "Warranty and service plans", text: "Can cover some costs — only if your plan and the work qualify." },
  { icon: "flag", title: "Safety recalls", text: "Not maintenance. Fixed free by the manufacturer — check officially.", highlight: true },
] as const;

export const powertrainHeads = ["Petrol or diesel", "Hybrid (HEV)", "Plug-in hybrid", "Battery electric"];

export const powertrainTasks: { task: string; cells: [string, string, string, string] }[] = [
  { task: "Engine oil and filter", cells: ["Yes", "Yes", "Yes (less often)", "No"] },
  { task: "Spark plugs, air filters", cells: ["Yes", "Yes", "Yes", "No"] },
  { task: "Brake pads and discs", cells: ["Yes", "Yes — often slower wear", "Yes — often slower wear", "Yes — often slower wear"] },
  { task: "Brake fluid", cells: ["Yes", "Yes", "Yes", "Yes"] },
  { task: "Tyres", cells: ["Yes", "Yes", "Yes", "Yes — can wear faster on heavier cars"] },
  { task: "Coolant", cells: ["Yes", "Yes", "Yes", "Yes — battery cooling too"] },
  { task: "12 V battery", cells: ["Yes", "Yes", "Yes", "Yes"] },
  { task: "High-voltage system checks", cells: ["No", "Yes", "Yes", "Yes"] },
];

export const gbp = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

export const faqs: Faq[] = [
  {
    q: "Does DriverXtra know my car's service schedule?",
    a: "Not yet. No manufacturer schedule source is connected. Use the intervals from your service book or handbook — we never invent due dates.",
  },
  {
    q: "Which comes first, miles or time?",
    a: "Whichever limit you reach first. A car that does few miles can still be due on time, and a high-mileage car can be due long before a year is up.",
  },
  {
    q: "Should I use the severe-use schedule?",
    a: "Only if your handbook's conditions apply — for example mostly short trips, towing, dusty roads or extreme temperatures. Your handbook defines it; we don't decide for you.",
  },
  {
    q: "Do electric cars need no maintenance?",
    a: "No. They skip oil changes and spark plugs, but tyres, brakes, brake fluid, coolant, the 12 V battery and high-voltage checks still matter. No powertrain is maintenance-free.",
  },
  {
    q: "Why is the repair allowance a range?",
    a: "Unscheduled repairs can't be predicted for a single car. A range is more honest than a fixed figure, so it's shown beside the planned total rather than added to it.",
  },
  {
    q: "Why does it say “incomplete” when I leave a cost blank?",
    a: "A blank cost isn't counted as zero. The total shows only the costs you entered and lists what's missing, so it never looks cheaper than it is.",
  },
  {
    q: "Does my warranty cover this?",
    a: "It depends on your warranty or service plan and the work. Many exclude wear items like tyres and brakes. Check your terms before booking.",
  },
  {
    q: "Is this a quote?",
    a: "No. It's a planning tool using your own numbers. For a price, get a written quote from a provider — a quote isn't permission to repair, you decide.",
  },
];
