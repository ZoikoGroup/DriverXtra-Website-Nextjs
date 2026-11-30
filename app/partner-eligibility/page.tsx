import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import PartnerFlow from "@/components/partner-eligibility/PartnerFlow";
import LicensingCard from "@/components/partner-eligibility/LicensingCard";
import { faqs, statuses } from "@/components/partner-eligibility/data";

export const metadata: Metadata = {
  title: "Partner Eligibility — DriverXtra",
  description: "Explore proposed business-partner criteria for DriverXtra finance partnerships and what review may involve.",
};

export default function PartnerEligibilityPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="uppercase">
                  <Link href={hrefFor("Finance Partners")} className="transition-colors hover:text-white">
                    Finance
                  </Link>{" "}
                  / Eligibility · For organizations
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Partner Eligibility</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">Explore proposed business-partner criteria and what review may involve.</p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[232/145] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/partner-eligibility/hero-partner-agreement.webp"
                alt="A person signing a partnership document"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <PartnerFlow />

      <section id="status-terms" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Status terms" title="What each status would mean" description="Statuses are private to the organization and never shown in a public address or listing." />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th scope="col" className="w-1/2 px-3 py-3 font-semibold">
                      Status
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Meaning
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {statuses.map((s) => (
                    <tr key={s.status} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {s.status}
                      </th>
                      <td className="px-3 py-3 text-ink">{s.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                <h3 className="text-[15px] font-bold text-ink">Commercial terms</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">No commissions, referral payments, rates or deal volumes are offered or implied on this page.</p>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <LicensingCard />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-28 bg-white py-16">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2`}>
          <div>
            <SectionTitle eyebrow="Contact" title="Talk to the partnerships team" />
            <Reveal delay={150}>
              <p className="mt-5 text-[14px] leading-relaxed text-slate-600">
                The partner inquiry route isn&apos;t confirmed yet, so there&apos;s no inquiry form here. You can read about partnering with DriverXtra and contact the team through the existing
                general route.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={hrefFor("Finance Partners")}
                  className="btn-shine group inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]"
                >
                  Partnering with DriverXtra <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href={hrefFor("Contact DriverXtra")}
                  className="inline-flex h-11 items-center rounded-full border border-slate-300 px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
                >
                  Contact DriverXtra
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal direction="left" delay={150}>
            <div className="group relative aspect-[327/205] overflow-hidden rounded-2xl">
              <Image
                src="/images/partner-eligibility/partnerships-team.webp"
                alt="A presenter speaking to a team in a bright office"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection id="partner-eligibility-faqs" eyebrow="FAQ" title="Partner eligibility questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
