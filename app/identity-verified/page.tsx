import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AvailabilitySelector, {
  AccessibilityHelpLink,
  IdentityDemoStatus,
} from "@/components/identity-verified/IdentityInteractive";
import IdentityVerifiedFaq from "@/components/identity-verified/IdentityVerifiedFaq";
import {
  CHECK_STEPS,
  WHAT_IT_DOESNT_MEAN,
  WHAT_LABEL_CHECKS,
} from "@/components/identity-verified/data";

export const metadata: Metadata = {
  title: "Identity Verified — DriverXtra",
  description:
    "An Identity Verified label means one thing: a defined check linked an account to a real person, for a stated scope and period. It doesn't vouch for a seller, a vehicle or a payment.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4A5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#F5B400]" />
      {children}
    </p>
  );
}

function LimitCardIcon({ icon }: { icon: "rating" | "vehicle" | "payment" }) {
  if (icon === "rating") {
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
          d="M15.8332 17.5V15.8333C15.8332 14.9493 15.482 14.1014 14.8569 13.4763C14.2317 12.8512 13.3839 12.5 12.4998 12.5H7.49984C6.61578 12.5 5.76794 12.8512 5.14281 13.4763C4.51769 14.1014 4.1665 14.9493 4.1665 15.8333V17.5"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3332 5.83333C13.3332 7.67428 11.8408 9.16667 9.99984 9.16667C8.15889 9.16667 6.6665 7.67428 6.6665 5.83333C6.6665 3.99238 8.15889 2.5 9.99984 2.5C11.8408 2.5 13.3332 3.99238 13.3332 5.83333Z"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (icon === "vehicle") {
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
          d="M15.8332 14.1654H17.4998C17.9998 14.1654 18.3332 13.832 18.3332 13.332V10.832C18.3332 10.082 17.7498 9.41536 17.0832 9.2487C15.5832 8.83203 13.3332 8.33203 13.3332 8.33203C13.3332 8.33203 12.2498 7.16536 11.4998 6.41536C11.0832 6.08203 10.5832 5.83203 9.99984 5.83203H4.1665C3.6665 5.83203 3.24984 6.16536 2.99984 6.58203L1.83317 8.9987C1.72282 9.32055 1.6665 9.65845 1.6665 9.9987V13.332C1.6665 13.832 1.99984 14.1654 2.49984 14.1654H4.1665"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.49984 14.1667C7.49984 15.0871 6.75365 15.8333 5.83317 15.8333C4.9127 15.8333 4.1665 15.0871 4.1665 14.1667C4.1665 13.2462 4.9127 12.5 5.83317 12.5C6.75365 12.5 7.49984 13.2462 7.49984 14.1667Z"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 14.168H12.5"
          stroke="#F5B400"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.8333 14.1667C15.8333 15.0871 15.0871 15.8333 14.1667 15.8333C13.2462 15.8333 12.5 15.0871 12.5 14.1667C12.5 13.2462 13.2462 12.5 14.1667 12.5C15.0871 12.5 15.8333 13.2462 15.8333 14.1667Z"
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
        d="M3.33317 4.16797H16.6665C17.587 4.16797 18.3332 4.91416 18.3332 5.83464V14.168C18.3332 15.0884 17.587 15.8346 16.6665 15.8346H3.33317C2.4127 15.8346 1.6665 15.0884 1.6665 14.168V5.83464C1.6665 4.91416 2.4127 4.16797 3.33317 4.16797Z"
        stroke="#F5B400"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.6665 8.33203H18.3332M4.99984 12.4987H8.33317"
        stroke="#F5B400"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function IdentityVerifiedPage() {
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
                id="iv1"
                className="pt-[10.2px] text-[36px] font-bold leading-[1.19] tracking-[-0.0216em] text-white sm:text-[48.1px] sm:leading-[58.24px]"
              >
                Identity Verified
              </h1>
              <p className="max-w-[600px] pb-[0.59px] text-[18px] font-normal leading-[28.8px] text-[#C9D1E0]">
                An Identity Verified label means one thing: a defined check linked an
                <br className="hidden sm:inline" /> account to a real person, for a stated scope and period. It doesn&apos;t
                <br className="hidden sm:inline" /> vouch for a seller, a vehicle or a payment.
              </p>
            </div>

            <figure className="relative h-[220px] w-full self-end overflow-hidden rounded-[16px] bg-[#18233A] sm:h-[272.09px]">
              <Image
                src="/images/identity-verified/hero-padlock-laptop-20a706.png"
                alt="A padlock on a laptop keyboard"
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
      <section id="iv-means" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>What it means</SectionEyebrow>
            <h2
              id="iv-means-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0216em] text-[#172033] sm:text-[33.3px] sm:leading-[41.4px]"
            >
              What the label tells you
            </h2>
          </header>

          <div className="grid grid-cols-1 items-start gap-[32px] lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[12px]">
              <div className="flex flex-col gap-[14px] rounded-[18px] border border-[#D7DEE8] bg-white p-[20px]">
                <p className="py-[4px] text-[16px] font-bold leading-[24.8px] text-[#172033]">
                  Sample Seller A.
                </p>

                <span className="inline-flex w-full items-center gap-[6px] rounded-full bg-[#0B1220] px-[12px] py-[5px]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M13.3332 8.66566C13.3332 11.999 10.9998 13.6657 8.2265 14.6323C8.08128 14.6815 7.92353 14.6792 7.77984 14.6257C4.99984 13.6657 2.6665 11.999 2.6665 8.66566V3.999C2.6665 3.82219 2.73674 3.65262 2.86177 3.52759C2.98679 3.40257 3.15636 3.33233 3.33317 3.33233C4.6665 3.33233 6.33317 2.53233 7.49317 1.519C7.63441 1.39833 7.81407 1.33203 7.99984 1.33203C8.1856 1.33203 8.36527 1.39833 8.5065 1.519C9.67317 2.539 11.3332 3.33233 12.6665 3.33233C12.8433 3.33233 13.0129 3.40257 13.1379 3.52759C13.2629 3.65262 13.3332 3.82219 13.3332 3.999V8.66566Z"
                      stroke="#F5B400"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6 8.0013L7.33333 9.33464L10 6.66797"
                      stroke="#F5B400"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-[14px] font-extrabold leading-[21.7px] text-white">
                    Identity Verified
                  </span>
                </span>

                <p className="py-[4px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
                  Account identity check approved 2 Nov 2026 · valid until 2 Nov 2027 · seller accounts,
                  <br className="hidden sm:inline" /> United Kingdom
                </p>
              </div>

              <ul className="flex flex-col gap-[8px]">
                {WHAT_LABEL_CHECKS.map((item) => (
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
                        d="M13.3332 4L5.99984 11.3333L2.6665 8"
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
            </div>

            <figure className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-[#E8ECF3] sm:h-[370px]">
              <Image
                src="/images/identity-verified/meeting-sale-4fcf0e.png"
                alt="Two people meeting to discuss a sale"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Limits */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[10px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Limits</SectionEyebrow>
            <h2
              id="iv-not-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0212em] text-[#172033] sm:text-[34px] sm:leading-[41.4px]"
            >
              What it doesn&apos;t mean
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              Check these separately — the identity label doesn&apos;t cover them.
            </p>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[20px] pt-[22px] md:grid-cols-3">
            {WHAT_IT_DOESNT_MEAN.map((card) => (
              <article
                key={card.title}
                className="flex h-full flex-col gap-[9.4px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]"
              >
                <span className="grid size-[44px] place-items-center rounded-[12px] bg-[#0B1220]">
                  <LimitCardIcon icon={card.icon} />
                </span>
                <h3 className="pt-[4.6px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.0215em] text-[#172033]">
                  {card.title}
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#4A5670]">
                  {card.lines.map((line, idx) => (
                    <span key={line}>
                      {idx > 0 && (
                        <>
                          <br className="hidden lg:inline" />{" "}
                        </>
                      )}
                      {line}
                    </span>
                  ))}
                </p>
              </article>
            ))}
          </div>

          <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
            See{" "}
            <Link
              href="/trust-buyer-safety"
              className="underline underline-offset-2 hover:text-[#172033]"
            >
              Buyer Safety
            </Link>
            ,{" "}
            <Link
              href="/vehicle-history"
              className="underline underline-offset-2 hover:text-[#172033]"
            >
              Vehicle History
            </Link>{" "}
            and{" "}
            <Link
              href="/parts-authenticity"
              className="underline underline-offset-2 hover:text-[#172033]"
            >
              Parts Authenticity
            </Link>
            .
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="iv-how" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[14px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>How it works</SectionEyebrow>
            <h2
              id="iv-how-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0213em] text-[#172033] sm:text-[33.8px] sm:leading-[41.4px]"
            >
              How a check would work
            </h2>
          </header>

          <ol className="grid grid-cols-1 gap-[8px] pt-[18px] sm:grid-cols-2 lg:grid-cols-5">
            {CHECK_STEPS.map(({ step, title, lines }) => (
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

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-2">
            <AvailabilitySelector />

            <article className="flex flex-col gap-[9.3px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px] lg:pb-[34.76px]">
              <h3 className="pt-[4px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.0213em] text-[#172033]">
                If you can&apos;t use a camera
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4A5670]">
                You&apos;d be able to upload a photo or scan from your device instead, or ask
                <br className="hidden xl:inline" /> for an assisted route — subject to availability. The camera is only ever
                <br className="hidden xl:inline" /> turned on when you choose it.
              </p>
              <AccessibilityHelpLink />
            </article>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="bg-white py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Privacy</SectionEyebrow>
            <h2
              id="iv-priv-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0214em] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Your data
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-2">
            <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#D7DEE8] bg-white">
              <figure className="relative aspect-[602/225.75] w-full overflow-hidden bg-[#E8ECF3]">
                <Image
                  src="/images/identity-verified/identity-document-desk-176857.png"
                  alt="An identity document on a desk"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </figure>
              <div className="flex flex-col gap-[9.4px] px-[26px] pt-[20px] pb-[26px]">
                <h3 className="text-[17.8px] font-bold leading-[21.28px] tracking-[-0.0213em] text-[#172033]">
                  What may be collected
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#4A5670]">
                  An image of your identity document and, if needed, a check that you&apos;re
                  <br className="hidden xl:inline" /> the person in it. Only what the check needs.
                </p>
              </div>
            </article>

            <article className="flex h-full flex-col gap-[9.3px] rounded-[18px] border border-[#D7DEE8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.0215em] text-[#172033]">
                Who sees it and for how long
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4A5670]">
                The identity provider and authorized reviewers only — never other
                <br className="hidden xl:inline" /> users. You&apos;d be told how long it&apos;s kept before you start. Document
                <br className="hidden xl:inline" /> details are never shown on your profile.
              </p>
              <p className="pt-[0.7px] text-[13px] font-normal leading-[20.15px] text-[#4A5670]">
                <Link
                  href="/privacy-policy"
                  className="underline underline-offset-2 hover:text-[#172033]"
                >
                  Privacy Policy
                </Link>{" "}
                ·{" "}
                <Link
                  href="/privacy-choices"
                  className="underline underline-offset-2 hover:text-[#172033]"
                >
                  Privacy Choices
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Your status */}
      <section id="iv-you" className="scroll-mt-28 bg-[#F6F8FB] py-[72px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[12px] px-4 sm:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.21px]">
            <SectionEyebrow>Your status</SectionEyebrow>
            <h2
              id="iv-you-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.0215em] text-[#172033] sm:text-[33.5px] sm:leading-[41.4px]"
            >
              Your identity check
            </h2>
            <p className="pt-[5px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4A5670]">
              Private to you.
            </p>
          </header>

          <div className="grid grid-cols-1 items-center gap-[28px] pt-[20px] lg:grid-cols-2">
            <IdentityDemoStatus />

            <figure className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-[#E8ECF3] sm:h-[376.25px]">
              <Image
                src="/images/identity-verified/person-using-laptop-735998.png"
                alt="A person using a laptop"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>

          <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
            Reviewer tools and decision records are internal and aren&apos;t shown here.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <IdentityVerifiedFaq />
    </div>
  );
}
