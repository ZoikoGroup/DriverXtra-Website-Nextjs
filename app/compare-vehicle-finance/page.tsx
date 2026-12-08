import type { Metadata } from "next";
import FaqSection from "@/components/ui/FaqSection";
import { FinanceDisclosures, UnderstandingFigures } from "@/components/finance/FinanceInfo";
import { faqs } from "@/components/finance/data";
import FinanceComparisonFromUrl from "@/components/url-params/FinanceComparisonFromUrl";

export const metadata: Metadata = {
  title: "Compare Vehicle Finance — DriverXtra",
  description:
    "See loan and lease options from third-party providers side by side, with the costs that matter explained.",
};

export default function CompareVehicleFinancePage() {
  return (
    <>
      <FinanceComparisonFromUrl />
      <UnderstandingFigures />
      <FinanceDisclosures />
      <FaqSection
        id="finance-faqs"
        eyebrow="Vehicle finance questions"
        title="Before you compare"
        description="Loans, leases, APR and what happens when you continue to a provider."
        faqs={faqs}
        className="bg-white"
      />
    </>
  );
}
