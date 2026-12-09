import {
  SponsoredContentPolicyHeroSection,
  EightKindsOfContentSection,
  LabelsBeforeAndAfterAndRankingsSection,
  WhatAdvertisersCanAndCantSaySection,
  FromBriefToRemovalSection,
  ReportAMisleadingAdOrLabelSection,
  SponsoredContentQuestionsFaqSection,
} from "@/components/sponsored-content-policy";

export default function SponsoredContentPolicyPage() {
  return (
    <main>
      <SponsoredContentPolicyHeroSection />
      <EightKindsOfContentSection />
      <LabelsBeforeAndAfterAndRankingsSection />
      <WhatAdvertisersCanAndCantSaySection />
      <FromBriefToRemovalSection />
      <ReportAMisleadingAdOrLabelSection />
      <SponsoredContentQuestionsFaqSection />
    </main>
  );
}
