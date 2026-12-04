import type { Metadata } from "next";
import Image from "next/image";
import PartsSellerFaq from "@/components/parts-seller-verification/PartsSellerFaq";
import {
  ListingScopeDemo,
  PartsSellerDemoCenter,
  SellerStatusExample,
} from "@/components/parts-seller-verification/PartsSellerInteractive";
import {
  BADGE_MEANING_ROWS,
  PART_RISK_BANDS,
} from "@/components/parts-seller-verification/data";

export const metadata: Metadata = {
  title: "Parts Seller Verification — DriverXtra",
  description:
    "Checked seller controls — not a guarantee for parts. Verification covers a seller's business and supply sources for specific part categories and countries.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4A5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
      {children}
    </p>
  );
}

export default function PartsSellerVerificationPage() {
  return (
    <div className="bg-white pb-[36px] font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0B1220] pt-[22px] pb-[50px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-[24px]">
          <div className="grid grid-cols-1 items-center gap-[28px] lg:min-h-[272.09px] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <div className="flex flex-col gap-[8.8px] pt-[6.05px]">
              <p className="flex items-center gap-[8px] text-[13.5px] font-bold leading-[20.93px] text-[#F5B400]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
                TRUST &amp; SAFETY / VERIFICATION
              </p>
              <h1
                id="ps1"
                className="pt-[10.2px] text-[36px] font-bold leading-[1.19] tracking-[-0.0216em] text-white sm:text-[48.2px] sm:leading-[58.24px]"
              >
                Parts Seller Verification
              </h1>
              <p className="max-w-[600px] pb-[0.59px] text-[18px] font-normal leading-[28.8px] text-[#C9D1E0]">
                Checked seller controls — not a guarantee for parts. Verification
                <br className="hidden sm:inline" /> covers a seller&apos;s business and supply sources for specific part
                <br className="hidden sm:inline" /> categories and countries.
              </p>
            </div>

            <figure className="relative h-[220px] w-full self-end overflow-hidden rounded-[16px] bg-[#18233A] sm:h-[272.09px]">
              <Image
                src="/images/parts-seller-verification/hero-car-parts.png"
                alt="Car parts on a workshop bench"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* What it means */}
      <section id="pv-means" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>What it means</SectionEyebrow>
            <h2
              id="pv-means-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0212em] text-[#172033] sm:text-[33.9px] sm:leading-[41.4px]"
            >
              What the badge says — and what it doesn&apos;t
            </h2>
          </header>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D7DEE8]">
                  <th className="w-1/2 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Don&apos;t assume
                  </th>
                  <th className="w-1/2 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    What&apos;s actually true
                  </th>
                </tr>
              </thead>
              <tbody>
                {BADGE_MEANING_ROWS.map((row) => (
                  <tr key={row.dontAssume} className="border-b border-[#D7DEE8]">
                    <th
                      scope="row"
                      className="w-1/2 px-[10px] py-[10px] align-top text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                    >
                      <span className="inline-flex items-center gap-[6px]">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                          className="shrink-0"
                        >
                          <path
                            d="M12 4L4 12M4 4L12 12"
                            stroke="#B42318"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{row.dontAssume}</span>
                      </span>
                    </th>
                    <td className="w-1/2 px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.whatsTrue}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Example */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[12px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Example</SectionEyebrow>
            <h2
              id="pv-ex-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0212em] text-[#172033] sm:text-[33.9px] sm:leading-[41.4px]"
            >
              How a seller&apos;s status appears
            </h2>
          </header>

          <SellerStatusExample />
        </div>
      </section>

      {/* On listings */}
      <section id="pv-card" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[12px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>On listings</SectionEyebrow>
            <h2
              id="pv-card-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              The badge only shows on listings in scope
            </h2>
            <p className="pt-[3.78px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              Example Parts Co. is verified for routine maintenance parts and body accessories in the UK.
              <br className="hidden sm:inline" /> Choose a listing category:
            </p>
          </header>

          <ListingScopeDemo />
        </div>
      </section>

      {/* Part categories */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.21px]">
            <SectionEyebrow>Part categories</SectionEyebrow>
            <h2
              id="pv-risk-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              How part categories are treated
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              Proposed defaults. Final rules depend on country and Legal approval.
            </p>
          </header>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D7DEE8]">
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Risk band
                  </th>
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Examples
                  </th>
                  <th className="w-1/3 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Default treatment
                  </th>
                </tr>
              </thead>
              <tbody>
                {PART_RISK_BANDS.map((row) => (
                  <tr key={row.band} className="border-b border-[#D7DEE8]">
                    <th
                      scope="row"
                      className="w-1/3 px-[10px] py-[10px] align-top text-[14px] font-semibold leading-[21.7px]"
                    >
                      <span className={`inline-flex items-center gap-[5px] ${row.textClass}`}>
                        <i
                          aria-hidden="true"
                          className={`inline-block size-[8px] shrink-0 rounded-[4px] ${row.dotClass}`}
                        />
                        <span>{row.band}</span>
                      </span>
                    </th>
                    <td className="w-1/3 px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.examples}
                    </td>
                    <td className="w-1/3 px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.treatmentLines.map((line, idx) => (
                        <span key={line}>
                          {idx > 0 && (
                            <>
                              <br className="hidden lg:inline" />{" "}
                            </>
                          )}
                          {line}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* For sellers */}
      <section id="pv-apply" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[12px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>For sellers</SectionEyebrow>
            <h2
              id="pv-apply-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0216em] text-[#172033] sm:text-[33.3px] sm:leading-[41.4px]"
            >
              Parts seller verification center
            </h2>
            <p className="flex flex-wrap items-center gap-[6px] pt-[5px] pb-[0.56px]">
              <span className="text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
                For authorized representatives.
              </span>
              <span className="inline-flex items-center rounded-[4px] border border-dashed border-[#C9A227] bg-[#FFF3C4] px-[7px] pt-[1px] pb-[2.27px] text-[10.5px] font-extrabold leading-[16.27px] tracking-[0.05em] text-[#6A4A00] uppercase">
                Prototype — nothing is sent
              </span>
            </p>
          </header>

          <div className="grid grid-cols-1 items-center gap-[28px] pt-[20px] lg:grid-cols-2">
            <PartsSellerDemoCenter />

            <figure className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-[#E8ECF3] sm:h-[376.25px]">
              <Image
                src="/images/parts-seller-verification/supplier-invoices-735998.png"
                alt="Supplier invoices on a desk"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <PartsSellerFaq />
    </div>
  );
}
