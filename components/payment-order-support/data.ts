import type { Faq } from "@/components/ui/FaqSection";

export type TopicId = "payment" | "refund" | "delivery" | "return" | "receipt" | "payout" | "suspicious";

export const topics: { id: TopicId; title: string; text: string; heading: string; body: string; tips: string[]; urgent?: boolean }[] = [
  {
    id: "payment",
    title: "A payment problem",
    text: "Pending, failed or charged twice",
    heading: "Check the order before paying again",
    body: "A pending payment is usually an authorization hold, not a charge. Paying again can create a duplicate charge.",
    tips: ["Open the order and check the payment status", "An authorization that isn't captured drops off — your bank decides when", "Charged twice? Report it from the order so we can match both payments"],
  },
  {
    id: "refund",
    title: "Where's my refund?",
    text: "Check what's been confirmed",
    heading: "We show what the payment provider has confirmed",
    body: "A seller saying they've refunded you isn't the same as the payment provider confirming it. Once confirmed, your bank decides when it shows in your account.",
    tips: ["Look for “Refund confirmed by payment provider” on the order", "Banks typically take 3–10 working days after that", "No confirmation after 5 days? Open a case"],
  },
  {
    id: "delivery",
    title: "Delivery problem",
    text: "Not arrived, damaged or wrong item",
    heading: "Tell the seller first, then us if it isn't sorted",
    body: "Keep the packaging and take photos before you do anything else. The seller is responsible for dispatch and the item itself.",
    tips: ["Check the tracking and the delivery estimate", "Photograph damage and the packaging", "Message the seller from the order — no reply in 2 working days? Open a case"],
  },
  {
    id: "return",
    title: "Return an item",
    text: "Check eligibility and start a return",
    heading: "Each seller sets a return policy — your legal rights still apply",
    body: "Check the seller's return window on the order. Faulty or misdescribed items can be returned even outside that window.",
    tips: ["Unused, in the original packaging, within the window", "Use the return label from the order where offered", "Keep proof of postage until the refund is confirmed"],
  },
  {
    id: "receipt",
    title: "Receipt or invoice",
    text: "Download order documents",
    heading: "Download your order documents from the order",
    body: "The order receipt comes from DriverXtra. VAT invoices for business sellers come from the seller.",
    tips: ["Receipts are available once payment is confirmed", "Need a VAT invoice? Ask the seller from the order"],
  },
  {
    id: "payout",
    title: "Seller payout",
    text: "For sellers — payout status",
    heading: "Payouts are released after delivery is confirmed",
    body: "The payment provider sends payouts. A payout can be held if there's an open case or your payout details need checking.",
    tips: ["Check your payout status on the sale", "Keep your payout details up to date", "Holds are explained on the sale, with what you can do"],
  },
  {
    id: "suspicious",
    title: "Suspicious payment request",
    text: "Asked to pay outside DriverXtra",
    urgent: true,
    heading: "Don't pay — and don't share card details",
    body: "Payments made outside DriverXtra aren't covered by our order records or support. We'll never ask for card details, codes or a bank transfer by message.",
    tips: ["Stop replying and don't click payment links", "Keep the messages — don't delete them", "If you've already paid, contact your bank straight away"],
  },
];

export const responsibilities = [
  { who: "The payment provider", what: "Taking payment, holds, refunds and the confirmations we show" },
  { who: "Your bank or card issuer", what: "When money shows in your account, and chargebacks" },
  { who: "The seller", what: "The item, dispatch, their return policy and agreed refunds" },
  { who: "DriverXtra", what: "Order records, support cases and marketplace policy decisions" },
];

export type Source = "Payment provider" | "Seller" | "Carrier" | "DriverXtra" | "You";

/** Synthetic order. Fixed strings only, so server and client render the same thing. */
export const sampleOrder = {
  ref: "DX-•••3107",
  item: "Front brake pad set",
  seller: "Example Parts Co.",
  total: 64.5,
  placed: "2 Dec, 10:14",
  returnWindowDays: 14,
  deliveredDaysAgo: 3,
  events: [
    { label: "Payment authorized", source: "Payment provider", when: "2 Dec, 10:14" },
    { label: "Payment captured", source: "Payment provider", when: "2 Dec, 16:02" },
    { label: "Dispatched", source: "Seller", when: "3 Dec, 09:40" },
    { label: "Delivered", source: "Carrier", when: "4 Dec, 13:25" },
  ] as { label: string; source: Source; when: string }[],
};

export const samplePayout = { sale: "DX-•••2984", amount: 118.0, status: "Scheduled", when: "9 Dec", note: "Released 5 days after confirmed delivery." };

export const deliveryIssues = ["It hasn't arrived", "It arrived damaged", "It's the wrong item", "Parts are missing"];
export const returnReasons = ["Changed my mind", "Doesn't fit my vehicle", "Faulty", "Not as described"];

export const faqs: Faq[] = [
  { q: "My payment says pending — should I pay again?", a: "No. Check this order first. Paying again can create a duplicate charge." },
  {
    q: "The seller says they refunded me — where is it?",
    a: "Check the order for “Refund confirmed by payment provider”. After that, your bank decides when it shows — often 3–10 working days.",
  },
  {
    q: "Is an authorized amount the same as being charged?",
    a: "No. An authorization reserves the money. You're only charged when it's captured. Uncaptured holds drop off on your bank's schedule.",
  },
  {
    q: "Who decides a refund?",
    a: "The seller agrees refunds under their policy and your legal rights. If you can't agree, a support case or dispute can review it. The payment provider processes it.",
  },
  { q: "Should I send my card details to support?", a: "Never. Support will never ask for your full card number, security code or a one-time code." },
  {
    q: "I checked out as a guest — how do I get help?",
    a: "Use “Guest order claim” with your order reference and the email you used. We'll send a secure link to that email.",
  },
  {
    q: "What if my case is declined?",
    a: "We'll explain why and what you can do. You can ask for a review through Disputes & Appeals, and your statutory rights still apply.",
  },
  {
    q: "Can I go to my bank?",
    a: "Yes. Your bank or card issuer runs its own chargeback process. We can give you order records to support your claim.",
  },
];
