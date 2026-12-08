import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import GuideLibrary from "@/components/parts-fitment-guides/GuideLibrary";
import DetailsChecklist from "@/components/parts-fitment-guides/DetailsChecklist";
import { faqs, guides, relatedChecks, risks, terms } from "@/components/parts-fitment-guides/data";

export const metadata: Metadata = {
  title: "Parts & Fitment Guides — DriverXtra",
  description:
    "Plain-language guides to what decides whether a part fits — and when to leave it to a professional. Educational only: a guide never says a specific part fits your car.",
};

export default function PartsFitmentGuidesPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Parts &amp; Fitment Guides</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Plain-language guides to what decides whether a part fits — and when to leave it to a professional. Educational only: a guide never says a specific
                part fits your car.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/parts-fitment-guides/hero-workshop-open-door.webp"
                alt="A car with its door open in a workshop next to a red tool chest"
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
        placeholder="e.g. brakes, tyres"
        idPrefix="pg"
        headings={{ decides: "What decides fitment", have: "Details to have ready", mixups: "Common mix-ups", professional: "When to leave it to a professional" }}
        footnote="This guide explains what decides fitment. It never says a specific part fits your car."
      />

      <section id="checklist" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Checklist" title="What details do I need?" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] text-slate-600">
              Pick a part type to see the details that decide fitment, and tick what you know. Nothing is saved, and no VIN is needed.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <DetailsChecklist />
          </Reveal>
        </div>
      </section>

      <section id="terms" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Terms" title="Different claims, not the same thing" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Claim", "What it means", "What it doesn't mean"].map((h) => (
                      <th key={h} scope="col" className="w-1/3 px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {terms.map((t) => (
                    <tr key={t.claim} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {t.claim}
                      </th>
                      <td className="px-3 py-3 text-ink">{t.means}</td>
                      <td className="px-3 py-3 text-ink">{t.not}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Reveal delay={200} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]">
                <h3 className="text-[15px] font-bold text-ink">Related checks</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {relatedChecks.map((c) => (
                    <li key={c}>
                      <Link
                        href={hrefFor(c)}
                        className="inline-flex rounded-full border border-slate-200 px-4 py-2 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand-light hover:shadow-md"
                      >
                        {c}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={260} className="h-full">
              <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]">
                <div className="relative aspect-[16/7] overflow-hidden">
                  <Image
                    src="/images/parts-fitment-guides/fitted-grey-coupe.webp"
                    alt="A grey sports coupe parked on a country road at dusk"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[14px] font-bold text-ink">Need it fitted?</h3>
                  <p className="mt-1.5 text-[13px] text-slate-600">
                    <Link href={hrefFor("Browse Verified Providers")} className="underline underline-offset-2 transition-colors hover:text-ink">
                      Find a service provider
                    </Link>{" "}
                    — check they&apos;re qualified for the system, especially brakes, airbags and EV high-voltage parts.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="guide-faqs" eyebrow="FAQ" title="Guide questions" faqs={faqs} className="bg-white" />
    </>
  );
}
