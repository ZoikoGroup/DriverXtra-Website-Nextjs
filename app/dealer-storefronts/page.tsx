import type { Metadata } from "next";
import StorefrontExplorer from "@/components/dealer-storefronts/StorefrontExplorer";
import DealerStorefrontFaq from "@/components/dealer-storefronts/DealerStorefrontFaq";

export const metadata: Metadata = {
  title: "Dealer Storefronts — DriverXtra",
  description:
    "A dealer's own page on DriverXtra: business details, branches and current listings, with honest prices and a clear way to ask questions.",
};

export default function DealerStorefrontsPage() {
  return (
    <div className="bg-white font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0b1220] px-4 pt-[18px] pb-[46px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[2.8px]">
          <h1
            id="df1"
            className="pt-[14.2px] text-[36px] font-bold leading-[1.18] tracking-[-1.04px] text-white sm:text-[48.5px] sm:leading-[58.24px]"
          >
            Dealer Storefronts
          </h1>
          <p className="max-w-[600px] pb-[0.59px] text-[18px] font-normal leading-[28.8px] text-[#c9d1e0]">
            A dealer&apos;s own page on DriverXtra: business details, branches and
            <br className="hidden sm:inline" /> current listings, with honest prices and a clear way to ask questions.
            <br className="hidden sm:inline" /> This is a proposed design — explore an example below.
          </p>
        </div>
      </section>

      {/* Interactive Storefront */}
      <StorefrontExplorer />

      {/* FAQ */}
      <DealerStorefrontFaq />
    </div>
  );
}
