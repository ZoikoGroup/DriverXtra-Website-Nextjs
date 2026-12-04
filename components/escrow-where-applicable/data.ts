export type EscrowTimelineStep = {
  label: string;
  lines: string[];
};

export const ESCROW_TIMELINE_STEPS: EscrowTimelineStep[] = [
  {
    label: "Terms agreed",
    lines: [
      "You and the seller accepted escrow terms version ESC-DEMO-1, including fees and a 72-hour",
      "inspection period.",
    ],
  },
  {
    label: "Funding verification pending",
    lines: [
      "You initiated payment toward the licensed escrow provider's account. The provider is verifying receipt and settlement before confirming funds are held.",
    ],
  },
  {
    label: "Funds held by provider",
    lines: [
      "The escrow provider confirmed the funds are held in a dedicated account. The seller has not been paid yet.",
    ],
  },
  {
    label: "Inspection period",
    lines: [
      "The item or vehicle has arrived. Your 72-hour inspection period is active so you can confirm it matches the agreed terms or raise a dispute.",
    ],
  },
  {
    label: "Release pending",
    lines: [
      "Release conditions were met or the inspection window closed without an open dispute. The provider is processing payout to the seller.",
    ],
  },
  {
    label: "Released by provider",
    lines: [
      "The escrow provider confirmed funds were released to the seller under the agreed terms.",
    ],
  },
];

export const ESCROW_WOULD_ITEMS: string[] = [
  "Hold your payment with an independent, licensed provider",
  "Release it only under the conditions you both agreed",
  "Give you a set period to inspect and raise a dispute",
];

export const ESCROW_WOULDNT_ITEMS: string[] = [
  "Guarantee a refund or any dispute outcome",
  "Check the vehicle's condition, history or title",
  "Cover payments made outside the DriverXtra transaction",
  "Make fees free — any fees would be shown before you agree",
];

export type EscrowCompareRow = {
  label: string;
  escrow: string;
  standard: string;
  finance: string;
};

export const ESCROW_COMPARE_ROWS: EscrowCompareRow[] = [
  {
    label: "Who holds the money",
    escrow: "A licensed escrow provider",
    standard: "The payment processor, then the seller",
    finance: "The lender pays the seller",
  },
  {
    label: "When the seller is paid",
    escrow: "When agreed conditions are met",
    standard: "Usually soon after payment",
    finance: "When the loan is completed",
  },
  {
    label: "Inspection period",
    escrow: "Yes, if the agreement includes one",
    standard: "Depends on the seller",
    finance: "Depends on the seller",
  },
  {
    label: "Is it insurance?",
    escrow: "No",
    standard: "No",
    finance: "No",
  },
];

export const ESCROW_SCAM_SIGNS: string[] = [
  "A seller sends you an escrow website or email link",
  "You're asked to pay by bank transfer, gift card or crypto “into escrow”",
  "An “agent” says they'll hold the car until you pay",
  "The escrow site isn't reached from inside your DriverXtra transaction",
  "Pressure to pay fast before you can check anything",
];

export type EscrowFaqItem = {
  q: string;
  aLines: string[];
};

export const ESCROW_FAQS: EscrowFaqItem[] = [
  {
    q: "Does DriverXtra offer escrow?",
    aLines: [
      "Not at the moment. No escrow provider is approved, and DriverXtra doesn't hold",
      "buyers' money. This page explains how an escrow option would work if it becomes",
      "available for an eligible transaction.",
    ],
  },
  {
    q: "Who would hold the money?",
    aLines: [
      "An independent, licensed escrow provider — never DriverXtra itself. DriverXtra will not name or link to a provider until one is formally approved.",
    ],
  },
  {
    q: "How protected would my money be?",
    aLines: [
      "Protection depends entirely on the licensed provider's agreement and the transaction's terms. Escrow does not guarantee a refund or dispute outcome, and it is not insurance.",
    ],
  },
  {
    q: "When would funds be released?",
    aLines: [
      "Only under the conditions both buyer and seller agreed — for example, after delivery and completion of an inspection period without an unresolved dispute.",
    ],
  },
  {
    q: "Are there fees?",
    aLines: [
      "Escrow services are not free. Any applicable provider or transaction fees would be shown clearly before you agree to escrow terms.",
    ],
  },
  {
    q: "What if there's a problem?",
    aLines: [
      "During an active inspection period, you could raise a dispute under the provider's rules before funds are released. Escrow cannot guarantee any specific dispute outcome.",
    ],
  },
  {
    q: "A seller sent me an escrow link — is it real?",
    aLines: [
      "Treat it as a scam warning sign. No escrow provider is currently approved, and a genuine DriverXtra escrow option would only ever appear inside an official DriverXtra transaction — never via a seller's external link or email.",
    ],
  },
  {
    q: "Is escrow the same as finance or insurance?",
    aLines: [
      "No. Escrow holds funds temporarily under agreed release conditions; standard payment settles through a payment processor; vehicle finance is a loan from a lender; and none of those is insurance.",
    ],
  },
];
