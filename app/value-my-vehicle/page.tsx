import type { Metadata } from "next";
import FaqSection from "@/components/ui/FaqSection";
import SellingSafely from "@/components/selling/SellingSafely";
import Hero from "@/components/value-my-vehicle/Hero";
import { faqs } from "@/components/value-my-vehicle/data";
import ValuationWizardFromUrl from "@/components/url-params/ValuationWizardFromUrl";

export const metadata: Metadata = {
  title: "Value My Vehicle — DriverXtra",
  description:
    "Get a market-informed valuation range for your vehicle in four short steps, then choose how you want to sell.",
};

export default function ValueMyVehiclePage() {
  return (
    <>
      <Hero />
      <ValuationWizardFromUrl />
      <SellingSafely className="bg-white py-20 md:py-24" />
      <FaqSection
        eyebrow="Selling questions"
        title="Questions about valuations"
        description="DriverXtra is a marketplace operated by Zoiko Mobility Inc. We don't buy vehicles ourselves."
        faqs={faqs}
        className="bg-white"
      />
    </>
  );
}
