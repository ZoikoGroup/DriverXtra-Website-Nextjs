import type { Faq } from "@/components/ui/FaqSection";

export const steps = [
  { title: "Vehicle cost", text: "The agreed price, plus any taxes and fees." },
  { title: "Paid up front", text: "Cash you put down, and any upfront fees." },
  { title: "Trade-in equity", text: "What your trade-in is worth, minus what you still owe on it." },
  { title: "What you may borrow", text: "The remaining amount — before a lender decides anything." },
];

export const feeItems = ["Sales tax / VAT", "Registration and title", "Documentation fee", "Other dealer fee"] as const;
export const feeHandling = ["Unknown", "Financed", "Paid up front"] as const;
export type FeeHandling = (typeof feeHandling)[number];

export const addOnChoices = ["I'm not adding any", "I'm adding some", "Not sure yet"] as const;
export type AddOnChoice = (typeof addOnChoices)[number];

export const faqs: Faq[] = [
  { q: "What is a down payment?", a: "Money you contribute to the vehicle purchase instead of financing it; the actual contract governs the treatment." },
  { q: "Is a deposit the same thing?", a: "Often, but not always. A reservation or holding deposit may be separate from your down payment — check how the dealer treats it." },
  { q: "Can I finance with no money down?", a: "Some lenders offer it, but you'll borrow more and pay more interest. There's no universal minimum, and lenders set their own requirements." },
  { q: "Does more money down lower my monthly payment?", a: "Usually, because you borrow less. The exact payment depends on the rate and term the lender offers." },
  { q: "Does down payment always lower my APR?", a: "Not always. The lender sets the rate. A larger down payment reduces what you borrow, but may or may not change the APR." },
  { q: "Can I use my trade-in as down payment?", a: "Yes, if it's worth more than you owe on it. That positive equity reduces what you borrow." },
  { q: "What is negative equity?", a: "When you owe more on your current car than it's worth. The difference doesn't disappear when you trade it in." },
  { q: "Can negative equity be rolled into the loan?", a: "Sometimes. It's added to what you borrow, so you pay interest on it. The calculator shows this as a separate line." },
  { q: "How do I know my exact payoff?", a: "Ask your current lender for a settlement figure, which is usually valid until a stated date." },
  { q: "Is my trade-in appraisal guaranteed?", a: "No. An appraisal can change after inspection or if the offer expires. Use the figure in writing." },
  { q: "Do taxes count toward my down payment?", a: "No. Taxes and fees paid up front are part of the cash due at signing, but they don't reduce the vehicle price you finance." },
  { q: "Can I pay fees upfront instead of financing them?", a: "Often, yes. Paying them up front means you don't pay interest on them. Mark each fee as paid up front in the calculator." },
  { q: "Does a rebate count like cash down?", a: "Only if it's documented and applied at the point of sale. Rebates paid later don't reduce the amount you borrow at signing." },
  { q: "Why is cash at signing higher than cash down?", a: "Cash at signing can include fees and add-ons you pay up front, as well as your down payment." },
  { q: "What if the calculator says zero to finance?", a: "Your cash, trade-in equity and incentive cover the cost you entered. You may not need finance at all." },
  { q: "Will this page check my credit?", a: "No. Your figures stay in this browser tab and nothing is sent." },
  { q: "Can I pay a reservation deposit through this page?", a: "No. This page doesn't take payments. Pay deposits only through the seller's secure process." },
  { q: "Are these numbers a loan offer?", a: "No. They're your own estimates. Only a lender can make an offer." },
];
