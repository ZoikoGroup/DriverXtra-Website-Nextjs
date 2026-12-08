import type { Faq } from "@/components/ui/FaqSection";

export const definitions = [
  { term: "kW (power)", text: "How fast energy flows. A charger's kW is its maximum, not what your car always gets." },
  { term: "kWh (energy)", text: "How much energy. What you pay for." },
  { term: "Battery energy", text: "Energy stored in the battery for driving." },
  { term: "Grid energy", text: "Energy drawn from the supply — more than battery energy because of losses." },
  { term: "AC charging", text: "Home and destination charging, limited by the car's onboard charger." },
  { term: "DC rapid charging", text: "Fast charging that slows as the battery fills and in the cold." },
];

export const gbp = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const kwh = (n: number) => `${n.toLocaleString("en-GB", { maximumFractionDigits: 1 })} kWh`;

export const faqs: Faq[] = [
  {
    q: "Are these real electricity prices?",
    a: "No. DriverXtra doesn't have verified tariff data yet. You enter your own prices, and results are labelled as your assumptions.",
  },
  {
    q: "What's the difference between kW and kWh?",
    a: "kW is power — how fast energy flows. kWh is energy — how much you used and what you pay for. A 7 kW charger running for 2 hours delivers up to 14 kWh.",
  },
  {
    q: "Why does charging use more electricity than the battery stores?",
    a: "Some energy is lost as heat in the charger, cables and battery. That's why the calculator asks for a charging efficiency — 85–95% is typical for home AC charging.",
  },
  {
    q: "Why is there no rapid-charging time?",
    a: "DC rapid charging slows down as the battery fills and when it's cold, following a charging curve that's different for every car. Without that curve, any single number would be misleading.",
  },
  {
    q: "Does a 50 kW charger charge at 50 kW?",
    a: "Not always. 50 kW is the charger's maximum. Your car may accept less, and the rate drops as the battery fills, in the cold, or when a site shares power between chargers.",
  },
  {
    q: "Are standing charges included?",
    a: "No. Standing charges are a fixed daily cost you pay whether or not you charge a car, so they aren't added to the charging cost.",
  },
  {
    q: "Does this show charger availability or prices near me?",
    a: "No. This page doesn't show live charger locations, availability or prices. Check a charging network's app or the charger itself.",
  },
  {
    q: "Will I save money compared with petrol?",
    a: "It depends on your prices, mileage and where you charge. This page doesn't compare with petrol or promise savings — it shows the charging cost from your own numbers.",
  },
];
