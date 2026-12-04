import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgePreviewExample,
  SellerDemoCenter,
} from "@/components/verified-seller/VerifiedSellerInteractive";
import VerifiedSellerFaq from "@/components/verified-seller/VerifiedSellerFaq";
import {
  CHECKED_PROPOSED_ITEMS,
  MEANING_CARDS,
  NOT_CHECKED_ITEMS,
} from "@/components/verified-seller/data";

export const metadata: Metadata = {
  title: "Verified Seller — DriverXtra",
  description:
    "Verification refers to specific seller-account checks. It does not guarantee a listing, vehicle, payment or transaction.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4A5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
      {children}
    </p>
  );
}

function MeaningCardIcon({ icon }: { icon: "checks" | "date" | "scope" }) {
  if (icon === "checks") {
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
          d="M16.6663 10.835C16.6663 15.0017 13.7497 17.085 10.283 18.2933C10.1015 18.3549 9.90429 18.3519 9.72467 18.285C6.24967 17.085 3.33301 15.0017 3.33301 10.835V5.00168C3.33301 4.78066 3.42081 4.5687 3.57709 4.41242C3.73337 4.25614 3.94533 4.16834 4.16634 4.16834C5.83301 4.16834 7.91634 3.16834 9.36634 1.90168C9.54289 1.75084 9.76747 1.66797 9.99967 1.66797C10.2319 1.66797 10.4565 1.75084 10.633 1.90168C12.0913 3.17668 14.1663 4.16834 15.833 4.16834C16.054 4.16834 16.266 4.25614 16.4223 4.41242C16.5785 4.5687 16.6663 4.78066 16.6663 5.00168V10.835Z"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 9.9987L9.16667 11.6654L12.5 8.33203"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (icon === "date") {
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
          d="M18.3337 10.0013C18.3337 14.6037 14.6027 18.3346 10.0003 18.3346C5.39795 18.3346 1.66699 14.6037 1.66699 10.0013C1.66699 5.39893 5.39795 1.66797 10.0003 1.66797C14.6027 1.66797 18.3337 5.39893 18.3337 10.0013Z"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 5V10L13.3333 11.6667"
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
        d="M10.0003 1.66797L18.3337 5.83464L10.0003 10.0013L1.66699 5.83464L10.0003 1.66797Z"
        stroke="#F5B400"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.66699 14.1667L10.0003 18.3333L18.3337 14.1667M1.66699 10L10.0003 14.1667L18.3337 10"
        stroke="#F5B400"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function VerifiedSellerPage() {
  return (
    <div className="bg-white pb-[36px] font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0B1220] pt-[22px] pb-[50px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-[24px]">
          <div className="grid grid-cols-1 items-center gap-[28px] lg:min-h-[263.36px] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <div className="flex flex-col gap-[8.9px] pt-[6.05px]">
              <p className="flex items-center gap-[8px] text-[13.5px] font-bold leading-[20.93px] text-[#F5B400]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
                TRUST &amp; SAFETY / VERIFICATION
              </p>
              <h1
                id="vs1"
                className="pt-[10.1px] text-[36px] font-bold leading-[1.18] tracking-[-0.0209em] text-white sm:text-[49.7px] sm:leading-[58.24px]"
              >
                What “Verified Seller” means
              </h1>
              <p className="max-w-[600px] pb-[0.69px] text-[18px] font-normal leading-[28.8px] text-[#C9D1E0]">
                Verification refers to specific seller-account checks. It does not
                <br className="hidden sm:inline" /> guarantee a listing, vehicle, payment or transaction.
              </p>
            </div>

            <figure className="relative h-[220px] w-full self-end overflow-hidden rounded-[16px] bg-[#18233A] sm:h-[263.36px]">
              <Image
                src="/images/verified-seller/hero-buyer-seller.png"
                alt="A buyer and seller talking beside a car"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Meaning */}
      <section id="vs-means" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Meaning</SectionEyebrow>
            <h2
              id="vs-means-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              A live, scoped claim
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[20px] md:grid-cols-3">
            {MEANING_CARDS.map((card) => (
              <article
                key={card.title}
                className="flex h-full flex-col gap-[9.4px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]"
              >
                <span className="grid size-[44px] place-items-center rounded-[12px] bg-[#0B1220]">
                  <MeaningCardIcon icon={card.icon} />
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

      {/* Scope */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[10px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Scope</SectionEyebrow>
            <h2
              id="vs-checked-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.021em] text-[#172033] sm:text-[34.3px] sm:leading-[41.4px]"
            >
              What&apos;s checked — and what isn&apos;t
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              Proposed categories. Exact checks depend on the seller type and country.
            </p>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[24px] pt-[22px] lg:grid-cols-2">
            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]">
              <h3 className="flex items-center gap-[6px] pt-[4px] text-[18.3px] font-bold leading-[21.28px] tracking-[-0.0208em] text-[#172033]">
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
                <span>Checked (proposed)</span>
              </h3>
              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {CHECKED_PROPOSED_ITEMS.map((item) => (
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
              <h3 className="flex items-center gap-[6px] pt-[4px] text-[18.7px] font-bold leading-[21.28px] tracking-[-0.0203em] text-[#172033]">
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
                <span>Not checked</span>
              </h3>
              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {NOT_CHECKED_ITEMS.map((item) => (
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
        </div>
      </section>

      {/* Example */}
      <section id="vs-example" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[12px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Example</SectionEyebrow>
            <h2
              id="vs-example-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0215em] text-[#172033] sm:text-[33.5px] sm:leading-[41.4px]"
            >
              How the badge appears on a seller profile
            </h2>
            <p className="pt-[5px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              Switch between states to see how each is shown.
            </p>
          </header>

          <BadgePreviewExample />
        </div>
      </section>

      {/* For sellers */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[12px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>For sellers</SectionEyebrow>
            <h2
              id="vs-sellers-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0216em] text-[#172033] sm:text-[33.3px] sm:leading-[41.4px]"
            >
              Seller verification center
            </h2>
            <p className="flex flex-wrap items-center gap-[6px] pt-[5px] pb-[0.56px]">
              <span className="text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
                Private to you.
              </span>
              <span className="inline-flex items-center rounded-[4px] border border-dashed border-[#C9A227] bg-[#FFF3C4] px-[7px] pt-[1px] pb-[2.27px] text-[10.5px] font-extrabold leading-[16.27px] tracking-[0.05em] text-[#6A4A00] uppercase">
                Prototype — files never leave your browser
              </span>
            </p>
          </header>

          <div className="grid grid-cols-1 items-center gap-[28px] pt-[20px] lg:grid-cols-2">
            <SellerDemoCenter />

            <figure className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-[#E8ECF3] sm:h-[376.25px]">
              <Image
                src="/images/verified-seller/seller-laptop-735998.png"
                alt="A seller working on a laptop"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <VerifiedSellerFaq />
    </div>
  );
}
