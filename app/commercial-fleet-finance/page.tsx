import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import BusinessContext from "@/components/commercial-fleet-finance/BusinessContext";
import FleetPlanner from "@/components/commercial-fleet-finance/FleetPlanner";
import { faqs, labels, structures, type LabelKind } from "@/components/commercial-fleet-finance/data";

export const metadata: Metadata = {
  title: "Commercial / Fleet Finance — DriverXtra",
  description: "Explore ways businesses may fund work vehicles and fleets: finance structures, a fleet builder and an illustrative business loan.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

export default function CommercialFleetFinancePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="uppercase">
                  <Link href={hrefFor("Compare Vehicle Finance")} className="transition-colors hover:text-white">
                    Finance
                  </Link>{" "}
                  / By need
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Commercial / Fleet Finance</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">Explore ways businesses may fund work vehicles and fleets.</p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[265/155] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/commercial-fleet-finance/hero-fleet-truck.webp"
                alt="A white articulated truck on an open road under a blue sky"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="your-business" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Your business" title="Tell us what you're planning (optional)" description="Your choices only tailor this guide. They aren't a business check." />
          <BusinessContext />
        </div>
      </section>

      <section id="structures" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Structures" title="How the main finance structures differ" description="Names and rules vary by market and provider. This is a general comparison." />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Structure", "Who owns it", "You own it at the end?", "Return the vehicles?", "Purchase option", "Balloon / residual"].map((h) => (
                      <th key={h} scope="col" className="px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {structures.map((s) => (
                    <tr key={s.name} className="group border-b border-slate-200 align-top transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {s.name}
                      </th>
                      <td className="max-w-[220px] px-3 py-3 text-ink">{s.owner}</td>
                      <td className="px-3 py-3 text-ink">{s.end}</td>
                      <td className="px-3 py-3 text-ink">{s.ret}</td>
                      <td className="px-3 py-3 text-ink">{s.option}</td>
                      <td className="px-3 py-3 text-ink">{s.balloon}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <FleetPlanner />

      <section id="labels" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Labels" title="How to read the labels on this page" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(labels) as LabelKind[]).map((k, i) => {
              const l = labels[k];
              return (
                <Reveal key={k} delay={i * 80} className="h-full">
                  <article className={`group h-full rounded-2xl border border-slate-200 bg-white p-4 ${hoverCard}`}>
                    <h3 className={`flex items-center gap-2 text-[14px] font-semibold ${l.tone}`}>
                      <span className={`h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-150 ${l.dot}`} />
                      {l.label}
                    </h3>
                    <p className="mt-2 text-[13px] text-slate-600">{l.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="business-credit" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Business credit" title="What a provider may ask for" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
                <div className="relative aspect-[380/140] overflow-hidden">
                  <Image
                    src="/images/commercial-fleet-finance/business-credit-review.webp"
                    alt="A person signing a business document"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-ink">Business credit review</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    Providers may look at your business&apos;s trading history, accounts and credit file. Some ask for a personal guarantee from a director or owner. Requirements depend on the
                    provider, your business and the market.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink">
                  <Lock className="h-4 w-4" /> Keep documents secure
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Don&apos;t send company accounts, owner ID or bank details through this page or by unverified email. Share them only through a provider&apos;s secure, permissioned process.
                </p>
                <h3 className="mt-5 text-[15px] font-bold text-ink">Ready to talk?</h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-600">The fleet team can help with acquisition and quotes. Sending an enquiry is never an acceptance of terms.</p>
                <Link
                  href={hrefFor("Fleet Solutions")}
                  className="group mt-4 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand"
                >
                  Fleets &amp; Enterprise <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </article>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="mt-6 text-[13px] text-slate-600">
              Also see{" "}
              <Link href={hrefFor("Commercial & Fleet Insurance")} className="font-semibold text-blue-700 underline underline-offset-4 transition-colors hover:text-gold">
                Commercial &amp; Fleet Insurance
              </Link>
              ,{" "}
              <Link href={hrefFor("EV Finance")} className="font-semibold text-blue-700 underline underline-offset-4 transition-colors hover:text-gold">
                EV Finance
              </Link>{" "}
              and{" "}
              <Link href={hrefFor("Finance Disclosures")} className="font-semibold text-blue-700 underline underline-offset-4 transition-colors hover:text-gold">
                Finance Disclosures
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <FaqSection id="fleet-finance-faqs" eyebrow="FAQ" title="Commercial and fleet finance questions" faqs={faqs} className="bg-white" />
    </>
  );
}
