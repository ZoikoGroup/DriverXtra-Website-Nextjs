import {
  CorrectionsAndContactHeroSection,
  WhatDoYouNeedHelpWithSection,
  ReportAnErrorInOurContentSection,
  CheckACaseSection,
  CorrectionsLogSection,
  WhatCanHappenAfterYouReportSection,
  CorrectionsQuestionsFaqSection,
} from "@/components/corrections-contact";

export default function CorrectionsContactPage() {
  return (
    <main>
      <CorrectionsAndContactHeroSection />
      <WhatDoYouNeedHelpWithSection />
      <ReportAnErrorInOurContentSection />
      <CheckACaseSection />
      <CorrectionsLogSection />
      <WhatCanHappenAfterYouReportSection />
      <CorrectionsQuestionsFaqSection />
    </main>
  );
}
