import type { Faq } from "@/components/ui/FaqSection";

export const productTypes = [
  {
    title: "Insurance add-on",
    text: "Also called an endorsement or rider. Part of an insurance policy and covered by insurance rules.",
  },
  {
    title: "Service contract",
    text: "A separate agreement for a service, like breakdown help. It may not be insurance at all.",
  },
  {
    title: "Finance product",
    text: "Linked to a loan or lease, such as a gap waiver. Not physical-damage cover.",
  },
] as const;

export type AddOnId = "roadside" | "rental" | "glass" | "new-car";

export type AddOn = {
  id: AddOnId;
  name: string;
  kind: string;
  text: string;
  image: string;
  alt: string;
  questions: string[];
};

export const addOns: AddOn[] = [
  {
    id: "roadside",
    name: "Roadside assistance",
    kind: "Insurance add-on or service contract",
    text: "Help if you break down — towing, jump-starts, lock-outs. Some send help; others reimburse you afterwards.",
    image: "/images/optional-protection/roadside-assistance.webp",
    alt: "A driver's hands on a steering wheel at dusk",
    questions: [
      "Does help come to me, or do I pay and claim back?",
      "Is there a limit on tow distance or call-outs per year?",
      "Does it cover me at home, or only away from home?",
    ],
  },
  {
    id: "rental",
    name: "Rental or courtesy car",
    kind: "Insurance add-on",
    text: "A temporary car while yours is repaired after a covered claim.",
    image: "/images/optional-protection/rental-courtesy-car.webp",
    alt: "A grey coupe parked in low light",
    questions: [
      "Is there a daily limit or a maximum number of days?",
      "What size of car is provided?",
      "Does it apply after theft, or only after an accident?",
    ],
  },
  {
    id: "glass",
    name: "Glass cover",
    kind: "Insurance add-on",
    text: "Windscreen and window repair or replacement, sometimes with a lower or separate excess.",
    image: "/images/optional-protection/glass-cover.webp",
    alt: "A dark saloon car driving on a motorway",
    questions: [
      "What is the glass excess, and is a repair free?",
      "Do I have to use an approved repairer?",
      "Are sunroofs and camera recalibration included?",
    ],
  },
  {
    id: "new-car",
    name: "New-car or replacement cover",
    kind: "Insurance add-on",
    text: "May replace a nearly new car with a new one after a total loss, instead of paying market value.",
    image: "/images/optional-protection/new-car-replacement.webp",
    alt: "The front of a dark sports car under an overcast sky",
    questions: [
      "How old can the car be, and how many owners?",
      "Is there a mileage limit?",
      "What happens if the same model isn't available?",
    ],
  },
];

export const quoteStatuses = ["Not recorded", "Included", "Optional extra", "Not offered", "Not sure"] as const;
export type QuoteStatus = (typeof quoteStatuses)[number];

export const periods = ["year", "month", "one-off"] as const;
export type Period = (typeof periods)[number];

export type ExistingCoverId = "breakdown" | "manufacturer" | "card" | "main-policy";

export const existingCover: { id: ExistingCoverId; label: string; overlap: string }[] = [
  {
    id: "breakdown",
    label: "Separate breakdown cover",
    overlap: "Roadside assistance may duplicate the breakdown cover you already pay for.",
  },
  {
    id: "manufacturer",
    label: "Manufacturer roadside assistance (often with new cars)",
    overlap: "New cars often include roadside help for a set period — check when yours ends.",
  },
  {
    id: "card",
    label: "A credit-card or bank-account benefit",
    overlap: "Some cards and accounts include breakdown or rental benefits — check the limits and who is covered.",
  },
  {
    id: "main-policy",
    label: "Cover already in my main policy",
    overlap: "Glass cover or a courtesy car may already be part of your main policy — check the schedule before adding it again.",
  },
];

export const restrictions = [
  { title: "Ride-hailing and delivery", text: "Add-ons may not apply while working, unless declared." },
  { title: "Business use", text: "Commercial use may need different products altogether." },
  { title: "Electric vehicles", text: "Roadside help may differ for EVs, for example towing instead of fuel delivery." },
  { title: "Start dates", text: "Some add-ons have waiting periods and don't cover anything that happened before they started." },
] as const;

export const faqs: Faq[] = [
  {
    q: "What is optional protection?",
    a: "Extras you can choose on top of a main policy or finance agreement — such as roadside assistance, a courtesy car or glass cover. Each has its own terms, limits and cost.",
  },
  {
    q: "Is optional protection automatically included?",
    a: "No. Some policies include certain extras as standard, but many are optional. Check the policy schedule to see what you actually have.",
  },
  {
    q: "Is comprehensive insurance the same as all add-ons?",
    a: "No. Comprehensive cover is a level of main cover. Extras like roadside help or new-car replacement are usually separate, even on comprehensive policies.",
  },
  {
    q: "Is collision cover required to buy roadside assistance?",
    a: "Not usually. Roadside assistance is often sold separately, though some insurers only offer certain add-ons with certain levels of cover.",
  },
  {
    q: "Does roadside assistance always send a tow truck?",
    a: "No. Some plans send help directly; others ask you to arrange it and claim back. Tow distance and the number of call-outs can be limited.",
  },
  {
    q: "When does rental cover pay?",
    a: "Usually only after a covered claim, while your car is being repaired. There may be daily limits, a maximum number of days, or a set car size.",
  },
  {
    q: "Are glass repairs always covered without excess?",
    a: "Not always. Some policies waive the excess for repairs but charge one for replacements, and may require an approved repairer.",
  },
  {
    q: "What is new-car replacement coverage?",
    a: "If a nearly new car is written off, it may be replaced with a new one instead of paying market value. Age, mileage and ownership limits often apply.",
  },
  {
    q: "What does GAP cover?",
    a: "Gap protection may cover the difference between an insurance payout and what you owe or paid after a total loss. It doesn't repair your car, and it may be insurance or a finance waiver depending on the market.",
  },
  {
    q: "Can I have overlapping protection?",
    a: "Yes, and it's common — for example breakdown cover from a bank account and roadside assistance on a policy. You usually can't claim twice for the same event, so check before paying for both.",
  },
  {
    q: "Will optional protection change my premium?",
    a: "Usually, yes. Each add-on normally has its own cost, shown separately or built into the total. Ask for the price of each one.",
  },
  {
    q: "Can it be financed with my vehicle loan?",
    a: "Some products can be added to a loan, which means you pay interest on them. Paying separately may cost less overall.",
  },
  {
    q: "Can I add or remove protection later?",
    a: "Often, but not always. Some add-ons can only be bought at the start, and cancellation refunds vary. Check the cancellation terms.",
  },
  {
    q: "Does choosing an option mean I am covered now?",
    a: "No. Cover only starts when the provider confirms it in writing. Nothing on this page buys or starts any protection.",
  },
  {
    q: "Does an add-on ensure a claim will be approved?",
    a: "No. Claims are assessed against the terms, limits and exclusions in the contract.",
  },
  {
    q: "Is it available for commercial or rideshare use?",
    a: "Sometimes, but it may need declaring or a different product. Add-ons may not apply while working unless your use is declared.",
  },
  {
    q: "What if my market or provider is not listed?",
    a: "Availability varies by market and provider. Use the questions on this page to check directly with the provider.",
  },
  {
    q: "Where can I find disputes or help?",
    a: "Start with the provider's complaints process. Our Insurance Help and Insurance Disclosures pages explain the next steps.",
  },
];
