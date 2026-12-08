import type { Metadata } from "next";
import FaqSection from "@/components/ui/FaqSection";
import { faqs } from "@/components/brands/data";
import BrandDirectoryFromUrl from "@/components/url-params/BrandDirectoryFromUrl";

export const metadata: Metadata = {
  title: "All Brands A–Z — DriverXtra",
  description: "Find an automotive brand by name or alias, then explore eligible vehicles in your selected market.",
};

export default function BrandsPage() {
  return (
    <>
      <BrandDirectoryFromUrl />
      <FaqSection
        eyebrow="Brand directory questions"
        title="How the A–Z works"
        description="Names, aliases, markets and what a listing in this directory does and doesn't mean."
        faqs={faqs}
      />
    </>
  );
}
