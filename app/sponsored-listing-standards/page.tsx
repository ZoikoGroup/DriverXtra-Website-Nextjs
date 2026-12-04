import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, X } from "lucide-react";
import ListingLookComparison from "@/components/sponsored-listing-standards/ListingLookComparison";
import ClaimChecker from "@/components/sponsored-listing-standards/ClaimChecker";
import SponsoredListingFaq from "@/components/sponsored-listing-standards/SponsoredListingFaq";
import {
  CLAIM_EVIDENCE_ROWS,
  LABEL_PRINCIPLES,
  NOT_ALLOWED_ITEMS,
  PROPOSED_FORMATS,
  REVIEW_STEPS,
} from "@/components/sponsored-listing-standards/data";

export const metadata: Metadata = {
  title: "Sponsored Listing Standards — DriverXtra",
  description: "How paid listings are identified and reviewed.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4a5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
      {children}
    </p>
  );
}

export default function SponsoredListingStandardsPage() {
  return (
    <div className="bg-white font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0b1220] px-4 pt-[22px] pb-[30px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid items-center gap-[28px] lg:grid-cols-[1.3fr_0.7fr]">
            <div className="flex flex-col gap-[9px] pt-[6.05px]">
              <p className="flex items-center gap-[8px] text-[13.5px] font-bold leading-[20.93px] text-[#f5b400]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
                FOR BUSINESS / GROWTH
              </p>
              <h1
                id="sl1"
                className="pt-[10px] text-[36px] font-bold leading-[1.18] tracking-[-1.04px] text-white sm:text-[48.6px] sm:leading-[58.24px]"
              >
                Sponsored Listing Standards
              </h1>
              <p className="max-w-[600px] pb-[0.8px] text-[18px] font-normal leading-[28.8px] text-[#c9d1e0]">
                How paid listings are identified and reviewed.
              </p>
            </div>

            <figure className="relative h-[220px] w-full overflow-hidden rounded-[16px] bg-[#18233a] sm:h-[263.36px]">
              <Image
                src="/images/sponsored-listing-standards/hero-sponsored-listing-car.jpg"
                alt="A car shown in a listing photo"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Labels */}
      <section id="sl-label" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[14px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Labels</SectionEyebrow>
            <h2
              id="sl-label-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              How a sponsored listing looks
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
              Illustrative examples — synthetic, not live listings.
            </p>
          </header>

          <ListingLookComparison />

          <div className="grid grid-cols-1 items-stretch gap-[20px] md:grid-cols-3">
            {LABEL_PRINCIPLES.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col gap-[9.3px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]"
              >
                <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                  {item.title}
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Scope */}
      <section id="sl-what" className="scroll-mt-28 bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[32px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Scope</SectionEyebrow>
            <h2
              id="sl-what-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[34px] sm:leading-[41.4px]"
            >
              What can — and can&apos;t — be sponsored
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-2">
            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Proposed formats
              </h3>
              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {PROPOSED_FORMATS.map((item) => (
                  <li key={item} className="flex items-start gap-[10px]">
                    <Check className="mt-[3.5px] size-[16px] shrink-0 text-[#0f7b55]" strokeWidth={2.2} />
                    <span className="text-[15px] font-normal leading-[23.25px] text-[#172033]">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-[2px] text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
                Formats are proposed and need market approval before use.
              </p>
            </article>

            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Not allowed
              </h3>
              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {NOT_ALLOWED_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-[10px]">
                    <X className="mt-[3.5px] size-[16px] shrink-0 text-[#b42318]" strokeWidth={2.2} />
                    <span className="text-[15px] font-normal leading-[23.25px] text-[#172033]">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Claims */}
      <section id="sl-claims" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[14px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Claims</SectionEyebrow>
            <h2
              id="sl-claims-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Claims need evidence
            </h2>
            <p className="pt-[3.8px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
              Facts in an ad — price, mileage, condition, warranty, finance — must be current, specific
              <br className="hidden sm:inline" /> and backed by evidence for the market shown.
            </p>
          </header>

          <ClaimChecker />

          <div className="w-full overflow-x-auto pt-[6px]">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <caption className="pb-[6px] text-left text-[14px] font-bold leading-[21.7px] text-[#172033]">
                Evidence by claim type
              </caption>
              <thead>
                <tr className="border-b border-[#d7dee8]">
                  <th className="w-1/2 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Claim
                  </th>
                  <th className="w-1/2 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    What&apos;s needed
                  </th>
                </tr>
              </thead>
              <tbody>
                {CLAIM_EVIDENCE_ROWS.map((row) => (
                  <tr key={row.claim} className="border-b border-[#d7dee8]">
                    <th
                      scope="row"
                      className="px-[10px] py-[10px] text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                    >
                      {row.claim}
                    </th>
                    <td className="px-[10px] py-[10px] text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.needed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Review & appeals */}
      <section id="sl-review" className="scroll-mt-28 bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[10px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Review &amp; appeals</SectionEyebrow>
            <h2
              id="sl-review-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              How a sponsored listing would be reviewed
            </h2>
          </header>

          <ol className="grid grid-cols-1 items-stretch gap-[8px] pt-[22px] sm:grid-cols-2 lg:grid-cols-5">
            {REVIEW_STEPS.map(({ step, title, description }) => (
              <li
                key={step}
                className="flex h-full flex-col gap-[10px] rounded-[12px] border border-[#d7dee8] bg-white p-[12px]"
              >
                <span className="grid size-[26px] place-items-center rounded-full bg-[#0b1220] text-[12px] font-black leading-[18.6px] text-[#f5b400]">
                  {step}
                </span>
                <div className="flex flex-col gap-[2.7px]">
                  <p className="text-[14px] font-black leading-[21.7px] text-[#172033]">{title}</p>
                  <p className="text-[11.7px] font-medium leading-[18px] text-[#667085]">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-1 items-stretch gap-[24px] pt-[4px] lg:grid-cols-2">
            <article className="flex h-full flex-col gap-[9.4px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Appeals
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                If a listing is rejected, the reason is given with a code. An appeal is
                <br className="hidden sm:inline" /> reviewed independently — a reversal isn&apos;t guaranteed.
              </p>
            </article>

            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Report an ad
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                Anyone can report an ad, with no purchase or sign-in needed.
              </p>
              <Link
                href="/report-a-listing"
                id="slRep"
                className="mt-auto flex min-h-[38px] w-full items-center justify-center rounded-full border border-[#d7dee8] bg-white px-[14px] py-[7px] text-center text-[14px] font-semibold leading-[21.7px] text-[#172033] transition-colors hover:border-[#172033]"
              >
                Report an ad
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <SponsoredListingFaq />
    </div>
  );
}
