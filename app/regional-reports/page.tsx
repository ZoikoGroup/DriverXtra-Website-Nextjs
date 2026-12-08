import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileText, Scale, TriangleAlert } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import ReportFinder from "@/components/regional-reports/ReportFinder";
import { faqs, readingTips } from "@/components/regional-reports/data";

export const metadata: Metadata = {
  title: "Regional Reports — DriverXtra",
  description:
    "How used-car listings behaved in a region over a stated period — with the source, data date, method and limits shown alongside every figure.",
};

const tipIcons = { file: FileText, alert: TriangleAlert, scale: Scale };

export default function RegionalReportsPage() {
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
                  / Market Intelligence
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Regional Reports</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                How used-car listings behaved in a region over a stated period — with the source, data date, method and limits shown alongside every figure.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/regional-reports/hero-coupe-coastal-road.webp"
                alt="A sports coupe on a winding coastal road at sunset"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="find-a-report" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">Find a regional report</h2>
          </Reveal>
          <ReportFinder />
        </div>
      </section>

      <section id="reading-reports" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Reading reports" title="How to read a regional report" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {readingTips.map((t, i) => {
              const Icon = tipIcons[t.icon];
              return (
                <Reveal key={t.title} delay={i * 90} className="h-full">
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-brand transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[15px] font-bold text-ink">{t.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{t.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection id="regional-report-faqs" eyebrow="FAQ" title="Regional report questions" faqs={faqs} className="bg-white" />
    </>
  );
}
