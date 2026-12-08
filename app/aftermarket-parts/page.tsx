import { Suspense } from "react";
import type { Metadata } from "next";
import FaqSection from "@/components/ui/FaqSection";
import ExplainerCards from "@/components/ui/ExplainerCards";
import AftermarketPartsBrowser from "@/components/parts/AftermarketPartsBrowser";
import ChoosingParts from "@/components/parts/ChoosingParts";
import { faqs, partQuestions } from "@/components/parts/data";

export const metadata: Metadata = {
  title: "Aftermarket Parts — DriverXtra",
  description:
    "Shop aftermarket, refurbished and performance parts from participating sellers, and review fitment and road-use notes before you buy.",
};

export default function AftermarketPartsPage() {
  return (
    <>
      <Suspense fallback={null}>
        <AftermarketPartsBrowser />
      </Suspense>
      <ExplainerCards
        eyebrow="Reading a part listing"
        title="Four separate questions for every part"
        description="“Aftermarket” is a product category — not a quality score, a safety certificate or proof it fits."
        items={partQuestions}
        whatLabel="What it means"
        neverLabel="What it doesn't"
        className="bg-slate-50"
      />
      <ChoosingParts />
      <FaqSection
        eyebrow="Aftermarket parts questions"
        title="Shopping parts on DriverXtra"
        description="Fitment, claims, legality and returns — what's checked and what isn't."
        faqs={faqs}
        className="bg-white"
      />
    </>
  );
}
