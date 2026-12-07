import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  SellerChallengeDemo,
  VehicleHistoryFaq,
  VehicleHistoryReportExample,
} from "@/components/vehicle-history";
import {
  BEFORE_YOU_BUY_ITEMS,
  FOUR_REPORT_ANSWERS,
  OFFICIAL_SOURCE_LINKS,
  SOURCES_AND_LIMITS,
} from "@/components/vehicle-history/data";

export const metadata: Metadata = {
  title: "Vehicle History — DriverXtra",
  description:
    "A history report shows what was reported to the sources checked — when they were checked. It never proves nothing else happened.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4A5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
      {children}
    </p>
  );
}

export default function VehicleHistoryPage() {
  return (
    <div className="bg-white pb-[36px] font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0B1220] pt-[22px] pb-[50px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-[24px]">
          <div className="grid grid-cols-1 items-center gap-[28px] lg:min-h-[263.36px] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <div className="flex flex-col gap-[8.9px] pt-[6.05px]">
              <p className="flex items-center gap-[8px] text-[13.5px] font-bold leading-[20.93px] text-[#F5B400]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
                TRUST &amp; SAFETY / TRANSACTION PROTECTION
              </p>
              <h1
                id="th1"
                className="pt-[10.1px] text-[36px] font-bold leading-[1.19] tracking-[-0.0215em] text-white sm:text-[48.4px] sm:leading-[58.24px]"
              >
                Vehicle History
              </h1>
              <p className="max-w-[600px] pb-[0.69px] text-[18px] font-normal leading-[28.8px] text-[#C9D1E0]">
                A history report shows what was reported to the sources checked —
                <br className="hidden sm:inline" /> when they were checked. It never proves nothing else happened.
              </p>
            </div>

            <figure className="relative h-[220px] w-full self-end overflow-hidden rounded-[16px] bg-[#18233A] sm:h-[263.36px]">
              <Image
                src="/images/vehicle-history/hero-used-car.png"
                alt="A used car parked on a street"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Reading a report */}
      <section id="vh-mean" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[10px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Reading a report</SectionEyebrow>
            <h2
              id="vh-mean-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Four different answers
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[12px] pt-[22px] sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_REPORT_ANSWERS.map((card) => (
              <article
                key={card.label}
                className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]"
              >
                <p className="pt-[1.11px] pb-[6px]">
                  <span
                    className={`inline-flex items-center gap-[5px] text-[16px] font-normal leading-[24.8px] ${card.textClass}`}
                  >
                    <i
                      aria-hidden="true"
                      className={`inline-block size-[8px] shrink-0 rounded-[4px] ${card.dotClass}`}
                    />
                    <span>{card.label}</span>
                  </span>
                </p>

                <p className="text-[16px] font-normal leading-[24.8px] text-[#4A5670]">
                  {card.lines.map((line, idx) => (
                    <span key={line}>
                      {idx > 0 && (
                        <>
                          <br className="hidden xl:inline" />{" "}
                        </>
                      )}
                      {line}
                    </span>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Example */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[12px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Example</SectionEyebrow>
            <h2
              id="vh-ex-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              An example report
            </h2>
            <p className="flex flex-wrap items-center gap-[6px] pt-[5px] pb-[0.93px]">
              <span className="inline-flex items-center rounded-[4px] border border-dashed border-[#C9A227] bg-[#FFF3C4] px-[7px] pt-[1px] pb-[2.27px] text-[10.5px] font-extrabold leading-[16.27px] tracking-[0.05em] text-[#6A4A00] uppercase">
                Synthetic vehicle
              </span>
              <span className="text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
                Switch scenarios to see how each is shown.
              </span>
            </p>
          </header>

          <VehicleHistoryReportExample />
        </div>
      </section>

      {/* Sources */}
      <section id="vh-src" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Sources</SectionEyebrow>
            <h2
              id="vh-src-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Where each fact comes from — and its limits
            </h2>
          </header>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D7DEE8]">
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Source
                  </th>
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Can show
                  </th>
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Can&apos;t show
                  </th>
                </tr>
              </thead>
              <tbody>
                {SOURCES_AND_LIMITS.map((row) => (
                  <tr key={row.source} className="border-b border-[#D7DEE8]">
                    <th
                      scope="row"
                      className="w-1/3 px-[10px] py-[10px] align-top text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                    >
                      {row.source}
                    </th>
                    <td className="w-1/3 px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.canShow}
                    </td>
                    <td className="w-1/3 px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.cantShow}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Check yourself */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Check yourself</SectionEyebrow>
            <h2
              id="vh-check-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Before you buy
            </h2>
          </header>

          <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-2 lg:gap-[48px]">
            <ul className="flex flex-col gap-[8px]">
              {BEFORE_YOU_BUY_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="mt-[3.5px] shrink-0"
                  >
                    <path
                      d="M13.3327 4L5.99935 11.3333L2.66602 8"
                      stroke="#0F7B55"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-[15px] font-normal leading-[23.25px] text-[#172033]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-[8px] pt-[10px]">
              <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
                Official sources:
              </p>

              <ul className="flex flex-wrap gap-[10px]">
                {OFFICIAL_SOURCE_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontWeight: 650 }}
                      className="inline-flex items-center rounded-full border border-[#D7DEE8] bg-white px-[16px] pt-[8.1px] pb-[8.9px] text-[16px] leading-[24.8px] text-[#172033] transition-colors hover:border-[#0B1220]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <p className="pt-[4px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
                <Link
                  href="/inspection-appraisal"
                  className="underline underline-offset-2 hover:text-[#172033]"
                >
                  Find an inspection
                </Link>{" "}
                ·{" "}
                <Link
                  href="/trust-buyer-safety"
                  className="underline underline-offset-2 hover:text-[#172033]"
                >
                  Buyer Safety
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For sellers */}
      <section id="vh-sell" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.21px]">
            <SectionEyebrow>For sellers</SectionEyebrow>
            <h2
              id="vh-sell-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0215em] text-[#172033] sm:text-[33.5px] sm:leading-[41.4px]"
            >
              Correct a VIN or challenge a record
            </h2>
            <p className="pt-[3.78px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              You can fix your listing&apos;s VIN or challenge a record with evidence. You can&apos;t edit a source&apos;s
              <br className="hidden sm:inline" /> record — only the source can correct it.{" "}
              <span className="ml-[2px] inline-flex items-center rounded-[4px] border border-dashed border-[#C9A227] bg-[#FFF3C4] px-[7px] pt-[1px] pb-[2.27px] align-middle text-[10.5px] font-extrabold leading-[16.27px] tracking-[0.05em] text-[#6A4A00] uppercase">
                Prototype — nothing is sent
              </span>
            </p>
          </header>

          <div className="grid grid-cols-1 items-center gap-[28px] lg:grid-cols-2">
            <SellerChallengeDemo />

            <figure className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-[#E8ECF3] sm:h-[376.25px]">
              <Image
                src="/images/vehicle-history/vehicle-documents-735998.png"
                alt="Vehicle documents on a desk"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <VehicleHistoryFaq />
    </div>
  );
}
