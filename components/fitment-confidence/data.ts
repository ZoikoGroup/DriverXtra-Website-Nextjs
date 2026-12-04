export type FitmentResultRow = {
  label: string;
  meaning: string;
  dotClass: string;
  textClass: string;
};

export const FITMENT_RESULTS: FitmentResultRow[] = [
  {
    label: "Compatible with the selected configuration",
    meaning:
      "Listed as compatible, from a named source and date. Check qualifiers like disc size.",
    dotClass: "bg-[#0F7B55]",
    textClass: "text-[#0F7B55]",
  },
  {
    label: "Not compatible",
    meaning: "Listed as incompatible — the reason is shown.",
    dotClass: "bg-[#B42318]",
    textClass: "text-[#B42318]",
  },
  {
    label: "More vehicle details needed",
    meaning: "The answer depends on details like engine or brake size.",
    dotClass: "bg-[#C98200]",
    textClass: "text-[#7A5200]",
  },
  {
    label: "Conflicting information",
    meaning: "Sources disagree, so compatibility can't be confirmed yet.",
    dotClass: "bg-[#B42318]",
    textClass: "text-[#B42318]",
  },
  {
    label: "Not checked",
    meaning:
      "No data covers this vehicle or market. Not the same as incompatible.",
    dotClass: "border border-[#98A2B3] bg-white",
    textClass: "text-[#4A5670]",
  },
  {
    label: "Seller-reported",
    meaning: "The seller says it fits — not independently verified.",
    dotClass: "bg-[#C98200]",
    textClass: "text-[#7A5200]",
  },
  {
    label: "Needs safety review",
    meaning: "A safety-critical part needs extra review for this vehicle.",
    dotClass: "bg-[#B42318]",
    textClass: "text-[#B42318]",
  },
  {
    label: "Temporarily unavailable",
    meaning: "The check couldn't run. No result is shown.",
    dotClass: "border border-[#98A2B3] bg-white",
    textClass: "text-[#4A5670]",
  },
];

export type FitmentSourceCard = {
  icon: "catalog" | "seller" | "vehicle";
  title: string;
  lines: string[];
};

export const FITMENT_SOURCE_CARDS: FitmentSourceCard[] = [
  {
    icon: "catalog",
    title: "Catalog application data",
    lines: [
      "From the part maker or an approved catalog",
      "provider, with the date it was published. The",
      "strongest source.",
    ],
  },
  {
    icon: "seller",
    title: "Seller-reported",
    lines: [
      "What the seller says. Shown separately and",
      "marked as not independently verified.",
    ],
  },
  {
    icon: "vehicle",
    title: "Your vehicle details",
    lines: [
      "From My Garage or what you enter. A",
      "registration or VIN alone doesn't prove the",
      "factory configuration.",
    ],
  },
];

export const SELLER_FITMENT_NEEDED: string[] = [
  "Manufacturer part number and brand",
  "Application data from a named catalog source, with its date",
  "Qualifiers — engine, brake size, trim, production dates",
];

export const SELLER_FITMENT_DISALLOWED: string[] = [
  "“Fits all” or “universal fit” claims",
  "Marking your own data as verified",
  "Copying another seller's fitment without a source",
];

export type FitmentFaqItem = {
  q: string;
  aLines: string[];
};

export const FITMENT_FAQS: FitmentFaqItem[] = [
  {
    q: "What does a compatible result mean?",
    aLines: [
      "The part is listed as compatible with the vehicle configuration you selected, according",
      "to the source shown and the date it was checked.",
    ],
  },
  {
    q: "Is fitment guaranteed?",
    aLines: [
      "No. Fitment confidence reflects what the named catalog source or seller reported for the selected configuration as of the stated date. Always confirm qualifiers such as brake disc diameter, trim, and production date before installation.",
    ],
  },
  {
    q: "Why do I need to choose my engine or brake size?",
    aLines: [
      "The same vehicle make, model, and year can ship from the factory with different brake discs, calipers, or suspension options depending on engine and trim. Without those qualifiers, compatibility cannot be narrowed down accurately.",
    ],
  },
  {
    q: "What does “not checked” mean?",
    aLines: [
      "It means no catalog or application data covers that vehicle or market yet. “Not checked” is not the same as incompatible.",
    ],
  },
  {
    q: "What if the seller says it fits?",
    aLines: [
      "Seller-reported fitment is shown separately from catalog application data and marked as not independently verified.",
    ],
  },
  {
    q: "My car is modified — will it fit?",
    aLines: [
      "Standard catalog fitment assumes factory specification. If your vehicle has upgraded brakes, suspension, or aftermarket changes, factory fitment data does not apply and you should verify measurements or consult a specialist.",
    ],
  },
  {
    q: "What happens if I change my vehicle at checkout?",
    aLines: [
      "Fitment status is tied to the specific vehicle configuration you checked. Switching vehicles at checkout requires re-checking compatibility against the updated configuration.",
    ],
  },
  {
    q: "The part didn't fit — what now?",
    aLines: [
      "Do not force-fit a part — especially a safety-critical component such as brakes. Review the seller's returns process and, if the listing misrepresented fitment, raise a case through Disputes & Appeals.",
    ],
  },
];
