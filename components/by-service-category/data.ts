import type { Faq } from "@/components/ui/FaqSection";

export type Category = {
  /** Also the navigation label used to find the category's page. */
  name: string;
  text: string;
  image: string;
  alt: string;
};

const img = (file: string) => `/images/by-service-category/${file}.webp`;

export const categoryGroups: { title: string; categories: Category[] }[] = [
  {
    title: "Care & Repair",
    categories: [
      { name: "Maintenance & Repair", text: "Servicing, repairs and replacement of worn parts.", image: img("maintenance-repair"), alt: "A car with its rear lights on inside a dim workshop" },
      { name: "Inspection & Appraisal", text: "Independent checks of a vehicle's condition, and valuations.", image: img("inspection-appraisal"), alt: "A person signing paperwork at a desk" },
      { name: "Tires & Installation", text: "Buying, fitting, balancing and storing tyres.", image: img("tires-installation"), alt: "A dark saloon car driving on a motorway" },
      { name: "Diagnostics", text: "Reading fault codes and investigating warning lights.", image: img("diagnostics"), alt: "Data charts on a laptop screen" },
      { name: "Detailing & Cosmetics", text: "Cleaning, polishing, paint protection and minor cosmetic work.", image: img("detailing-cosmetics"), alt: "The front of a dark sports car under an overcast sky" },
    ],
  },
  {
    title: "Move & Protect",
    categories: [
      { name: "Transport & Shipping", text: "Moving a vehicle by truck, trailer or driver.", image: img("transport-shipping"), alt: "A lorry driving on an open road under a blue sky" },
      { name: "Roadside Assistance", text: "Help when you break down — towing, jump-starts, lock-outs.", image: img("roadside-assistance"), alt: "A driver's hands on a steering wheel at dusk" },
      { name: "Storage", text: "Secure places to keep a vehicle short- or long-term.", image: img("storage"), alt: "A grey coupe parked on a dark road" },
      { name: "Warranties & Protection", text: "Service contracts and extended warranties.", image: img("warranties-protection"), alt: "Paperwork, receipts and a calculator on a desk" },
    ],
  },
];

export const faqs: Faq[] = [
  {
    q: "How do I choose a service category?",
    a: "Choose the task that most closely matches the work you want, then read its scope. A category does not verify provider competence.",
  },
  { q: "Can I search without knowing my vehicle details?", a: "Yes. You can browse every category without entering a make, model or VIN. Some providers may ask for details later to quote accurately." },
  { q: "Do I need to share my location?", a: "No. Browsing categories doesn't need your location. Sharing it, or entering an area, only helps show providers near you." },
  { q: "Are the category names official provider specialties?", a: "No. They're DriverXtra's way of grouping services. Providers may describe their work differently." },
  {
    q: "Is Diagnostics the same as Maintenance & Repair?",
    a: "Not quite. Diagnostics is about finding out what's wrong — reading fault codes and investigating warning lights. Maintenance & Repair is about fixing it. Many providers do both.",
  },
  { q: "Are all providers in a category verified?", a: "No. Being listed in a category isn't verification. Look for each provider's own verification status and check what it covers." },
  { q: "Are all categories available in my area?", a: "Not always. Availability depends on which providers operate where you are." },
  { q: "Can I book a service directly from a category card?", a: "No. A category card takes you to that service area. Booking, where offered, happens with a specific provider." },
  { q: "What if there are no providers near me?", a: "Try a wider area or a related category. Some services, such as transport, can be arranged from further away." },
  { q: "How are providers ordered?", a: "The order and any sorting options are explained on each results page. A higher position isn't a recommendation." },
  { q: "Are displayed prices final?", a: "No. Prices shown are estimates until a provider confirms the work, parts and any fees in writing." },
  {
    q: "How is roadside assistance different from transport?",
    a: "Roadside assistance is emergency help when you break down. Transport & Shipping is a planned move of a vehicle from one place to another.",
  },
  { q: "Do listed providers support EVs or specialty work?", a: "Some do, but not all. Check each provider's details, or ask them directly, before booking EV or specialist work." },
  { q: "What does verified mean?", a: "It means DriverXtra has checked specific information about a provider, such as identity or licensing. It doesn't guarantee the quality of the work." },
  { q: "Can I read verified-transaction reviews here?", a: "Not on this page. Reviews, where available, are shown on each provider's profile." },
  { q: "Why did my filters disappear when I changed categories?", a: "Filters are specific to each category, so they reset when you switch. Set them again for the new category." },
  { q: "How do I correct a misleading service listing?", a: "Use Report a Listing on the provider's page, or contact support with the details." },
  { q: "Does this page prove DriverXtra has a provider network?", a: "No. Categories show the kinds of services that can be listed — not that providers are available in every category or area." },
];
