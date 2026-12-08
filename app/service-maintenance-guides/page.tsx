import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CircleCheck, FileText, Info, ListChecks } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import GuideLibrary from "@/components/parts-fitment-guides/GuideLibrary";
import SymptomChecker from "@/components/service-maintenance-guides/SymptomChecker";
import { RECALL_CHECK_URL, faqs, guides, risks, serviceOptions } from "@/components/service-maintenance-guides/data";

export const metadata: Metadata = {
  title: "Service & Maintenance Guides — DriverXtra",
  description:
    "Independent guides to looking after your vehicle, understanding a service, and knowing when to get help. Educational only — not a diagnosis or a repair quote.",
};

const textLink = "underline underline-offset-2 transition-colors hover:text-ink";

export default function ServiceMaintenanceGuidesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="uppercase">
                  <Link href={hrefFor("Automotive Insights")} className="transition-colors hover:text-white">
                    Insights
                  </Link>{" "}
                  / Guides
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Service &amp; Maintenance Guides</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Independent guides to looking after your vehicle, understanding a service, and knowing when to get help. Educational only — not a diagnosis or a
                repair quote.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/service-maintenance-guides/hero-workshop-car-on-lift.webp"
                alt="A car raised on a lift inside a service workshop"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <GuideLibrary
        guides={guides}
        risks={risks}
        showTopic={false}
        placeholder="e.g. tyres, warning light"
        idPrefix="sg"
        headings={{ decides: "What to check", have: "Have ready", mixups: "Common mistakes", professional: "When to get help" }}
        footnote="Educational only — not a diagnosis or a repair quote."
      />

      <section id="symptoms" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Symptoms" title="I've noticed a problem" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] text-slate-600">
              Pick what you&apos;ve noticed to see how urgent it usually is. This is a hint about where to look — not a diagnosis.
            </p>
          </Reveal>
          <div className="mt-8 grid items-center gap-6 lg:grid-cols-2">
            <Reveal delay={150}>
              <SymptomChecker />
            </Reveal>
            <Reveal direction="left" delay={200}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/service-maintenance-guides/symptoms-suv-sunset.webp"
                  alt="A blue SUV parked on a mountain road at sunset"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="schedules" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Schedules" title="Your vehicle's service schedule" />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
            <div>
              <Reveal delay={100}>
                <p className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-[13px] text-blue-950">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>
                    <span className="font-semibold">Can&apos;t determine a schedule here yet.</span> No manufacturer schedule source is connected, so we won&apos;t show a
                    universal interval or say a car is &quot;all clear&quot;.
                  </span>
                </p>
              </Reveal>
              <ul className="mt-4 space-y-3 text-[13px] text-ink">
                {[
                  { icon: FileText, color: "text-emerald-600", node: <>Use the service book or handbook for your exact engine and market.</> },
                  {
                    icon: CircleCheck,
                    color: "text-emerald-600",
                    node: <>Check whether the severe-use schedule applies — for example mostly short trips or towing.</>,
                  },
                  {
                    icon: ListChecks,
                    color: "text-emerald-600",
                    node: (
                      <>
                        Use the{" "}
                        <Link href={`${hrefFor("Maintenance Economics")}#service-due`} className={textLink}>
                          service due check
                        </Link>{" "}
                        with the interval from your book.
                      </>
                    ),
                  },
                ].map((item, i) => (
                  <Reveal as="li" key={i} delay={150 + i * 80} className="group flex items-start gap-2">
                    <item.icon className={`mt-0.5 h-4 w-4 shrink-0 ${item.color} transition-transform duration-300 group-hover:scale-110`} aria-hidden />
                    <span>{item.node}</span>
                  </Reveal>
                ))}
              </ul>
              <Reveal delay={400}>
                <p className="mt-4 text-[12px] text-slate-500">
                  Servicing, faults, warranty, recalls and technical bulletins are separate things.{" "}
                  <a href={RECALL_CHECK_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
                    Check for recalls<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  .
                </p>
              </Reveal>
            </div>
            <Reveal direction="left" delay={200}>
              <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src="/images/service-maintenance-guides/schedule-signing-service-book.webp"
                  alt="A person signing paperwork with a pen"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="options" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Options" title="Where to get servicing done" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] text-slate-600">Compare on the same scope of work — the task list, parts and price — not the name of the service.</p>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Option", "Typically", "Ask about"].map((h) => (
                      <th key={h} scope="col" className="w-1/3 px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {serviceOptions.map((o) => (
                    <tr key={o.option} className="group border-b border-slate-200 transition-colors hover:bg-slate-50">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {o.option}
                      </th>
                      <td className="px-3 py-3 text-ink">{o.typically}</td>
                      <td className="px-3 py-3 text-ink">{o.ask}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-3 text-[12px] text-slate-500">
              Ready to book?{" "}
              <Link href={hrefFor("Browse Verified Providers")} className={textLink}>
                Browse verified providers
              </Link>{" "}
              ·{" "}
              <Link href={hrefFor("Maintenance Economics")} className={textLink}>
                Maintenance Economics
              </Link>{" "}
              ·{" "}
              <Link href={hrefFor("Parts & Fitment Guides")} className={textLink}>
                Parts &amp; Fitment Guides
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <FaqSection id="service-guide-faqs" eyebrow="FAQ" title="Service guide questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
