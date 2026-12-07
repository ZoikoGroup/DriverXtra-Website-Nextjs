import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EscrowFaq from "@/components/escrow-where-applicable/EscrowFaq";
import {
  EscrowAvailabilityChecker,
  EscrowTimelineDemo,
  ReportScamActions,
} from "@/components/escrow-where-applicable/EscrowInteractive";
import {
  ESCROW_COMPARE_ROWS,
  ESCROW_SCAM_SIGNS,
  ESCROW_WOULDNT_ITEMS,
  ESCROW_WOULD_ITEMS,
} from "@/components/escrow-where-applicable/data";

export const metadata: Metadata = {
  title: "Escrow — Where Applicable — DriverXtra",
  description:
    "Eligible orders may use an independently administered escrow option, where available. Protection depends on the provider agreement and the transaction's terms.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4A5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
      {children}
    </p>
  );
}

export default function EscrowWhereApplicablePage() {
  return (
    <div className="bg-white pb-[36px] font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0B1220] pt-[22px] pb-[50px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-[24px]">
          <div className="grid grid-cols-1 items-center gap-[28px] lg:min-h-[272.09px] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <div className="flex flex-col gap-[8.8px] pt-[6.05px]">
              <p className="flex items-center gap-[8px] text-[13.5px] font-bold leading-[20.93px] text-[#F5B400]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
                TRUST &amp; SAFETY / TRANSACTION PROTECTION
              </p>
              <h1
                id="es1"
                className="pt-[10.2px] text-[36px] font-bold leading-[1.19] tracking-[-0.0213em] text-white sm:text-[48.9px] sm:leading-[58.24px]"
              >
                Escrow — Where Applicable
              </h1>
              <p className="max-w-[600px] pb-[0.59px] text-[18px] font-normal leading-[28.8px] text-[#C9D1E0]">
                Eligible orders may use an independently administered escrow option,
                <br className="hidden sm:inline" /> where available. Protection depends on the provider agreement and
                <br className="hidden sm:inline" /> the transaction&apos;s terms.
              </p>
            </div>

            <figure className="relative h-[220px] w-full self-end overflow-hidden rounded-[16px] bg-[#18233A] sm:h-[272.09px]">
              <Image
                src="/images/escrow-where-applicable/hero-escrow-paperwork.png"
                alt="Paperwork and a calculator for a vehicle purchase"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Availability */}
      <section id="es-avail" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Availability</SectionEyebrow>
            <h2
              id="es-avail-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Could escrow apply to a purchase?
            </h2>
            <p className="pt-[3.79px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              Escrow would only ever be offered inside a specific DriverXtra transaction after every check
              <br className="hidden lg:inline" /> passes. This shows why it may not apply — it isn&apos;t an offer.
            </p>
          </header>

          <EscrowAvailabilityChecker />
        </div>
      </section>

      {/* How it would work */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>How it would work</SectionEyebrow>
            <h2
              id="es-how-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              An example escrow timeline
            </h2>
            <p className="pt-[4px] pb-[0.93px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              Step through a synthetic transaction to see what each status would mean.
            </p>
          </header>

          <EscrowTimelineDemo />
        </div>
      </section>

      {/* Scope */}
      <section id="es-scope" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[14px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.21px]">
            <SectionEyebrow>Scope</SectionEyebrow>
            <h2
              id="es-scope-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0212em] text-[#172033] sm:text-[34px] sm:leading-[41.4px]"
            >
              What escrow would — and wouldn&apos;t — do
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[24px] pt-[18px] lg:grid-cols-2">
            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]">
              <h3 className="flex items-center gap-[6px] pt-[4px] text-[19px] font-bold leading-[21.28px] tracking-[-0.02em] text-[#172033]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M16.6663 5L7.49967 14.1667L3.33301 10"
                    stroke="#172033"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Would</span>
              </h3>
              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {ESCROW_WOULD_ITEMS.map((item) => (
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
                        d="M13.3337 4L6.00033 11.3333L2.66699 8"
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
            </article>

            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]">
              <h3 className="flex items-center gap-[6px] pt-[4px] text-[19px] font-bold leading-[21.28px] tracking-[-0.02em] text-[#172033]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M15 5L5 15M5 5L15 15"
                    stroke="#172033"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Wouldn&apos;t</span>
              </h3>
              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {ESCROW_WOULDNT_ITEMS.map((item) => (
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
                        d="M12 4L4 12M4 4L12 12"
                        stroke="#B42318"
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
            </article>
          </div>

          <div
            id="esProv"
            className="flex flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]"
          >
            <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.0215em] text-[#172033]">
              Escrow provider
            </h3>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#4A5670]">
              No escrow provider is approved. DriverXtra won&apos;t name or link to a provider until one is approved.
            </p>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[8px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5.2px] pt-[4.21px]">
            <SectionEyebrow>Compare</SectionEyebrow>
            <h2
              id="es-compare-h"
              className="pb-[0.58px] text-[28px] font-bold leading-[1.23] tracking-[-0.0213em] text-[#172033] sm:text-[33.8px] sm:leading-[41.4px]"
            >
              Escrow, standard payment and finance are
              <br className="hidden sm:inline" /> different
            </h2>
          </header>

          <div className="w-full overflow-x-auto pt-[24px]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D7DEE8]">
                  <th className="w-1/4 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]" />
                  <th className="w-1/4 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Escrow (where available)
                  </th>
                  <th className="w-1/4 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Standard payment
                  </th>
                  <th className="w-1/4 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Finance
                  </th>
                </tr>
              </thead>
              <tbody>
                {ESCROW_COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-[#D7DEE8]">
                    <th
                      scope="row"
                      className="w-1/4 px-[10px] py-[10px] align-top text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                    >
                      {row.label}
                    </th>
                    <td className="w-1/4 px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.escrow}
                    </td>
                    <td className="w-1/4 px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.standard}
                    </td>
                    <td className="w-1/4 px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.finance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
            <Link
              href="/finance-disclosures#topic-fees-and-charges"
              className="underline underline-offset-2 hover:text-[#172033]"
            >
              About finance costs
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
      </section>

      {/* Escrow scams */}
      <section id="es-scam" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Escrow scams</SectionEyebrow>
            <h2
              id="es-scam-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              How to spot fake escrow
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              Fake escrow is a common vehicle scam. A real option would never arrive this way.
            </p>
          </header>

          <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[4px]">
              <ul className="flex flex-col gap-[8px]">
                {ESCROW_SCAM_SIGNS.map((item) => (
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
                        d="M14.4866 12.0015L9.15329 2.66812C9.037 2.46292 8.86836 2.29224 8.66457 2.1735C8.46078 2.05475 8.22915 1.99219 7.99329 1.99219C7.75743 1.99219 7.52579 2.05475 7.322 2.1735C7.11822 2.29224 6.94958 2.46292 6.83329 2.66812L1.49995 12.0015C1.38241 12.205 1.32077 12.4361 1.32129 12.6711C1.32181 12.9062 1.38447 13.137 1.50292 13.34C1.62136 13.5431 1.79138 13.7112 1.99575 13.8273C2.20011 13.9435 2.43156 14.0036 2.66662 14.0015H13.3333C13.5672 14.0012 13.797 13.9394 13.9995 13.8223C14.202 13.7052 14.3701 13.5368 14.487 13.3342C14.6038 13.1315 14.6653 12.9017 14.6653 12.6678C14.6652 12.4338 14.6036 12.204 14.4866 12.0015Z"
                        stroke="#0F7B55"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8 6V8.66667M8 11.3333H8.00667"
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

              <ReportScamActions />
            </div>

            <figure className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-[#E8ECF3] sm:h-[370px]">
              <Image
                src="/images/escrow-where-applicable/padlock-laptop-5a5e70.png"
                alt="A padlock on a laptop keyboard"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <EscrowFaq />
    </div>
  );
}
