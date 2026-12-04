import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FitmentFaq from "@/components/fitment-confidence/FitmentFaq";
import FitmentCompatibilityChecker from "@/components/fitment-confidence/FitmentInteractive";
import {
  FITMENT_RESULTS,
  FITMENT_SOURCE_CARDS,
  SELLER_FITMENT_DISALLOWED,
  SELLER_FITMENT_NEEDED,
} from "@/components/fitment-confidence/data";

export const metadata: Metadata = {
  title: "Fitment Confidence — DriverXtra",
  description:
    "Check whether this part is listed as compatible with your vehicle configuration — based on a named source, checked on a stated date.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4A5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
      {children}
    </p>
  );
}

function SourceCardIcon({ icon }: { icon: "catalog" | "seller" | "vehicle" }) {
  if (icon === "catalog") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12.5007 1.66797H5.00065C4.55862 1.66797 4.1347 1.84356 3.82214 2.15612C3.50958 2.46868 3.33398 2.89261 3.33398 3.33464V16.668C3.33398 17.11 3.50958 17.5339 3.82214 17.8465C4.1347 18.159 4.55862 18.3346 5.00065 18.3346H15.0007C15.4427 18.3346 15.8666 18.159 16.1792 17.8465C16.4917 17.5339 16.6673 17.11 16.6673 16.668V5.83464L12.5007 1.66797Z"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.666 1.66797V5.0013C11.666 5.44333 11.8416 5.86725 12.1542 6.17981C12.4667 6.49237 12.8907 6.66797 13.3327 6.66797H16.666M6.66602 10.8346H13.3327M6.66602 14.168H10.8327"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (icon === "seller") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M15.8327 17.5V15.8333C15.8327 14.9493 15.4815 14.1014 14.8564 13.4763C14.2312 12.8512 13.3834 12.5 12.4993 12.5H7.49935C6.61529 12.5 5.76745 12.8512 5.14233 13.4763C4.5172 14.1014 4.16602 14.9493 4.16602 15.8333V17.5"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3327 5.83333C13.3327 7.67428 11.8403 9.16667 9.99935 9.16667C8.1584 9.16667 6.66602 7.67428 6.66602 5.83333C6.66602 3.99238 8.1584 2.5 9.99935 2.5C11.8403 2.5 13.3327 3.99238 13.3327 5.83333Z"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12.2491 5.25043C12.0965 5.40621 12.0109 5.61564 12.0109 5.83376C12.0109 6.05189 12.0965 6.26132 12.2491 6.4171L13.5825 7.75043C13.7383 7.90312 13.9477 7.98865 14.1658 7.98865C14.3839 7.98865 14.5934 7.90312 14.7491 7.75043L17.8908 4.60876C18.3098 5.53476 18.4367 6.56646 18.2545 7.56639C18.0723 8.56631 17.5897 9.48697 16.871 10.2057C16.1524 10.9244 15.2317 11.407 14.2318 11.5891C13.2318 11.7713 12.2001 11.6445 11.2741 11.2254L5.51581 16.9838C5.18429 17.3153 4.73465 17.5015 4.26581 17.5015C3.79697 17.5015 3.34733 17.3153 3.01581 16.9838C2.68429 16.6522 2.49805 16.2026 2.49805 15.7338C2.49805 15.2649 2.68429 14.8153 3.01581 14.4838L8.77415 8.72543C8.35512 7.79944 8.22824 6.76774 8.41043 5.76781C8.59262 4.76788 9.07522 3.84723 9.79391 3.12853C10.5126 2.40984 11.4333 1.92724 12.4332 1.74505C13.4331 1.56286 14.4648 1.68973 15.3908 2.10876L12.2575 5.2421L12.2491 5.25043Z"
        stroke="#F5B400"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FitmentConfidencePage() {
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
                id="fc1"
                className="pt-[10.1px] text-[36px] font-bold leading-[1.19] tracking-[-0.0214em] text-white sm:text-[48.6px] sm:leading-[58.24px]"
              >
                Fitment Confidence
              </h1>
              <p className="max-w-[600px] pb-[0.69px] text-[18px] font-normal leading-[28.8px] text-[#C9D1E0]">
                Check whether this part is listed as compatible with your vehicle
                <br className="hidden sm:inline" /> configuration — based on a named source, checked on a stated date.
              </p>
            </div>

            <figure className="relative h-[220px] w-full self-end overflow-hidden rounded-[16px] bg-[#18233A] sm:h-[263.36px]">
              <Image
                src="/images/fitment-confidence/hero-brake-parts.png"
                alt="Brake parts on a workshop bench"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Example */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Example</SectionEyebrow>
            <h2
              id="fc-check-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Check an example part
            </h2>
          </header>

          <FitmentCompatibilityChecker />
        </div>
      </section>

      {/* Results */}
      <section id="fc-res" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.21px]">
            <SectionEyebrow>Results</SectionEyebrow>
            <h2
              id="fc-res-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0213em] text-[#172033] sm:text-[33.8px] sm:leading-[41.4px]"
            >
              What each result means
            </h2>
          </header>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D7DEE8]">
                  <th className="w-1/2 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Result
                  </th>
                  <th className="w-1/2 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Meaning
                  </th>
                </tr>
              </thead>
              <tbody>
                {FITMENT_RESULTS.map((row) => (
                  <tr key={row.label} className="border-b border-[#D7DEE8]">
                    <th
                      scope="row"
                      className="w-1/2 px-[10px] py-[10px] align-top text-[14px] font-semibold leading-[21.7px]"
                    >
                      <span className={`inline-flex items-center gap-[5px] ${row.textClass}`}>
                        <i
                          aria-hidden="true"
                          className={`inline-block size-[8px] shrink-0 rounded-[4px] ${row.dotClass}`}
                        />
                        <span>{row.label}</span>
                      </span>
                    </th>
                    <td className="w-1/2 px-[10px] py-[10px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.meaning}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[10px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Sources</SectionEyebrow>
            <h2
              id="fc-src-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Where fitment data comes from
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[20px] pt-[22px] md:grid-cols-3">
            {FITMENT_SOURCE_CARDS.map((card) => (
              <article
                key={card.title}
                className="flex h-full flex-col gap-[9.4px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]"
              >
                <span className="grid size-[44px] place-items-center rounded-[12px] bg-[#0B1220]">
                  <SourceCardIcon icon={card.icon} />
                </span>
                <h3 className="pt-[4.6px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.0215em] text-[#172033]">
                  {card.title}
                </h3>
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

      {/* For sellers */}
      <section id="fc-sell" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>For sellers</SectionEyebrow>
            <h2
              id="fc-sell-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0215em] text-[#172033] sm:text-[33.5px] sm:leading-[41.4px]"
            >
              Adding fitment data to your listings
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-2">
            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[18.1px] font-bold leading-[21.28px] tracking-[-0.021em] text-[#172033]">
                What&apos;s needed
              </h3>
              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {SELLER_FITMENT_NEEDED.map((item) => (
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
            </article>

            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[18px] font-bold leading-[21.28px] tracking-[-0.0211em] text-[#172033]">
                What isn&apos;t allowed
              </h3>
              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {SELLER_FITMENT_DISALLOWED.map((item) => (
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

              <p className="text-[13px] font-normal leading-[20.15px] text-[#4A5670]">
                <Link
                  href="/become-a-parts-seller"
                  className="underline underline-offset-2 hover:text-[#172033]"
                >
                  Parts seller requirements
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FitmentFaq />
    </div>
  );
}
