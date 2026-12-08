import type { Metadata } from "next";
import FaqSection from "@/components/ui/FaqSection";
import ExplainerCards from "@/components/ui/ExplainerCards";
import { labelQuestions } from "@/components/parts/vin-data";
import { faqs } from "@/components/tires-and-wheels/data";
import TyresFromUrl from "@/components/url-params/TyresFromUrl";

export const metadata: Metadata = {
  title: "Tires & Wheels — DriverXtra",
  description:
    "Find tire and wheel options by vehicle details or product specifications — size, season, diameter and bolt pattern. Confirm fitment before ordering.",
};

export default function TiresAndWheelsPage() {
  return (
    <>
      <TyresFromUrl />
      <ExplainerCards
        eyebrow="Reading a part listing"
        title="Each label answers a different question"
        description="“Aftermarket” is a product category — not a quality score, a safety certificate or proof it fits."
        items={labelQuestions}
        whatLabel="What it means"
        neverLabel="What it doesn't"
        className="bg-slate-50"
      />
      <FaqSection
        eyebrow="Aftermarket parts questions"
        title="Tyres & wheels questions"
        description="Fitment, claims, legality and returns — what's checked and what isn't."
        faqs={faqs}
        className="bg-white"
      />
    </>
  );
}
