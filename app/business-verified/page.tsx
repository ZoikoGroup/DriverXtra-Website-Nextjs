import type { Metadata } from "next";
import s from "@/components/business-verified/business-verified.module.css";
import {
  BusinessVerifiedHeroSection,
  MeaningSection,
  StatusExampleSection,
  CheckedLimitsSection,
  VerificationCenterSection,
  BusinessVerifiedFaqSection,
} from "@/components/business-verified";

export const metadata: Metadata = {
  title: "Business Verified",
  description: "A dated check that a registered legal entity exists and is linked to a seller account.",
};

export default function BusinessVerifiedPage() {
  return (
    <main className={s.page}>
      <BusinessVerifiedHeroSection />
      <MeaningSection />
      <StatusExampleSection />
      <CheckedLimitsSection />
      <VerificationCenterSection />
      <BusinessVerifiedFaqSection />
    </main>
  );
}
