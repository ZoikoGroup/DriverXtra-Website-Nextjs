import {
  VerifiedTransactionReviewsHeroSection,
  HowReviewBecomesVerifiedTransactionSection,
  WhatEachLabelMeansSection,
  HowReviewsWouldAppearSection,
  ReviewAServiceYouveHadSection,
  ReviewQuestionsFaqSection,
} from "@/components/verified-transaction-reviews";
export default function VerifiedTransactionReviewsPage() {
  return (
    <main>
      <VerifiedTransactionReviewsHeroSection />
      <HowReviewBecomesVerifiedTransactionSection />
      <WhatEachLabelMeansSection />
      <HowReviewsWouldAppearSection />
      <ReviewAServiceYouveHadSection />
      <ReviewQuestionsFaqSection />
    </main>
  );
}
