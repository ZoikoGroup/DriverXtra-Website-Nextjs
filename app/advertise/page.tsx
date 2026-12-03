import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import DisclosureComparison from "@/components/advertise/DisclosureComparison";
import AdvertisingEnquiryForm from "@/components/advertise/AdvertisingEnquiryForm";
import AdvertiseFaq from "@/components/advertise/AdvertiseFaq";
import {
  AD_POLICY_ROWS,
  CONCEPTUAL_PLACEMENTS,
  CREATIVE_GUIDELINES,
  MEASUREMENT_TERMS,
  PRICING_METHODS,
} from "@/components/advertise/data";

export const metadata: Metadata = {
  title: "Advertise on DriverXtra — DriverXtra",
  description:
    "Learn how advertising could work on DriverXtra — clearly labelled, policy-reviewed and separate from verification and rankings.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4a5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
      {children}
    </p>
  );
}

export default function AdvertisePage() {
  return (
    <div className="bg-white font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0b1220] px-4 pt-[22px] pb-[30px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid items-center gap-[28px] lg:grid-cols-[1.3fr_0.7fr]">
            <div className="flex flex-col gap-[8.9px] pt-[6.05px]">
              <p className="flex items-center gap-[8px] text-[13.5px] font-bold leading-[20.93px] text-[#f5b400]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
                FOR BUSINESS / GROWTH
              </p>
              <h1
                id="av1"
                className="pt-[10.1px] text-[36px] font-bold leading-[1.18] tracking-[-1.04px] text-white sm:text-[48.4px] sm:leading-[58.24px]"
              >
                Advertise on DriverXtra
              </h1>
              <p className="max-w-[600px] pb-[0.69px] text-[18px] font-normal leading-[28.8px] text-[#c9d1e0]">
                Learn how advertising could work on DriverXtra — clearly labelled,
                <br className="hidden sm:inline" /> policy-reviewed and separate from verification and rankings.
              </p>
            </div>

            <figure className="relative h-[220px] w-full overflow-hidden rounded-[16px] bg-[#18233a] sm:h-[263.36px]">
              <Image
                src="/images/advertise/hero-vehicles-forecourt.jpg"
                alt="Vehicles on a forecourt"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Disclosure */}
      <section id="ad-disc" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[10px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Disclosure</SectionEyebrow>
            <h2
              id="ad-disc-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Paid placements are always labelled
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
              Buyers should never have to guess what&apos;s paid for.
            </p>
          </header>

          <DisclosureComparison />
        </div>
      </section>

      {/* Placements */}
      <section id="ad-plc" className="scroll-mt-28 bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[14px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.21px]">
            <SectionEyebrow>Placements</SectionEyebrow>
            <h2
              id="ad-plc-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.8px] sm:leading-[41.4px]"
            >
              Conceptual placements
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
              Ideas under consideration — not available inventory.
            </p>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[12px] pt-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {CONCEPTUAL_PLACEMENTS.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#d7dee8] bg-white"
              >
                <figure className="relative aspect-[297/111.38] w-full overflow-hidden bg-[#e8ecf3]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                </figure>
                <div className="flex flex-1 flex-col gap-[9.3px] px-[26px] pt-[12px] pb-[26px]">
                  <p className="flex items-center gap-[5px] text-[14px] font-normal leading-[21.7px] text-[#4a5670]">
                    <span className="size-[8px] rounded-[4px] border border-[#98a2b3] bg-white" />
                    Conceptual
                  </p>
                  <h3 className="pt-[2px] text-[15px] font-bold leading-[17.92px] tracking-[-0.32px] text-[#172033]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] font-normal leading-[21.7px] text-[#4a5670]">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-2">
            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Creative guidelines
              </h3>
              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {CREATIVE_GUIDELINES.map((item) => (
                  <li key={item} className="flex items-start gap-[10px]">
                    <Check className="mt-[3.5px] size-[16px] shrink-0 text-[#0f7b55]" strokeWidth={2.2} />
                    <span className="text-[15px] font-normal leading-[23.25px] text-[#172033]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="flex h-full flex-col gap-[9.3px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Who can advertise
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                Businesses advertising their own offers, and agencies acting for a named client. Being an advertiser
                doesn&apos;t confer any other access or status.
              </p>

              <h3 className="pt-[10.7px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Targeting
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                Contextual by default — for example, the category being browsed. No targeting on sensitive personal
                traits, and location is only used at market or region level that people choose.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section id="ad-pol" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[14px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Policies</SectionEyebrow>
            <h2
              id="ad-pol-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.3px] sm:leading-[41.4px]"
            >
              Ad policy highlights
            </h2>
          </header>

          <div className="w-full overflow-x-auto pt-[18px]">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#d7dee8]">
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Category
                  </th>
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Status
                  </th>
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    What&apos;s needed
                  </th>
                </tr>
              </thead>
              <tbody>
                {AD_POLICY_ROWS.map((row) => (
                  <tr key={row.category} className="border-b border-[#d7dee8]">
                    <th
                      scope="row"
                      className="px-[10px] py-[10px] align-top text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                    >
                      {row.category}
                    </th>
                    <td className="px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px]">
                      {row.status === "Reviewed" ? (
                        <span className="inline-flex items-center gap-[5px] text-[#7a5200]">
                          <span className="size-[8px] rounded-[4px] bg-[#c98200]" />
                          Reviewed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-[5px] text-[#b42318]">
                          <span className="size-[8px] rounded-[4px] bg-[#b42318]" />
                          Not allowed
                        </span>
                      )}
                    </td>
                    <td className="px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.needed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-2">
            <article className="flex h-full flex-col gap-[9.3px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Paying doesn&apos;t buy trust
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                An ad never gives a seller a verified label, a review, or a better place in organic results. Verification
                and ads are separate systems.{" "}
                <Link
                  href="/provider-verification"
                  className="underline underline-offset-2 hover:text-[#172033]"
                >
                  How
                  <br className="hidden sm:inline" /> Verification Works
                </Link>
              </p>
            </article>

            <article className="flex h-full flex-col gap-[9.3px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Evidence for claims
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                Claims like “lowest price” or “fastest fitting” need evidence before review. Evidence would only be
                collected through a private, secure channel — none exists yet.
              </p>
              <p className="pt-[0.7px] text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
                Sponsored Listing Standards aren&apos;t published yet. See also{" "}
                <Link
                  href="/partner-standards"
                  className="underline underline-offset-2 hover:text-[#172033]"
                >
                  Partner Standards
                </Link>
                .
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Pricing & measurement */}
      <section id="ad-price" className="scroll-mt-28 bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[10px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Pricing &amp; measurement</SectionEyebrow>
            <h2
              id="ad-price-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              How pricing and reporting would work
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
              No rate card is published. These are definitions only.
            </p>
          </header>

          <div className="grid grid-cols-1 items-start gap-[24px] pt-[22px] lg:grid-cols-2">
            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <caption className="pb-[6px] text-left text-[14px] font-bold leading-[21.7px] text-[#172033]">
                  Pricing methods
                </caption>
                <tbody>
                  {PRICING_METHODS.map(({ term, description }) => (
                    <tr key={term} className="border-b border-[#d7dee8]">
                      <th
                        scope="row"
                        className="w-[150px] px-[10px] py-[10px] align-top text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                      >
                        {term}
                      </th>
                      <td className="px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                        {description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <caption className="pb-[6px] text-left text-[14px] font-bold leading-[21.7px] text-[#172033]">
                  Measurement terms
                </caption>
                <tbody>
                  {MEASUREMENT_TERMS.map(({ term, description }) => (
                    <tr key={term} className="border-b border-[#d7dee8]">
                      <th
                        scope="row"
                        className="w-[150px] px-[10px] py-[10px] align-top text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                      >
                        {term}
                      </th>
                      <td className="px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                        {description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Enquire */}
      <section id="ad-inq" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[32px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Enquire</SectionEyebrow>
            <h2
              id="ad-inq-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Advertising enquiry
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
              Tell us what you&apos;re interested in. This doesn&apos;t reserve anything or make you an approved
              <br className="hidden sm:inline" /> advertiser.
            </p>
          </header>

          <AdvertisingEnquiryForm />
        </div>
      </section>

      {/* FAQ */}
      <AdvertiseFaq />
    </div>
  );
}
