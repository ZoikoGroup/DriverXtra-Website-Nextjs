import type { Metadata } from "next";
import FaqSection from "@/components/ui/FaqSection";
import ExplainerCards from "@/components/ui/ExplainerCards";
import { faqs, listingChecks } from "@/components/oem-parts/data";
import OemFromUrl from "@/components/url-params/OemFromUrl";

export const metadata: Metadata = {
  title: "OEM Parts — DriverXtra",
  description:
    "Browse OEM-classified parts from participating sellers. Review the exact part number, product details and evidence before you buy.",
};

export default function OemPartsPage() {
  return (
    <>
      <OemFromUrl />
      <ExplainerCards
        eyebrow="Reading a part listing"
        title="Five separate checks on every listing"
        description="“Aftermarket” is a product category — not a quality score, a safety certificate or proof it fits."
        items={listingChecks}
        whatLabel="What it means"
        neverLabel="What it doesn't"
        className="bg-slate-50"
      />
      <FaqSection
        eyebrow="Aftermarket parts questions"
        title="Before you buy OEM parts"
        description="Fitment, claims, legality and returns — what's checked and what isn't."
        faqs={faqs}
        className="bg-white"
      />
    </>
  );
}
