export type LimitCardItem = {
  icon: "rating" | "vehicle" | "payment";
  title: string;
  lines: string[];
};

export const WHAT_IT_DOESNT_MEAN: LimitCardItem[] = [
  {
    icon: "rating",
    title: "Not a seller rating",
    lines: ["It doesn't say anything about how someone", "trades or behaves."],
  },
  {
    icon: "vehicle",
    title: "Not a vehicle or part check",
    lines: ["It doesn't confirm condition, history,", "ownership or authenticity."],
  },
  {
    icon: "payment",
    title: "Not payment protection",
    lines: ["It doesn't protect a payment or guarantee", "delivery."],
  },
];

export const WHAT_LABEL_CHECKS: string[] = [
  "A check linked this account to a real person's identity document.",
  "It applies to the role and market shown, for the dates shown.",
  "It's removed straight away if it expires or is withdrawn.",
];

export type CheckStep = {
  step: string;
  title: string;
  lines: string[];
};

export const CHECK_STEPS: CheckStep[] = [
  {
    step: "1",
    title: "Sign in",
    lines: ["On your own account."],
  },
  {
    step: "2",
    title: "Read the notice",
    lines: ["What's collected, why and for how", "long."],
  },
  {
    step: "3",
    title: "Provide a document",
    lines: ["By camera, upload, or an assisted", "route."],
  },
  {
    step: "4",
    title: "Independent review",
    lines: ["A result: approved, more info,", "inconclusive or not approved."],
  },
  {
    step: "5",
    title: "Label shown",
    lines: ["Only if approved, with its scope and", "expiry."],
  },
];

export type CountryOption = {
  value: string;
  label: string;
  note: string;
};

export const COUNTRY_OPTIONS: CountryOption[] = [
  {
    value: "",
    label: "Choose a country",
    note: "No country is confirmed for identity checks yet.",
  },
  {
    value: "uk",
    label: "United Kingdom",
    note: "United Kingdom identity check availability is not confirmed as operational yet.",
  },
  {
    value: "us",
    label: "United States",
    note: "United States identity check availability is not confirmed as operational yet.",
  },
  {
    value: "ca",
    label: "Canada",
    note: "Canada identity check availability is not confirmed as operational yet.",
  },
  {
    value: "de",
    label: "Germany",
    note: "Germany identity check availability is not confirmed as operational yet.",
  },
];

export type IdentityFaqItem = {
  q: string;
  aLines: string[];
};

export const IDENTITY_FAQS: IdentityFaqItem[] = [
  {
    q: "What does “Identity Verified” mean?",
    aLines: [
      "It means only that a defined account-identity linkage check was approved for a stated",
      "scope and period, if that capability is operational.",
    ],
  },
  {
    q: "Does it guarantee the person is honest?",
    aLines: [
      "No. Identity verification only links an account to a person's identity document for the stated scope and dates. It is not a seller rating and does not predict behaviour or trustworthiness.",
    ],
  },
  {
    q: "Is this the same as Verified Seller?",
    aLines: [
      "No. Identity Verified applies to linking an account to a real person. Verified Seller, Business Verified, and other marketplace checks have their own separate scopes and requirements.",
    ],
  },
  {
    q: "Can I verify without a camera?",
    aLines: [
      "Where available, you would be able to upload a photo or scan from your device instead, or ask for an assisted route. The camera is only ever turned on when you choose it.",
    ],
  },
  {
    q: "Which identity documents are accepted?",
    aLines: [
      "Accepted government-issued identity documents depend on the market and check provider. No country is confirmed for identity checks yet, and accepted documents would be shown before you start.",
    ],
  },
  {
    q: "Will my identity document be public?",
    aLines: [
      "No. Only the identity provider and authorized reviewers can access verification records — never other users, and document details are never shown on your profile.",
    ],
  },
  {
    q: "What if my name is written differently?",
    aLines: [
      "If your document uses a different script, middle name, or formatting, a check may request more information or return inconclusive so an authorized reviewer can assess it or explain what is needed.",
    ],
  },
  {
    q: "How long does it take?",
    aLines: [
      "Timing depends on whether automated document checks or an independent manual review is required. Submitting documents never results in automatic approval.",
    ],
  },
  {
    q: "Does submitting evidence make me verified?",
    aLines: [
      "No. Evidence must go through independent review first, resulting in approved, more info, inconclusive, or not approved. The label is only shown if approved.",
    ],
  },
  {
    q: "What if the check cannot be completed?",
    aLines: [
      "If a check is inconclusive or cannot be completed, you may be asked for clearer information or offered an alternative route where available. An incomplete check does not grant a label.",
    ],
  },
  {
    q: "Can a verification expire?",
    aLines: [
      "Yes. Every approved label carries a stated scope and validity period, and is removed straight away if it expires.",
    ],
  },
  {
    q: "Can verification be withdrawn?",
    aLines: [
      "Yes. If a check is withdrawn, invalidated, or no longer meets its requirements, the Identity Verified label is removed immediately.",
    ],
  },
  {
    q: "Can I challenge a decision?",
    aLines: [
      "Yes. If your check is not approved or you believe a decision was made in error, you can request a review through the Disputes & Appeals route.",
    ],
  },
  {
    q: "How do I get help?",
    aLines: [
      "You can contact Identity Support or visit the Help Center for questions about verification access, accessibility routes, or account status.",
    ],
  },
  {
    q: "Are biometrics always collected?",
    aLines: [
      "No. Additional checks to confirm you are the person in the document are only used if needed, and you would be shown what is collected, why, and for how long before you start.",
    ],
  },
  {
    q: "Does DriverXtra already provide identity checks?",
    aLines: [
      "No country is confirmed for identity checks yet. This page explains how the Identity Verified label, scope, privacy notice, and review stages would work.",
    ],
  },
  {
    q: "Can I request deletion of my information?",
    aLines: [
      "Yes, subject to applicable retention and legal obligations described in the Privacy Policy and Privacy Choices.",
    ],
  },
  {
    q: "Will being verified let me use all features?",
    aLines: [
      "No. Identity verification only covers account-identity linkage for a stated role and market. Other features, business accounts, or transactions may have separate checks and eligibility rules.",
    ],
  },
];
