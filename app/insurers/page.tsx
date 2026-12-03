import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, CheckCircle2, Lock, ShieldCheck, User, X } from "lucide-react";
import { InsurerMarketProvider } from "@/components/insurers/MarketContext";
import MarketSelector from "@/components/insurers/MarketSelector";
import AuthorizationLookup from "@/components/insurers/AuthorizationLookup";
import ReadinessChecklist from "@/components/insurers/ReadinessChecklist";
import InsurerFaq from "@/components/insurers/InsurerFaq";
import {
  AUTH_RECORDED_ITEMS,
  DO_NOT_SEND_ITEMS,
  PRODUCT_FACTS,
  QUOTE_LIFECYCLE_STEPS,
  ROLES,
} from "@/components/insurers/data";

export const metadata: Metadata = {
  title: "Insurers — DriverXtra",
  description: "Explore insurer partnership requirements and market-specific readiness.",
};

function RoleIcon({ icon }: { icon: "shield" | "user" | "building" }) {
  const cls = "size-[20px] text-[#f5b400]";
  if (icon === "shield") return <ShieldCheck className={cls} strokeWidth={1.8} />;
  if (icon === "user") return <User className={cls} strokeWidth={1.8} />;
  return <Building2 className={cls} strokeWidth={1.8} />;
}

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4a5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
      {children}
    </p>
  );
}

export default function InsurersPage() {
  return (
    <div className="bg-white font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0b1220] px-4 pt-[22px] pb-[30px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid items-center gap-[28px] lg:grid-cols-[1.3fr_0.7fr]">
            <div className="flex flex-col gap-[8.9px] pt-[6.05px]">
              <p className="flex items-center gap-[8px] text-[13.5px] font-bold leading-[20.93px] text-[#f5b400]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
                FOR BUSINESS / FINANCIAL PARTNERS
              </p>
              <h1
                id="in1"
                className="pt-[10.1px] text-[36px] font-bold leading-[1.18] tracking-[-1.04px] text-white sm:text-[48.4px] sm:leading-[58.24px]"
              >
                Insurers
              </h1>
              <p className="max-w-[600px] pb-[0.69px] text-[18px] font-normal leading-[28.8px] text-[#c9d1e0]">
                Explore insurer partnership requirements and market-specific
                <br className="hidden sm:inline" /> readiness.
              </p>
            </div>

            <figure className="relative h-[220px] w-full overflow-hidden rounded-[16px] bg-[#18233a] sm:h-[263.36px]">
              <Image
                src="/images/insurers/hero-insurance-documents.jpg"
                alt="Insurance documents on a desk"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      <InsurerMarketProvider>
        {/* Country / Class / Role Filter */}
        <MarketSelector />

        {/* Roles */}
        <section id="in-roles" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-[32px]">
            <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
              <SectionEyebrow>Roles</SectionEyebrow>
              <h2
                id="in-roles-h"
                className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
              >
                Who does what in vehicle insurance
              </h2>
              <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
                Each role has its own authorization. One doesn&apos;t imply another.
              </p>
            </header>

            <div className="grid grid-cols-1 items-stretch gap-[20px] md:grid-cols-3">
              {ROLES.map((item) => (
                <article
                  key={item.title}
                  className="flex h-full flex-col gap-[9.4px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]"
                >
                  <span className="grid size-[44px] place-items-center rounded-[12px] bg-[#0b1220]">
                    <RoleIcon icon={item.icon} />
                  </span>
                  <h3 className="pt-[4.6px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Authorization */}
        <section id="in-auth" className="scroll-mt-28 bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-[32px]">
            <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
              <SectionEyebrow>Authorization</SectionEyebrow>
              <h2
                id="in-auth-h"
                className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
              >
                How authorization would be checked
              </h2>
              <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
                A company registration alone never shows that a business can carry insurance risk.
              </p>
            </header>

            <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-2">
              <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
                <h3 className="pt-[4px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                  What would be recorded
                </h3>
                <ul className="flex flex-col gap-[8px] pt-[6px]">
                  {AUTH_RECORDED_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-[10px]">
                      <CheckCircle2 className="mt-[3.5px] size-[16px] shrink-0 text-[#0f7b55]" strokeWidth={2} />
                      <span className="text-[15px] font-normal leading-[23.25px] text-[#172033]">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <AuthorizationLookup />
            </div>
          </div>
        </section>
      </InsurerMarketProvider>

      {/* Products & quotes */}
      <section id="in-prod" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[32px] lg:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Products &amp; quotes</SectionEyebrow>
            <h2
              id="in-prod-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.5px] sm:leading-[41.4px]"
            >
              Product information and the quote lifecycle
            </h2>
          </header>

          <div className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-2">
            <article className="flex flex-col gap-[14px] rounded-[18px] border border-[#d7dee8] bg-white p-[20px]">
              <p className="w-full rounded-[4px] border border-dashed border-[#c9a227] bg-[#fff3c4] px-[7px] pt-[1px] pb-[3.72px] text-[10.5px] font-extrabold leading-[16.27px] tracking-[0.525px] text-[#6a4a00] uppercase">
                Example product card — synthetic
              </p>

              <h3 className="pt-[3px] pb-[8px] text-[17.5px] font-bold leading-[20.97px] tracking-[-0.374px] text-[#172033]">
                Personal motor — comprehensive
              </h3>

              <dl className="grid grid-cols-[105px_1fr] gap-x-[16px] gap-y-[8px] pb-[6px] text-[14.5px] leading-[22.48px]">
                {PRODUCT_FACTS.map(({ term, value }) => (
                  <div key={term} className="contents">
                    <dt className="font-normal text-[#667085]">{term}</dt>
                    <dd className="font-semibold text-[#172033]">{value}</dd>
                  </div>
                ))}
              </dl>

              <p className="pt-[10px] text-[13px] font-normal leading-[20.15px] text-[#667085]">
                Product details can only appear with a signed owner and revision date.{" "}
                <Link href="/comprehensive" className="underline underline-offset-2 hover:text-[#172033]">
                  What
                  <br className="hidden sm:inline" /> comprehensive covers
                </Link>
              </p>
            </article>

            <div className="flex flex-col gap-[8px]">
              <div className="w-full overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <caption className="pb-[6px] text-left text-[14px] font-bold leading-[21.7px] text-[#172033]">
                    Four different steps
                  </caption>
                  <thead>
                    <tr className="border-b border-[#d7dee8]">
                      <th className="w-[42%] px-[10px] py-[9.5px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                        Step
                      </th>
                      <th className="px-[10px] py-[9.5px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                        What it is
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {QUOTE_LIFECYCLE_STEPS.map(({ step, description }) => (
                      <tr key={step} className="border-b border-[#d7dee8]">
                        <th
                          scope="row"
                          className="px-[10px] pt-[10px] pb-[18px] align-top text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                        >
                          {step}
                        </th>
                        <td className="px-[10px] py-[9.7px] align-top text-[14px] font-normal leading-[21.7px] text-[#172033]">
                          {description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
                Every step would carry a timestamp and an owner. A price illustration is never shown as a binding
                <br className="hidden sm:inline" /> offer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Data & security */}
      <section id="in-data" className="scroll-mt-28 bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[32px] lg:px-[24px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Data &amp; security</SectionEyebrow>
            <h2
              id="in-data-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Customer data and security
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-2">
            <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#d7dee8] bg-white">
              <figure className="relative aspect-[602/225.75] w-full overflow-hidden bg-[#e8ecf3]">
                <Image
                  src="/images/insurers/data-security-laptop.jpg"
                  alt="A padlock on a laptop keyboard"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </figure>
              <div className="flex flex-col gap-[9.4px] p-[26px]">
                <h3 className="text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                  Sharing customer data
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                  A customer&apos;s details would only go to an insurer after they&apos;ve agreed,
                  <br className="hidden sm:inline" /> with a record of what was shared, with whom and why.
                </p>
              </div>
            </article>

            <article className="flex h-full flex-col gap-[10px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="flex items-center gap-[8px] pt-[4px] text-[18.4px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                <Lock className="size-[20px] shrink-0 text-[#172033]" strokeWidth={2} />
                What not to send
              </h3>

              <ul className="flex flex-col gap-[8px] pt-[6px]">
                {DO_NOT_SEND_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-[10px]">
                    <X className="mt-[3.5px] size-[16px] shrink-0 text-[#b42318]" strokeWidth={2.2} />
                    <span className="text-[15px] font-normal leading-[23.25px] text-[#172033]">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="pt-[4px] text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
                These would only be exchanged through an approved, secure enterprise channel — none
                <br className="hidden sm:inline" /> is live.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Partnering */}
      <section id="in-part" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[14px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Partnering</SectionEyebrow>
            <h2
              id="in-part-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              If you&apos;re exploring a partnership
            </h2>
          </header>

          <div className="grid grid-cols-1 items-start gap-[24px] pt-[18px] lg:grid-cols-2 lg:gap-[48px]">
            <ReadinessChecklist />

            <div className="flex flex-col gap-[12px]">
              <article className="flex flex-col gap-[9.3px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
                <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                  What a partnership could involve
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                  Possible activities, not promises: showing product information, passing consented quote requests, or
                  claims hand-offs. No revenue, quote volume, reach or timeline is implied.
                </p>
                <p className="pt-[0.7px] text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
                  Integrations, sandboxes and APIs are conditional.{" "}
                  <Link href="/developer-hub" className="underline underline-offset-2 hover:text-[#172033]">
                    Developers &amp; Integrations
                  </Link>
                </p>
              </article>

              <article
                id="inApply"
                className="flex flex-col gap-[9.4px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]"
              >
                <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                  Get in touch
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                  There&apos;s no insurer application yet. Use the public partnerships contact
                  <br className="hidden sm:inline" /> — don&apos;t send documents or customer data.
                </p>
                <Link
                  href="/finance-and-insurance-partners"
                  className="mt-[2px] flex min-h-[38px] w-full items-center justify-center rounded-full border border-[#d7dee8] bg-white px-[14px] py-[7.3px] text-center text-[14px] font-semibold leading-[21.7px] text-[#172033] transition-colors hover:border-[#172033]"
                >
                  Partner With Us
                </Link>
              </article>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-[24px] pt-[10px] lg:grid-cols-2">
            <article className="flex flex-col gap-[9.3px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Review stages
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                Requested → in review → more information needed → decision. A receipt is an acknowledgement, not
                acceptance. Declines come with reasons and a correction or appeal route.
              </p>

              <h3 className="pt-[10.7px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Contract and delegated rights
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                Nothing goes live until the agreement is signed by authorized people and checks are complete —
                including who can bind cover and who can use data.
              </p>
            </article>

            <article className="flex flex-col gap-[9.4px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Partner badges
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                A partner label would only appear with current evidence, and is removed when a licence, agreement or
                product lapses.
              </p>

              <h3 className="pt-[10.6px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Claims and complaints
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                The insurer handles claims and complaints under its own procedures.
                <br className="hidden sm:inline" /> DriverXtra makes no universal claims-resolution promise.{" "}
                <Link href="/Help-Center" className="underline underline-offset-2 hover:text-[#172033]">
                  Insurance Help
                </Link>
              </p>
              <p className="pt-[0.6px] text-[13px] font-normal leading-[20.15px] text-[#4a5670]">
                If something goes wrong, routing and badges are suspended first, and records are kept
                <br className="hidden sm:inline" /> securely.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <InsurerFaq />
    </div>
  );
}
