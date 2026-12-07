export type ReportAnswerCard = {
  label: string;
  dotClass: string;
  textClass: string;
  lines: string[];
};

export const FOUR_REPORT_ANSWERS: ReportAnswerCard[] = [
  {
    label: "Record reported",
    dotClass: "bg-[#0F7B55]",
    textClass: "text-[#0F7B55]",
    lines: ["A source reported an event —", "shown with its date and source."],
  },
  {
    label: "No record reported",
    dotClass: "border border-[#98A2B3] bg-white",
    textClass: "text-[#4A5670]",
    lines: [
      "A covered source was checked",
      "and returned nothing of that",
      "type, as of a stated time.",
    ],
  },
  {
    label: "Not covered",
    dotClass: "border border-[#98A2B3] bg-white",
    textClass: "text-[#4A5670]",
    lines: [
      "No source was checked for this",
      "type. You know nothing either",
      "way.",
    ],
  },
  {
    label: "Source unavailable",
    dotClass: "bg-[#B42318]",
    textClass: "text-[#B42318]",
    lines: ["The source couldn't be", "reached. Nothing is assumed."],
  },
];

export type ScenarioKey = "full" | "partial" | "disagree";
export type VinMatchKey = "match" | "mismatch";

export type MileageRow = {
  date: string;
  reading: string;
  source: string;
  anomalyNote?: string;
};

export const EXAMPLE_MILEAGE_ROWS: MileageRow[] = [
  { date: "Mar 2021", reading: "12,410 mi", source: "Service record" },
  { date: "Apr 2022", reading: "21,980 mi", source: "MOT test" },
  {
    date: "Apr 2023",
    reading: "19,200 mi",
    source: "MOT test",
    anomalyNote: "Lower than previous",
  },
  { date: "Apr 2024", reading: "38,560 mi", source: "MOT test" },
];

export type SourceLimitRow = {
  source: string;
  canShow: string;
  cantShow: string;
};

export const SOURCES_AND_LIMITS: SourceLimitRow[] = [
  {
    source: "VIN decode",
    canShow: "Make, model, year and specification",
    cantShow: "Ownership or the car's condition",
  },
  {
    source: "Title or registration records",
    canShow: "A specific brand reported by an authority",
    cantShow: "That no other jurisdiction has a record",
  },
  {
    source: "Mileage readings",
    canShow: "A dated reading and any anomaly",
    cantShow: "Fraud, from a discrepancy alone",
  },
  {
    source: "Insurance or accident data",
    canShow: "A reported loss or incident",
    cantShow: "Every crash, the damage extent or repair quality",
  },
  {
    source: "Official recall source",
    canShow: "Open recalls as of a check time",
    cantShow: "That future recalls won't happen",
  },
  {
    source: "Seller documents",
    canShow: "The seller's claim, awaiting checks",
    cantShow: "The same weight as an independent record",
  },
  {
    source: "Independent inspection",
    canShow: "What an inspector found on a date",
    cantShow: "The vehicle's history or future reliability",
  },
];

export const BEFORE_YOU_BUY_ITEMS: string[] = [
  "Match the VIN on the car, the logbook and the listing",
  "Get an independent inspection from a qualified mechanic",
  "Check recalls with the official authority for your country",
  "Ask about any mileage discrepancy and see service records",
  "Never pay before you've seen the car and its documents",
];

export const OFFICIAL_SOURCE_LINKS = [
  {
    label: "GOV.UK: Check MOT history",
    href: "https://www.gov.uk/check-mot-history",
  },
  {
    label: "GOV.UK: Check a vehicle recall",
    href: "https://www.gov.uk/check-vehicle-recall",
  },
  {
    label: "NHTSA: Recalls (US)",
    href: "https://www.nhtsa.gov/recalls",
  },
  {
    label: "NMVTIS (US)",
    href: "https://vehiclehistory.bja.ojp.gov/",
  },
];

export type VehicleHistoryFaqItem = {
  q: string;
  aLines: string[];
};

export const VEHICLE_HISTORY_FAQS: VehicleHistoryFaqItem[] = [
  {
    q: "Does DriverXtra provide vehicle history reports?",
    aLines: [
      "Not yet. No history provider is connected. This page explains how history information",
      "would be shown, and what it can and can't tell you.",
    ],
  },
  {
    q: "What does “No record reported” mean?",
    aLines: [
      "It means a covered source was checked as of the stated date and time and returned nothing of that type. It does not prove an event never happened or wasn't reported elsewhere.",
    ],
  },
  {
    q: "What's the difference between “no record” and “not covered”?",
    aLines: [
      "“No record reported” means an applicable source was queried and returned no entry. “Not covered” means no source was queried for that category at all, so nothing is known either way.",
    ],
  },
  {
    q: "If no records are reported, is the car guaranteed?",
    aLines: [
      "No. History reports only reflect events reported to the checked sources. Unreported damage, mechanical wear, and current condition require a physical, independent inspection.",
    ],
  },
  {
    q: "Why might mileage readings disagree?",
    aLines: [
      "A lower reading could reflect a clerical typo (such as transposed digits or miles vs. kilometres) or odometer tampering. A discrepancy is a reason to ask questions and check service records — not proof of fraud by itself.",
    ],
  },
  {
    q: "What if the VIN doesn't match?",
    aLines: [
      "Stop and verify the VIN directly on the vehicle's chassis/windscreen plate and registration logbook before proceeding. Do not pay if the VIN on the car, documents, and listing don't match.",
    ],
  },
  {
    q: "Can a seller change a history record?",
    aLines: [
      "No. A seller can update an incorrect VIN on their listing or submit evidence to challenge a record, but only the underlying reporting source can correct its own record.",
    ],
  },
  {
    q: "Where do I check recalls?",
    aLines: [
      "Always check official national recall databases directly — such as GOV.UK in the United Kingdom or NHTSA in the United States — as recall status can change after a report was generated.",
    ],
  },
];
