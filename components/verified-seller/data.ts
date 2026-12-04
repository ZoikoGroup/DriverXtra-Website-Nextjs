export type MeaningCardItem = {
  icon: "checks" | "date" | "scope";
  title: string;
  lines: string[];
};

export const MEANING_CARDS: MeaningCardItem[] = [
  {
    icon: "checks",
    title: "Specific checks",
    lines: ["On the seller account, under a named policy", "version."],
  },
  {
    icon: "date",
    title: "A stated date",
    lines: [
      "Shown with when the checks were",
      "completed. Expired or withdrawn badges",
      "disappear immediately.",
    ],
  },
  {
    icon: "scope",
    title: "A stated scope",
    lines: [
      "For example private or business seller, in one",
      "market. Not every listing or product.",
    ],
  },
];

export const CHECKED_PROPOSED_ITEMS: string[] = [
  "The seller controls this account",
  "The person or business behind it exists",
  "The seller is eligible to sell in the market shown",
];

export const NOT_CHECKED_ITEMS: string[] = [
  "Vehicle condition, history or title",
  "That a listing is accurate or the item exists",
  "Payment protection or delivery",
];

export type BadgeStateKey = "active" | "expired" | "none" | "unavailable";

export type BadgeStateOption = {
  key: BadgeStateKey;
  label: string;
};

export const BADGE_STATE_OPTIONS: BadgeStateOption[] = [
  { key: "active", label: "Active" },
  { key: "expired", label: "Expired" },
  { key: "none", label: "No badge" },
  { key: "unavailable", label: "Status can't load" },
];

export type VerifiedSellerFaqItem = {
  q: string;
  aLines: string[];
};

export const VERIFIED_SELLER_FAQS: VerifiedSellerFaqItem[] = [
  {
    q: "What does “Verified Seller” mean?",
    aLines: [
      "Specific checks on a seller account were completed under the current policy, on the",
      "date shown, for the scope shown. It doesn't cover listings, vehicles, payments or",
      "deliveries.",
    ],
  },
  {
    q: "Does a Verified Seller badge mean it's safe to buy?",
    aLines: [
      "No. Verification covers only specific seller-account checks and does not inspect vehicle condition, confirm listing accuracy, or guarantee a payment or delivery. Always follow Buyer Safety steps before committing.",
    ],
  },
  {
    q: "Why doesn't a seller show a badge?",
    aLines: [
      "A seller may not have completed verification, may operate in a market where checks aren't active yet, or their previous badge may have expired. The absence of a badge is not a finding of wrongdoing.",
    ],
  },
  {
    q: "How is this different from Identity Verified or Business Verified?",
    aLines: [
      "Identity Verified covers linking an account to a real person, and Business Verified covers business entity checks. Verified Seller refers specifically to seller-account checks for selling eligibility in a stated market and seller type.",
    ],
  },
  {
    q: "Can a seller pay to get the badge?",
    aLines: [
      "No. Verification badges cannot be bought or accelerated through paid listings or advertising. A badge appears only when required checks pass under the active policy.",
    ],
  },
  {
    q: "How long does a review take?",
    aLines: [
      "Review times vary based on seller type, market, and whether additional information is requested. Submitting documents is never automatic approval.",
    ],
  },
  {
    q: "What happens if something changes?",
    aLines: [
      "If eligibility lapses, expires, or is withdrawn following a change or review, the Verified Seller badge disappears immediately from the seller's profile.",
    ],
  },
  {
    q: "How do I report misuse of a badge?",
    aLines: [
      "If you suspect someone is misrepresenting verification status or impersonating a verified seller, report it directly through Report Fraud or Report a Listing so it can be reviewed.",
    ],
  },
];
