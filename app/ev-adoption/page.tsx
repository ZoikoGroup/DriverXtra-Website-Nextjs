import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import AdoptionExplorer from "@/components/ev-adoption/AdoptionExplorer";
import ChargingCard from "@/components/ev-adoption/ChargingCard";
import { chargingTerms, faqs, officialSources, powertrains } from "@/components/ev-adoption/data";

export const metadata: Metadata = {
  title: "EV Adoption — DriverXtra",
  description:
    "How many new electric vehicles were registered or sold, and their share — with battery-electric and plug-in hybrids kept separate, and every measure clearly named.",
};

export default function EvAdoptionPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">EV Adoption</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                How many new electric vehicles were registered or sold, and their share — with battery-electric and plug-in hybrids kept separate, and every
                measure clearly named.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/ev-adoption/hero-car-charging.webp"
                alt="A charging cable plugged into the charging port of a silver electric car"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="explore" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">Choose a market and measure</h2>
          </Reveal>
          <AdoptionExplorer />
        </div>
      </section>

      <section id="powertrains" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Powertrains" title="What's counted as EV" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Type", "What it is", "In plug-in share?"].map((h) => (
                      <th key={h} scope="col" className="w-1/3 px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {powertrains.map((p) => (
                    <tr key={p.type} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {p.type}
                      </th>
                      <td className="px-3 py-3 text-ink">{p.is}</td>
                      <td className="px-3 py-3 text-ink">{p.counted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="charging" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Charging context" title="Public charging — context only" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-slate-600">
              Charging counts help explain adoption but don&apos;t measure it, and don&apos;t show whether chargers work.
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-6 block">
            <ChargingCard />
          </Reveal>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Reveal delay={200} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]">
                <h3 className="text-[14px] font-bold text-ink">Words that mean different things</h3>
                <ul className="mt-3 space-y-2.5">
                  {chargingTerms.map((t) => (
                    <li key={t.term} className="group flex items-start gap-2 text-[13px] text-slate-600">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 transition-transform duration-300 group-hover:scale-110" aria-hidden />
                      <span>
                        <span className="font-semibold text-ink">{t.term}</span> — {t.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={260} className="h-full">
              <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]">
                <div className="relative aspect-[16/7] overflow-hidden">
                  <Image
                    src="/images/ev-adoption/charging-plug-closeup.webp"
                    alt="Close-up of a charging connector in an electric car's charging port"
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[14px] font-bold text-ink">Using an EV day to day</h3>
                  <p className="mt-1.5 text-[13px] text-slate-600">
                    <Link href={hrefFor("EV & Charging Guides")} className="underline underline-offset-2 transition-colors hover:text-brand-dark">
                      EV &amp; Charging guides
                    </Link>{" "}
                    ·{" "}
                    <Link href={hrefFor("EV Finance")} className="underline underline-offset-2 transition-colors hover:text-brand-dark">
                      EV Finance
                    </Link>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="sources" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Sources" title="Official sources" />
          <ul className="mt-6 flex flex-wrap gap-3">
            {officialSources.map((s, i) => (
              <Reveal as="li" key={s.href} delay={i * 80}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-[12px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-md"
                >
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection id="ev-adoption-faqs" eyebrow="FAQ" title="EV adoption questions" faqs={faqs} className="bg-white" />
    </>
  );
}
