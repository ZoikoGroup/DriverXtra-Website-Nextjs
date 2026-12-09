import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

export type AdvertiserClaimItem = {
  id: string;
  content: ReactNode;
};

const DEFAULT_REQUIRED_ITEMS: AdvertiserClaimItem[] = [
  {
    id: "claims-backed-by-evidence",
    content: "Claims backed by evidence we can see",
  },
  {
    id: "exact-vehicles-or-products",
    content: "The exact vehicles or products a claim applies to",
  },
  {
    id: "prices-with-market-and-date",
    content: "Prices with the market and the date they apply",
  },
  {
    id: "warranty-terms-and-limitations",
    content: "Warranty terms and limitations shown where the claim is made",
  },
];

const DEFAULT_NOT_ALLOWED_ITEMS: AdvertiserClaimItem[] = [
  {
    id: "unsupported-superlatives",
    content: 'Unsupported superlatives like "best" or "safest"',
  },
  {
    id: "guaranteed-finance-or-insurance",
    content: "Guaranteed finance or insurance approval",
  },
  {
    id: "ads-styled-like-editorial",
    content: "Ads styled to look like editorial without a label",
  },
  {
    id: "products-banned-prohibited-content",
    content: (
      <>
        Products banned under{" "}
        <a
          href="/prohibited-content"
          className="underline underline-offset-2 transition-colors hover:text-ink"
        >
          Prohibited Content
        </a>
      </>
    ),
  },
];

type WhatAdvertisersCanAndCantSaySectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  requiredHeading?: string;
  notAllowedHeading?: string;
  requiredItems?: AdvertiserClaimItem[];
  notAllowedItems?: AdvertiserClaimItem[];
  className?: string;
};

export default function WhatAdvertisersCanAndCantSaySection({
  id = "what-advertisers-can-and-cant-say",
  eyebrow = "Claims",
  title = "What advertisers can — and can't — say",
  description,
  requiredHeading = "Required",
  notAllowedHeading = "Not allowed",
  requiredItems = DEFAULT_REQUIRED_ITEMS,
  notAllowedItems = DEFAULT_NOT_ALLOWED_ITEMS,
  className = "bg-[#F6F8FB]",
}: WhatAdvertisersCanAndCantSaySectionProps) {
  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-20 ${className}`}>
      <div className={container}>
        <Reveal delay={40}>
          <SectionTitle
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </Reveal>

        <div className="mt-7 grid gap-5 lg:grid-cols-12">
          {/* Left Card: Required */}
          <Reveal delay={75} className="lg:col-span-6">
            <article className="h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7">
              <h3 className="text-xs font-extrabold text-ink sm:text-sm">
                {requiredHeading}
              </h3>

              <ul className="mt-4 space-y-3">
                {requiredItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-emerald-600"
                    />
                    <span>{item.content}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Right Card: Not Allowed */}
          <Reveal delay={110} className="lg:col-span-6">
            <article className="h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7">
              <h3 className="text-xs font-extrabold text-ink sm:text-sm">
                {notAllowedHeading}
              </h3>

              <ul className="mt-4 space-y-3">
                {notAllowedItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600"
                  >
                    <X
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-red-500"
                    />
                    <span>{item.content}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
