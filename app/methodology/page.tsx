import {
  MethodologiesHeroSection,
  MethodLibrarySection,
  EveryFigureSaysWhatKindItIsSection,
  SeeACalculationStepByStepSection,
  CanICompareTheseTwoFiguresSection,
  SourcesAndQualityChecksSection,
  ChangeLogAndCorrectionsSection,
  MethodologyQuestionsFaqSection,
} from "@/components/methodology";

export default function MethodologyPage() {
  return (
    <main>
      <MethodologiesHeroSection />
      <MethodLibrarySection />
      <EveryFigureSaysWhatKindItIsSection />
      <SeeACalculationStepByStepSection />
      <CanICompareTheseTwoFiguresSection />
      <SourcesAndQualityChecksSection />
      <ChangeLogAndCorrectionsSection />
      <MethodologyQuestionsFaqSection />
    </main>
  );
}
