import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Clock, Lock } from "lucide-react";
import { PartnerStandardsProvider } from "@/components/partner-standards/MarketContext";
import StandardsFilterBar from "@/components/partner-standards/StandardsFilterBar";
import StandardsDirectory from "@/components/partner-standards/StandardsDirectory";
import PartnerStandardsFaq from "@/components/partner-standards/PartnerStandardsFaq";
import {
  ASSESSMENT_STEPS,
  EVIDENCE_ROWS,
  RENEWAL_CARDS,
} from "@/components/partner-standards/data";

export const metadata: Metadata = {
  title: "Partner Standards — DriverXtra",
  description:
    "The proposed rules partners would be expected to meet, by partner type, activity and market. Standards explain obligations — they aren't a certification.",
};

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[16.5px] font-bold leading-[25.58px] text-[#4a5670]">
      <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
      {children}
    </p>
  );
}

function RenewalIcon({ icon }: { icon: "clock" | "alert" | "lock" }) {
  const cls = "size-[20px] text-[#f5b400]";
  if (icon === "clock") return <Clock className={cls} strokeWidth={1.8} />;
  if (icon === "alert") return <AlertTriangle className={cls} strokeWidth={1.8} />;
  return <Lock className={cls} strokeWidth={1.8} />;
}

export default function PartnerStandardsPage() {
  return (
    <div className="bg-white font-sans text-[#172033]">
      {/* Hero */}
      <section className="bg-[#0b1220] px-4 pt-[22px] pb-[30px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid items-center gap-[28px] lg:grid-cols-[1.3fr_0.7fr]">
            <div className="flex flex-col gap-[8.8px] pt-[6.05px]">
              <p className="flex items-center gap-[8px] text-[13.5px] font-bold leading-[20.93px] text-[#f5b400]">
                <span className="h-[2px] w-[22px] rounded-[2px] bg-[#f5b400]" />
                FOR BUSINESS / FINANCIAL PARTNERS
              </p>
              <h1
                id="st1"
                className="pt-[10.2px] text-[36px] font-bold leading-[1.18] tracking-[-1.04px] text-white sm:text-[48.6px] sm:leading-[58.24px]"
              >
                Partner Standards
              </h1>
              <p className="max-w-[600px] pb-[0.6px] text-[18px] font-normal leading-[28.8px] text-[#c9d1e0]">
                The proposed rules partners would be expected to meet, by partner
                <br className="hidden sm:inline" /> type, activity and market. Standards explain obligations — they aren&apos;t
                <br className="hidden sm:inline" /> a certification.
              </p>
            </div>

            <figure className="relative h-[220px] w-full overflow-hidden rounded-[16px] bg-[#18233a] sm:h-[263.36px]">
              <Image
                src="/images/partner-standards/hero-partner-review.jpg"
                alt="Two business people reviewing a document"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      <PartnerStandardsProvider>
        {/* Filter Bar */}
        <StandardsFilterBar />

        {/* The standards */}
        <StandardsDirectory />
      </PartnerStandardsProvider>

      {/* Evidence */}
      <section id="st-ev" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[32px]">
          <header className="flex max-w-[720px] flex-col gap-[5.2px] pt-[4.22px]">
            <SectionEyebrow>Evidence</SectionEyebrow>
            <h2
              id="st-ev-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.8px] sm:leading-[41.4px]"
            >
              What evidence would be held, by whom and
              <br className="hidden sm:inline" /> where
            </h2>
            <p className="pt-[3.8px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
              Only what&apos;s needed, kept in restricted systems — never on public pages.
            </p>
          </header>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#d7dee8]">
                  <th className="w-1/4 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Evidence
                  </th>
                  <th className="w-1/4 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Owner
                  </th>
                  <th className="w-1/4 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Where it&apos;s kept
                  </th>
                  <th className="w-1/4 px-[10px] py-[9.6px] text-[14px] font-semibold leading-[21.7px] text-[#667085]">
                    Shown publicly?
                  </th>
                </tr>
              </thead>
              <tbody>
                {EVIDENCE_ROWS.map((row) => (
                  <tr key={row.evidence} className="border-b border-[#d7dee8]">
                    <th
                      scope="row"
                      className="px-[10px] py-[10px] text-[14px] font-semibold leading-[21.7px] text-[#667085]"
                    >
                      {row.evidence}
                    </th>
                    <td className="px-[10px] py-[10px] text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.owner}
                    </td>
                    <td className="px-[10px] py-[10px] text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.location}
                    </td>
                    <td className="px-[10px] py-[10px] text-[14px] font-normal leading-[21.7px] text-[#172033]">
                      {row.publicVisibility}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section id="st-life" className="scroll-mt-28 bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[14px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Assessment</SectionEyebrow>
            <h2
              id="st-life-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.8px] sm:leading-[41.4px]"
            >
              How an assessment would work
            </h2>
            <p className="pt-[4px] pb-[0.56px] text-[16.5px] font-normal leading-[25.58px] text-[#4a5670]">
              Each step is separate. Reaching one doesn&apos;t guarantee the next.
            </p>
          </header>

          <ol className="grid grid-cols-1 gap-[8px] pt-[18px] sm:grid-cols-2 lg:grid-cols-5">
            {ASSESSMENT_STEPS.map(({ step, title, description }) => (
              <li
                key={step}
                className="flex flex-col gap-[6px] rounded-[12px] border border-[#d7dee8] bg-white p-[12px]"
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

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-2">
            <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#d7dee8] bg-white">
              <figure className="relative aspect-[602/225.75] w-full overflow-hidden bg-[#e8ecf3]">
                <Image
                  src="/images/partner-standards/assessment-documents.jpg"
                  alt="Documents being reviewed"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </figure>
              <div className="flex flex-col gap-[9.4px] p-[26px]">
                <h3 className="text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                  If something needs fixing
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                  You&apos;d be told which standard isn&apos;t met, what would fix it, and by when.
                  <br className="hidden sm:inline" /> Corrective action is tracked separately from a decision.
                </p>
              </div>
            </article>

            <article className="flex h-full flex-col gap-[9.4px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]">
              <h3 className="pt-[4px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Appeals
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                Decisions can be appealed to someone not involved in the original
                <br className="hidden sm:inline" /> review.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Renewal & suspension */}
      <section id="st-renew" className="scroll-mt-28 bg-[#f6f8fb] px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[32px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.21px]">
            <SectionEyebrow>Renewal &amp; suspension</SectionEyebrow>
            <h2
              id="st-renew-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Renewal, expiry and suspension
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[20px] md:grid-cols-3">
            {RENEWAL_CARDS.map((card) => (
              <article
                key={card.title}
                className="flex h-full flex-col gap-[9.3px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]"
              >
                <span className="grid size-[44px] place-items-center rounded-[12px] bg-[#0b1220]">
                  <RenewalIcon icon={card.icon} />
                </span>
                <h3 className="pt-[4.7px] text-[17.8px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                  {card.title}
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Concerns & enquiries */}
      <section id="st-contact" className="scroll-mt-28 bg-white px-4 py-[72px] sm:px-6 lg:px-[80px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[10px]">
          <header className="flex max-w-[720px] flex-col gap-[5px] pt-[4.22px]">
            <SectionEyebrow>Concerns &amp; enquiries</SectionEyebrow>
            <h2
              id="st-contact-h"
              className="text-[28px] font-bold leading-[1.23] tracking-[-0.72px] text-[#172033] sm:text-[33.6px] sm:leading-[41.4px]"
            >
              Raise a concern or make an enquiry
            </h2>
          </header>

          <div className="grid grid-cols-1 items-stretch gap-[24px] pt-[22px] lg:grid-cols-2">
            <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#d7dee8] bg-white">
              <figure className="relative aspect-[602/225.75] w-full overflow-hidden bg-[#e8ecf3]">
                <Image
                  src="/images/partner-standards/concerns-padlock.jpg"
                  alt="A padlock on a keyboard"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </figure>
              <div className="flex flex-col gap-[10px] p-[26px]">
                <h3 className="text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                  Report a concern about a partner
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                  Tell us what happened. Don&apos;t include customer data you don&apos;t need to.
                </p>
                <Link
                  href="/report-a-fraud"
                  id="stRep"
                  className="mt-[2px] flex min-h-[38px] w-full items-center justify-center rounded-full border border-[#d7dee8] bg-white px-[14px] py-[7px] text-center text-[14px] font-semibold leading-[21.7px] text-[#172033] transition-colors hover:border-[#172033]"
                >
                  Report a concern
                </Link>
              </div>
            </article>

            <article
              id="stInq"
              className="flex h-full flex-col gap-[9.4px] rounded-[18px] border border-[#d7dee8] bg-white p-[26px]"
            >
              <h3 className="pt-[4px] text-[17.7px] font-bold leading-[21.28px] tracking-[-0.38px] text-[#172033]">
                Partner enquiries
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-[#4a5670]">
                There&apos;s no approved enquiry route yet, so no form is shown. Use the
                <br className="hidden sm:inline" /> general partnerships contact and don&apos;t send documents.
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
      </section>

      {/* FAQ */}
      <PartnerStandardsFaq />
    </div>
  );
}
