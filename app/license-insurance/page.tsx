import {
  LicensingInsuranceHeroSection,
  WhatMayApplyToYourJobSection,
  HowCredentialStatusesAreShownSection,
  ReadingInsuranceEvidenceSection,
  ApprovalLicenceAndInsuranceAreSeparateSection,
  CheckACertificateYouWereGivenSection,
  ConfirmItYourselfSection,
  LicensingAndInsuranceQuestionsFaqSection,
} from "@/components/license-insurance";

export default function LicenseAndInsurancePage() {
  return (
    <main>
      <LicensingInsuranceHeroSection />
      <WhatMayApplyToYourJobSection />
      <HowCredentialStatusesAreShownSection />
      <ReadingInsuranceEvidenceSection />
      <ApprovalLicenceAndInsuranceAreSeparateSection />
      <CheckACertificateYouWereGivenSection />
      <ConfirmItYourselfSection />
      <LicensingAndInsuranceQuestionsFaqSection />
    </main>
  );
}
