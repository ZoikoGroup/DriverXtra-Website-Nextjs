import type { Metadata } from "next";
import Image from "next/image";
import CheckoutExample from "@/components/secure-payments/CheckoutExample";
import SecurePaymentsFaq from "@/components/secure-payments/SecurePaymentsFaq";
import {
  FOUR_STEPS,
  PAYMENT_LIMITS,
  PAYMENT_STATUSES,
} from "@/components/secure-payments/data";

export const metadata: Metadata = {
  title: "Secure Payments — DriverXtra",
  description:
    "How paying through DriverXtra checkout would work: a clear total before you pay, card details handled by a payment provider, and honest status updates.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4A5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
      {children}
    </p>
  );
}

export default function SecurePaymentsPage() {
  return (
    <div className="bg-white pb-[36px] font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0B1220] pt-[22px] pb-[30px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-[24px]">
          <div className="grid grid-cols-1 items-center gap-[28px] lg:min-h-[272.09px] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <div className="flex flex-col gap-[8.8px] pt-[6.05px]">
              <p className="flex items-center gap-[8px] text-[13.5px] font-bold leading-[20.93px] text-[#F5B400]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
                TRUST &amp; SAFETY / TRANSACTION PROTECTION
              </p>
              <h1
                id="sy1"
                className="pt-[10.2px] text-[36px] font-bold leading-[1.19] tracking-[-0.0213em] text-white sm:text-[48.9px] sm:leading-[58.24px]"
              >
                Secure Payments
              </h1>
              <p className="max-w-[600px] pb-[0.59px] text-[18px] font-normal leading-[28.8px] text-[#C9D1E0]">
                How paying through DriverXtra checkout would work: a clear total
                <br className="hidden sm:inline" /> before you pay, card details handled by a payment provider, and
                <br className="hidden sm:inline" /> honest status updates.
              </p>
            </div>

            <figure className="relative h-[220px] w-full self-end overflow-hidden rounded-[16px] bg-[#18233A] sm:h-[272.09px]">
              <Image
                src="/images/secure-payments/hero-card-payment.png"
                alt="A card payment being made"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="sy-how" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>How it works</SectionEyebrow>
            <h2
              id="sy-how-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0215em] text-[#172033] sm:text-[33.5px] sm:leading-[41.4px]"
            >
              Four steps
            </h2>
          </header>

          <ol className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_STEPS.map(({ step, title, lines }) => (
              <li
                key={step}
                className="flex flex-col gap-[6px] rounded-[12px] border border-[#D7DEE8] bg-white p-[12px]"
              >
                <b className="grid size-[26px] shrink-0 place-items-center rounded-[13px] bg-[#0B1220] text-[12px] font-black leading-[18.6px] text-[#F5B400]">
                  {step}
                </b>
                <span className="flex flex-1 flex-col justify-center gap-[2.7px]">
                  <span className="text-[14px] font-black leading-[21.7px] text-[#172033]">
                    {title}
                  </span>
                  <span className="text-[11.7px] font-medium leading-[18px] text-[#667085]">
                    {lines.map((line, idx) => (
                      <span key={line}>
                        {idx > 0 && (
                          <>
                            <br className="hidden lg:inline" />{" "}
                          </>
                        )}
                        {line}
                      </span>
                    ))}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Example */}
      <CheckoutExample />

      {/* Statuses */}
      <section id="sy-status" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[8px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Statuses</SectionEyebrow>
            <h2
              id="sy-status-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0213em] text-[#172033] sm:text-[33.8px] sm:leading-[41.4px]"
            >
              What each payment status means
            </h2>
          </header>

          <div className="w-full overflow-x-auto pt-[24px]">
            <table className="w-full min-w-[480px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D7DEE8]">
                  <th className="w-1/2 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Status
                  </th>
                  <th className="w-1/2 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Meaning
                  </th>
                </tr>
              </thead>
              <tbody>
                {PAYMENT_STATUSES.map((row) => (
                  <tr key={row.code} className="border-b border-[#D7DEE8]">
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

      {/* Limits */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Limits</SectionEyebrow>
            <h2
              id="sy-scope-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0212em] text-[#172033] sm:text-[33.9px] sm:leading-[41.4px]"
            >
              What paying through checkout isn&apos;t
            </h2>
          </header>

          <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-2 lg:gap-[48px]">
            <ul className="flex flex-col gap-[8px]">
              {PAYMENT_LIMITS.map((item) => (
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

            <figure className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-[#E8ECF3] sm:h-[370px]">
              <Image
                src="/images/secure-payments/padlock-laptop-735998.png"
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
      <SecurePaymentsFaq />
    </div>
  );
}
