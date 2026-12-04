import type { Metadata } from "next";
import s from "@/components/promotions-analytics/promotions-analytics.module.css";
import {
  PromotionsHeroSection,
  PromotionsOverviewSection,
  PromotionsFaqSection,
} from "@/components/promotions-analytics";

export const metadata: Metadata = {
  title: "Promotions & Analytics",
  description: "Plan honest promotions and understand their results. Nothing here is live yet.",
};

export default function PromotionsAnalyticsPage() {
  return (
    <main className={s.page}>
      <PromotionsHeroSection />
      <PromotionsOverviewSection />
      <PromotionsFaqSection />
    </main>
  );
}
