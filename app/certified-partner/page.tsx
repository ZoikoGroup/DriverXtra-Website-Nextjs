import type { Metadata } from "next";
import s from "@/components/certified-partner/certified-partner.module.css";
import {
  CertifiedPartnerHeroSection,
  MeaningSection,
  PartnerRecordSection,
  CheckStatusSection,
  CompareLabelsSection,
  PartnerProgrammeCenterSection,
  CertifiedPartnerFaqSection,
} from "@/components/certified-partner";

export const metadata: Metadata = {
  title: "Certified Partner",
  description: "A DriverXtra programme status for organizations that currently meet published criteria.",
};

export default function CertifiedPartnerPage() {
  return (
    <main className={s.page}>
      <CertifiedPartnerHeroSection />
      <MeaningSection />
      <PartnerRecordSection />
      <CheckStatusSection />
      <CompareLabelsSection />
      <PartnerProgrammeCenterSection />
      <CertifiedPartnerFaqSection />
    </main>
  );
}
