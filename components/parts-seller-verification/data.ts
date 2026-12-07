export type BadgeMeaningRow = {
  dontAssume: string;
  whatsTrue: string;
};

export const BADGE_MEANING_ROWS: BadgeMeaningRow[] = [
  {
    dontAssume: "Every part from this seller is genuine",
    whatsTrue: "The seller met platform checks for the categories shown.",
  },
  {
    dontAssume: "A part is safe and has no recalls",
    whatsTrue: "Product safety and recalls are checked separately and may be incomplete.",
  },
  {
    dontAssume: "A part will fit your car",
    whatsTrue: "Fitment is a separate, listing-specific check.",
  },
  {
    dontAssume: "The seller is manufacturer-authorized",
    whatsTrue: "Only stated for a named brand where separately evidenced.",
  },
  {
    dontAssume: "Your payment is protected",
    whatsTrue: "Seller checks add no payment, escrow or warranty protection.",
  },
];

export type SellerStatusKey = "verified" | "limited" | "not_verified" | "unavailable";

export const SELLER_STATUS_OPTIONS: { key: SellerStatusKey; label: string }[] = [
  { key: "verified", label: "Verified" },
  { key: "limited", label: "Limited" },
  { key: "not_verified", label: "Not verified" },
  { key: "unavailable", label: "Unavailable" },
];

export type ScopeRow = {
  category: string;
  condition: string;
  country: string;
};

export const VERIFIED_SCOPE_ROWS: ScopeRow[] = [
  {
    category: "Routine maintenance parts",
    condition: "New",
    country: "United Kingdom",
  },
  {
    category: "Cosmetic and body accessories",
    condition: "New",
    country: "United Kingdom",
  },
];

export type ListingCategoryOption = {
  value: string;
  label: string;
  inScope: boolean;
  itemTitle: string;
};

export const LISTING_CATEGORY_OPTIONS: ListingCategoryOption[] = [
  {
    value: "routine-maintenance",
    label: "Routine maintenance parts",
    inScope: true,
    itemTitle: "Routine maintenance parts — sample item",
  },
  {
    value: "cosmetic-accessories",
    label: "Cosmetic and body accessories",
    inScope: true,
    itemTitle: "Cosmetic and body accessories — sample item",
  },
  {
    value: "safety-critical",
    label: "Safety-critical parts (brakes / airbags)",
    inScope: false,
    itemTitle: "Safety-critical parts — sample item",
  },
  {
    value: "used-electronics",
    label: "Used electronics",
    inScope: false,
    itemTitle: "Used electronics — sample item",
  },
];

export type PartRiskBandRow = {
  band: string;
  examples: string;
  treatmentLines: string[];
  dotClass: string;
  textClass: string;
};

export const PART_RISK_BANDS: PartRiskBandRow[] = [
  {
    band: "Safety-critical",
    examples: "Airbags, seatbelts, braking, steering",
    treatmentLines: [
      "Not eligible automatically — specialist review and",
      "provenance needed",
    ],
    dotClass: "bg-[#B42318]",
    textClass: "text-[#B42318]",
  },
  {
    band: "Potentially regulated",
    examples: "Catalytic converters, EV high-voltage batteries",
    treatmentLines: ["Legality and handling checked per country"],
    dotClass: "bg-[#C98200]",
    textClass: "text-[#7A5200]",
  },
  {
    band: "Condition-sensitive",
    examples: "Used electronics, crash-repaired structural parts",
    treatmentLines: ["Condition, source and traceability disclosed"],
    dotClass: "bg-[#C98200]",
    textClass: "text-[#7A5200]",
  },
  {
    band: "Conventional",
    examples: "Maintenance items, cosmetic accessories",
    treatmentLines: ["Proportionate checks — never assumed safe"],
    dotClass: "border border-[#98A2B3] bg-white",
    textClass: "text-[#4A5670]",
  },
];

export type PartsSellerFaqItem = {
  q: string;
  aLines: string[];
};

export const PARTS_SELLER_FAQS: PartsSellerFaqItem[] = [
  {
    q: "What does Parts Seller Verified mean?",
    aLines: [
      "The seller met DriverXtra's checks of its business, supply sources and controls for the",
      "categories and countries shown, on the date shown.",
    ],
  },
  {
    q: "Does it mean every part is genuine?",
    aLines: [
      "No. Verification checks the seller's business, supply sources, and controls for the stated categories, not every individual item listed. Manufacturer authorization is only stated for a named brand where separately evidenced.",
    ],
  },
  {
    q: "Does it mean a part will fit my car?",
    aLines: [
      "No. Fitment is a separate, listing-specific check. Always verify vehicle compatibility on the listing (or by VIN) before ordering.",
    ],
  },
  {
    q: "Is the seller authorized by the manufacturer?",
    aLines: [
      "Not unless explicitly stated for a named brand and separately evidenced. A general Parts Seller Verified badge does not imply OEM or brand authorization.",
    ],
  },
  {
    q: "Are safety-critical parts covered?",
    aLines: [
      "Safety-critical parts such as airbags, seatbelts, braking, and steering components are not eligible automatically and require specialist review and provenance.",
    ],
  },
  {
    q: "Does the badge protect my payment?",
    aLines: [
      "No. Seller checks add no payment, escrow, or warranty protection. Review checkout terms and payment protection disclosures separately.",
    ],
  },
  {
    q: "Why does a verified seller's listing show no badge?",
    aLines: [
      "The badge only appears on listings whose part category, condition, and country fall inside the seller's verified scope. Listings outside that scope do not display the badge.",
    ],
  },
  {
    q: "How do I report a counterfeit or unsafe part?",
    aLines: [
      "Use Report a Listing or Report Fraud to flag suspected counterfeit parts, safety-critical concerns, or inaccurate seller claims for review.",
    ],
  },
];
