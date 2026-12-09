import type { Faq } from "@/components/ui/FaqSection";

export type Category = "Finance" | "Insurance";

export type Explainer = {
  id: string;
  category: Category;
  title: string;
  summary: string;
  version: string;
  reviewed: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; points: string[] }[];
  takeaway: string;
};

const REVIEWED = "27 Nov 2026";
const img = (name: string) => `/images/finance-insurance-explainers/${name}.webp`;

export const explainers: Explainer[] = [
  {
    id: "apr",
    category: "Finance",
    title: "APR, interest rate and total cost",
    summary: "Why the monthly payment isn't the whole story.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("apr-paperwork-calculator"),
    imageAlt: "Paperwork, a calculator and a pen on a desk",
    sections: [
      {
        heading: "What the terms mean",
        points: [
          "Interest rate — what the lender charges on the amount borrowed.",
          "APR (annual percentage rate) — the interest plus most compulsory fees, as a yearly figure. It's the fairer number to compare.",
          "Total amount payable — everything you'll pay over the agreement, including any final balloon.",
        ],
      },
      {
        heading: "Comparing fairly",
        points: [
          "Compare APR and total amount payable, not just the monthly payment.",
          "A longer term usually means a lower monthly payment but more interest overall.",
          "A ‘representative’ APR is what at least half of approved customers get — yours can be higher.",
        ],
      },
    ],
    takeaway: "The lowest monthly payment is often not the cheapest deal. Check the total amount payable.",
  },
  {
    id: "loan-types",
    category: "Finance",
    title: "Loans, hire purchase and PCP",
    summary: "How common car finance types differ.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("loans-grey-coupe"),
    imageAlt: "A grey sports coupe parked on a road at dusk",
    sections: [
      {
        heading: "The main types",
        points: [
          "Personal loan — you borrow money and own the car straight away.",
          "Hire purchase (HP) — you pay in instalments and own the car after the last payment.",
          "PCP (personal contract purchase) — lower monthly payments with a large final ‘balloon’ payment if you want to keep the car.",
          "Lease — you pay to use the car and hand it back; you don't own it.",
        ],
      },
      {
        heading: "Things to check",
        points: [
          "Who owns the car during the agreement, and what happens if you want to end early.",
          "Mileage limits and excess-mileage charges on PCP and leases.",
          "Condition charges when you hand a car back.",
        ],
      },
    ],
    takeaway: "Each type suits different needs. Ownership, flexibility and total cost all differ.",
  },
  {
    id: "credit-checks",
    category: "Finance",
    title: "Credit checks: soft, hard and prequalification",
    summary: "What each kind of check does — and doesn't — mean.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("credit-checks-laptop"),
    imageAlt: "An open laptop on a white desk next to a plant and a yellow mug",
    sections: [
      {
        heading: "Types of check",
        points: [
          "Soft check — a look at your file that other lenders can't see. It doesn't affect your score.",
          "Hard check — part of a full application. Other lenders can see it, and several close together can lower your score.",
          "Prequalification — an estimate of whether you're likely to be accepted, usually using a soft check.",
        ],
      },
      {
        heading: "What it doesn't mean",
        points: ["Prequalified isn't approved — the lender still decides after a full application.", "A soft check doesn't fix the rate you'll be offered."],
      },
    ],
    takeaway: "Use soft checks to compare before you apply, and only apply where you're likely to be accepted.",
  },
  {
    id: "deposits",
    category: "Finance",
    title: "Deposits, trade-ins and negative equity",
    summary: "How money up front changes what you borrow.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("deposits-mustang-front"),
    imageAlt: "A dark car facing the camera on an empty road",
    sections: [
      {
        heading: "How it works",
        points: [
          "A deposit or trade-in reduces the amount you borrow, so you pay less interest.",
          "Negative equity is when you owe more on your current car than it's worth.",
          "Rolling negative equity into a new agreement means borrowing more — and paying interest on it.",
        ],
      },
      {
        heading: "Things to check",
        points: ["Ask for the trade-in value and the new car's price separately.", "Check the amount borrowed on the agreement matches what you expect."],
      },
    ],
    takeaway: "Know what you owe and what your car is worth before you trade in.",
  },
  {
    id: "insurance-levels",
    category: "Insurance",
    title: "Levels of car insurance",
    summary: "Third-party, collision and comprehensive explained.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("insurance-levels-driving"),
    imageAlt: "A driver's hand on a steering wheel at dusk",
    sections: [
      {
        heading: "Common levels",
        points: [
          "Third-party — covers damage or injury you cause to others. It's the legal minimum in many countries.",
          "Third-party, fire and theft — adds cover if your car is stolen or catches fire.",
          "Comprehensive — also covers damage to your own car, even if the accident was your fault.",
          "In the US, ‘collision’ and ‘comprehensive’ are separate parts of a policy.",
        ],
      },
      {
        heading: "Comparing fairly",
        points: ["Compare the same level of cover, excess and add-ons.", "Comprehensive isn't always the most expensive — check quotes for each level."],
      },
    ],
    takeaway: "Names differ by country. Read what each policy actually covers.",
  },
  {
    id: "excess",
    category: "Insurance",
    title: "Excess, deductible and limits",
    summary: "How much you pay towards a claim.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("excess-black-saloon"),
    imageAlt: "A black saloon car driving on a motorway",
    sections: [
      {
        heading: "What the terms mean",
        points: [
          "Excess (UK) or deductible (US) — the amount you pay towards a claim before the insurer pays.",
          "Compulsory and voluntary excess are added together.",
          "Limits — the most a policy will pay for a type of claim.",
        ],
      },
      {
        heading: "Things to check",
        points: ["A higher voluntary excess can lower the premium, but you pay more if you claim.", "Some claims, like windscreens, can have a different excess."],
      },
    ],
    takeaway: "Only choose an excess you could afford to pay if you had to claim.",
  },
  {
    id: "add-ons",
    category: "Insurance",
    title: "Optional add-ons: gap, breakdown and more",
    summary: "Check for overlap before you buy.",
    version: "1.0",
    reviewed: REVIEWED,
    image: img("add-ons-dark-garage"),
    imageAlt: "A dark workshop with a car's rear lights glowing",
    sections: [
      {
        heading: "Common add-ons",
        points: [
          "GAP insurance — covers the difference between what your car is worth and what you owe or paid, if it's written off.",
          "Breakdown cover — roadside help and recovery.",
          "Legal expenses, courtesy car, key cover and protected no-claims discount.",
        ],
      },
      {
        heading: "Things to check",
        points: ["You may already have some cover through a bank account or another policy.", "Add-ons are optional — you don't have to buy them from the seller or lender."],
      },
    ],
    takeaway: "Only pay for add-ons you need and don't already have.",
  },
];

export type MarketId = "uk" | "us" | "ie" | "au";

export const markets: Record<MarketId, { name: string; currency: string; compulsory: string; term: string; regulator: string }> = {
  uk: {
    name: "United Kingdom",
    currency: "£",
    compulsory: "Third-party insurance is compulsory to drive on public roads.",
    term: "excess",
    regulator: "Financial Conduct Authority",
  },
  us: {
    name: "United States",
    currency: "$",
    compulsory: "Most states require liability insurance; minimum limits and rules vary by state.",
    term: "deductible",
    regulator: "your state insurance department",
  },
  ie: {
    name: "Ireland",
    currency: "€",
    compulsory: "Third-party insurance is compulsory to drive on public roads.",
    term: "excess",
    regulator: "Central Bank of Ireland",
  },
  au: {
    name: "Australia",
    currency: "A$",
    compulsory: "Compulsory third party (CTP) insurance covers injury to others; damage to vehicles and property needs separate cover.",
    term: "excess",
    regulator: "your state or territory regulator",
  },
};

export const marketIds = Object.keys(markets) as MarketId[];

export const faqs: Faq[] = [
  {
    q: "Is this financial or insurance advice?",
    a: "No. It's general education. We're not a lender, insurer or broker, and nothing here is a quote, offer or recommendation.",
  },
  {
    q: "Why don't you show typical interest rates?",
    a: "Rates depend on the lender, your circumstances and the market at the time. A ‘typical’ figure could mislead, so the calculator uses rates you enter.",
  },
  {
    q: "Is a lower monthly payment cheaper?",
    a: "Not necessarily. A longer term or a large balloon payment can lower the monthly figure while increasing the total you pay. Compare total amount payable.",
  },
  { q: "Will reading these guides affect my credit score?", a: "No. Reading guides and using the calculators doesn't involve any credit check." },
  {
    q: "Does this mean I'm insured?",
    a: "No. Examples here are general. You're only covered by a policy you've bought, under its own terms.",
  },
  {
    q: "Do insurance terms mean the same everywhere?",
    a: "No. Words like ‘comprehensive’, ‘excess’ and ‘deductible’ and the compulsory minimum differ by country — and sometimes by state.",
  },
  {
    q: "Does DriverXtra earn money from providers?",
    a: "Explainers aren't sponsored, and no provider pays to change them. Where DriverXtra has commercial relationships elsewhere on the site, they're disclosed there.",
  },
  { q: "Is anything I enter saved?", a: "No. Calculations run in your browser and nothing you enter is saved or sent." },
];
