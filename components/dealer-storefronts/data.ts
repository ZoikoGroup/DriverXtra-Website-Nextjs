export type StorefrontVehicle = {
  id: string;
  branchId: string;
  title: string;
  condition: string;
  mileage: string;
  powertrain: "Electric" | "Petrol" | "Hybrid";
  stock: string;
  status: "Available" | "Reserved by the dealer";
  price: number;
  priceFormatted: string;
  feeNote: string;
  image: string;
  alt: string;
};

export type DealerBranch = {
  id: string;
  label: string;
  address: string;
};

export const DEALER_BRANCHES: DealerBranch[] = [
  {
    id: "leeds",
    label: "Leeds — Kirkstall Road",
    address: "1 Example Way, Leeds LS4",
  },
  {
    id: "bradford",
    label: "Bradford — Canal Road",
    address: "14 Sample Street, Bradford BD1",
  },
];

export const STOREFRONT_VEHICLES: StorefrontVehicle[] = [
  {
    id: "em-1070",
    branchId: "leeds",
    title: "2023 BMW i4 eDrive40",
    condition: "Used",
    mileage: "8,900 mi",
    powertrain: "Electric",
    stock: "Stock EM-1070",
    status: "Available",
    price: 38500,
    priceFormatted: "£38,500",
    feeNote: "Plus £195 admin fee · total £38,695. Government fees not included.",
    image: "/images/dealer-storefronts/bmw-i4-edrive40.jpg",
    alt: "2023 BMW i4 eDrive40, example photo",
  },
  {
    id: "em-1062",
    branchId: "leeds",
    title: "2019 Ford Focus 1.0 EcoBoost",
    condition: "Used",
    mileage: "52,300 mi",
    powertrain: "Petrol",
    stock: "Stock EM-1062",
    status: "Reserved by the dealer",
    price: 10990,
    priceFormatted: "£10,990",
    feeNote: "Plus £195 admin fee · total £11,185. Government fees not included.",
    image: "/images/dealer-storefronts/ford-focus-ecoboost.jpg",
    alt: "2019 Ford Focus 1.0 EcoBoost, example photo",
  },
  {
    id: "em-1057",
    branchId: "leeds",
    title: "2022 Toyota RAV4 2.5 Hybrid",
    condition: "Used",
    mileage: "19,100 mi",
    powertrain: "Hybrid",
    stock: "Stock EM-1057",
    status: "Available",
    price: 27995,
    priceFormatted: "£27,995",
    feeNote: "Plus £195 admin fee · total £28,190. Government fees not included.",
    image: "/images/dealer-storefronts/toyota-rav4-hybrid.jpg",
    alt: "2022 Toyota RAV4 2.5 Hybrid, example photo",
  },
  {
    id: "em-1041",
    branchId: "leeds",
    title: "2021 Volkswagen Golf 1.5 TSI Life",
    condition: "Used",
    mileage: "28,400 mi",
    powertrain: "Petrol",
    stock: "Stock EM-1041",
    status: "Available",
    price: 16450,
    priceFormatted: "£16,450",
    feeNote: "Plus £195 admin fee · total £16,645. Government fees not included.",
    image: "/images/dealer-storefronts/vw-golf-tsi.jpg",
    alt: "2021 Volkswagen Golf 1.5 TSI Life, example photo",
  },
];

export const OPENING_HOURS = [
  { day: "Mon–Fri", hours: "8:30–18:00" },
  { day: "Sat", hours: "9:00–16:00" },
  { day: "Sun", hours: "Closed" },
];

export const DEALER_STOREFRONT_FAQS = [
  {
    q: "What is a Dealer Storefront?",
    a: "A proposed dealer-specific page showing approved business details, participating branch information and current source-backed vehicle listings, where offered.",
  },
  {
    q: "Does a storefront mean a dealer is verified?",
    a: "No. Having a storefront page does not confirm independent verification. A verification badge only appears if an independent check has been recorded and remains current.",
  },
  {
    q: "Can I buy a car directly from the storefront?",
    a: "No. Storefronts are designed to show current inventory and let you ask questions; any purchase agreement is completed directly with the dealer.",
  },
  {
    q: "Are all vehicles available right now?",
    a: "Not always. Each listing shows its current status—such as Available or Reserved by the dealer—alongside the last inventory update timestamp.",
  },
  {
    q: "What fees are included in the displayed price?",
    a: "The main price excludes mandatory admin fees and government fees, which are disclosed separately underneath (for example, admin fee and total before government fees).",
  },
  {
    q: "Why does the price differ from an incentive advertisement?",
    a: "Manufacturer or regional incentive ads may reflect specific finance, eligibility, or trim conditions, whereas a storefront shows the dealer's branch-level vehicle price.",
  },
  {
    q: "Does DriverXtra guarantee the condition of a listed car?",
    a: "No. Vehicle descriptions and condition statements come from the dealer; buyers should inspect the vehicle, history, and paperwork before committing.",
  },
  {
    q: "Where can I find warranty information?",
    a: "Any dealer or manufacturer warranty details must be requested directly from the dealer and confirmed in writing before purchase.",
  },
  {
    q: "What happens after I contact a dealer?",
    a: "Your enquiry goes to the dealer for that specific branch and stock number so they can confirm availability, arrange a viewing, or answer questions.",
  },
  {
    q: "Can I reserve a vehicle?",
    a: "Reservation terms and deposits are set by the individual dealer, not DriverXtra.",
  },
  {
    q: "How do I choose a dealership branch?",
    a: "Use the Branch dropdown at the top right of the storefront header to switch between participating locations and view that branch's address and stock.",
  },
  {
    q: "Why is an advertised listing marked Ad?",
    a: "Paid placements are always labelled Ad so buyers can tell sponsored promotion apart from organic branch inventory.",
  },
  {
    q: "Can a dealer remove customer reviews?",
    a: "No. Dealers cannot delete or edit verified customer reviews; reviews are governed by DriverXtra's review standards.",
  },
  {
    q: "How can I report an incorrect listing?",
    a: "Use the Report an issue button on the storefront to flag misleading pricing, unavailable stock, or fraud concerns without revealing your identity to the dealer.",
  },
  {
    q: "Do I need to create an account to browse?",
    a: "No. Storefronts and branch inventory can be browsed without signing in or creating an account.",
  },
  {
    q: "Can a dealer staff member edit every branch?",
    a: "Only authorized representatives with branch-level permissions can update inventory or business details for a given branch.",
  },
  {
    q: "How does a dealer get a storefront?",
    a: "Dealers must complete business registration, branch, and inventory feed checks before a storefront can be activated.",
  },
  {
    q: "Will the storefront appear as a special Google vehicle listing?",
    a: "Storefronts are proposed DriverXtra pages; appearance in external search results depends on search indexing and is not guaranteed.",
  },
];
