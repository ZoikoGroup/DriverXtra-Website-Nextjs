import {
  VehicleComparisonHeroSection,
  Choose2To4VehiclesSection,
  SideBySideComparisonSection,
  RunningCostPerMileSection,
  OwnershipCostSection,
  SafetyRatingsAndWhatTheyCoverSection,
  SharePrintOrReportAProblemSection,
  WhereTheFiguresComeFromSection,
  ComparisonQuestionsFaqSection,
} from "@/components/vehicle-comparison";

export default function VehicleComparisonPage() {
  return (
    <main>
      <VehicleComparisonHeroSection />
      <Choose2To4VehiclesSection />
      <SideBySideComparisonSection />
      <RunningCostPerMileSection />
      <OwnershipCostSection />
      <SafetyRatingsAndWhatTheyCoverSection />
      <SharePrintOrReportAProblemSection />
      <WhereTheFiguresComeFromSection />
      <ComparisonQuestionsFaqSection />
    </main>
  );
}
