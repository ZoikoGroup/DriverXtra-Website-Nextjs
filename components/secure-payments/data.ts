export type FlowStep = {
  step: string;
  title: string;
  lines: string[];
};

export const FOUR_STEPS: FlowStep[] = [
  {
    step: "1",
    title: "Review",
    lines: ["See the full total — item, shipping, fees, tax —", "before paying"],
  },
  {
    step: "2",
    title: "Secure page",
    lines: ["Enter card details on the payment provider's", "page — not DriverXtra's"],
  },
  {
    step: "3",
    title: "Bank check",
    lines: ["Your bank may ask you to confirm in its app"],
  },
  {
    step: "4",
    title: "Confirmed",
    lines: ["Only shown once the provider confirms it"],
  },
];

export type OrderRow = {
  labelLines: string[];
  amount: string;
  isTotal?: boolean;
};

export const BUYER_ORDER_ROWS: OrderRow[] = [
  { labelLines: ["Front brake pad", "set EB-PAD-312 × 1"], amount: "£58.00" },
  { labelLines: ["Brake fluid DOT 4,", "1 L × 2"], amount: "£19.00" },
  { labelLines: ["Shipping"], amount: "£6.50" },
  { labelLines: ["Marketplace", "service fee"], amount: "£1.99" },
  { labelLines: ["VAT (included)"], amount: "£14.25" },
  { labelLines: ["Total to pay now"], amount: "£85.49 GBP", isTotal: true },
];

export const SELLER_PAYOUT_ROWS: OrderRow[] = [
  { labelLines: ["Order items", "(buyer paid)"], amount: "£77.00" },
  { labelLines: ["Shipping collected"], amount: "£6.50" },
  { labelLines: ["Marketplace", "service fee"], amount: "−£1.99" },
  { labelLines: ["Provider processing", "fee (illustrative)"], amount: "−£1.45" },
  { labelLines: ["Estimated seller", "payout (held until paid)"], amount: "£80.06 GBP", isTotal: true },
];

export type PaymentStatusCode =
  | "none"
  | "waiting"
  | "unknown"
  | "authorized"
  | "paid"
  | "failed";

export type PaymentStatusRow = {
  code: PaymentStatusCode;
  label: string;
  meaning: string;
  dotClass: string;
  textClass: string;
};

export const PAYMENT_STATUSES: PaymentStatusRow[] = [
  {
    code: "none",
    label: "Ready to pay",
    meaning: "Nothing has been sent to the provider yet.",
    dotClass: "border border-[#98A2B3] bg-white",
    textClass: "text-[#4A5670]",
  },
  {
    code: "waiting",
    label: "Waiting for your bank",
    meaning: "Your bank is checking the payment. Don't pay again.",
    dotClass: "bg-[#C98200]",
    textClass: "text-[#7A5200]",
  },
  {
    code: "unknown",
    label: "Status unknown",
    meaning: "We haven't heard back. Refresh the status before trying again.",
    dotClass: "bg-[#C98200]",
    textClass: "text-[#7A5200]",
  },
  {
    code: "authorized",
    label: "Authorized",
    meaning: "Your bank approved the amount. It may not have been taken yet.",
    dotClass: "bg-[#0F7B55]",
    textClass: "text-[#0F7B55]",
  },
  {
    code: "paid",
    label: "Paid",
    meaning: "The provider confirmed the money was taken.",
    dotClass: "bg-[#0F7B55]",
    textClass: "text-[#0F7B55]",
  },
  {
    code: "failed",
    label: "Not paid",
    meaning: "The payment didn't go through. Nothing was taken.",
    dotClass: "bg-[#B42318]",
    textClass: "text-[#B42318]",
  },
];

export const PAYMENT_LIMITS: string[] = [
  "It isn't escrow — see Escrow — Where Applicable",
  "It isn't insurance or a buyer guarantee",
  "It doesn't make refunds instant or automatic",
  "It can't promise a chargeback will succeed",
];

export type PaymentFaqItem = {
  q: string;
  aLines: string[];
};

export const PAYMENT_FAQS: PaymentFaqItem[] = [
  {
    q: "Does DriverXtra see my card number?",
    aLines: [
      "No. Card details would be entered on the payment provider's secure page. DriverXtra's",
      "systems never receive your full card number or security code.",
    ],
  },
  {
    q: "Is my payment protected like escrow?",
    aLines: [
      "No. Standard checkout is not escrow, insurance, or a buyer guarantee. Where escrow applies to an eligible transaction, separate escrow terms govern how funds are held and released.",
    ],
  },
  {
    q: "What does “authorized” mean?",
    aLines: [
      "Authorized means your bank has approved the payment amount, though the funds may not have been captured yet. A payment is only marked Paid once the payment provider confirms the money was taken.",
    ],
  },
  {
    q: "My bank asked me to confirm — is that normal?",
    aLines: [
      "Yes. Your bank may ask you to approve the transaction in its banking app or via a one-time check before authorizing payment. Do not submit a second payment while confirmation is pending.",
    ],
  },
  {
    q: "The page froze — should I pay again?",
    aLines: [
      "No. Wait and refresh the payment status first. If a payment shows Waiting for your bank or Status unknown, trying again immediately could result in a duplicate attempt.",
    ],
  },
  {
    q: "When does the seller get paid?",
    aLines: [
      "The seller is paid separately, later, after the payment is confirmed by the provider rather than at the moment you click pay.",
    ],
  },
  {
    q: "Can I get a refund?",
    aLines: [
      "Refund eligibility depends on the transaction terms, seller policy, and the payment status. Paying through checkout does not make refunds instant or automatic, nor can it guarantee that a card chargeback will succeed.",
    ],
  },
  {
    q: "A seller asked me to pay outside DriverXtra — is that OK?",
    aLines: [
      "No. Paying outside the checkout flow means DriverXtra has no checkout payment record or status updates for that transfer, and off-platform payment requests are a common warning sign of fraud.",
    ],
  },
];
