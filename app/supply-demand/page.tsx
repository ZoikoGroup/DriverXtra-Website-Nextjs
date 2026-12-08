import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import MarketExplorer from "@/components/supply-demand/MarketExplorer";
import { dictionary, faqs, signals } from "@/components/supply-demand/data";

export const metadata: Metadata = {
  title: "Supply & Demand — DriverXtra",
  description:
    "How many used vehicles were listed, how many changed hands, and how much interest there was — kept separate, each with its source and limits.",
};

export default function SupplyDemandPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Supply &amp; Demand</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                How many used vehicles were listed, how many changed hands, and how much interest there was — kept separate, each with its source and limits.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/supply-demand/hero-saloon-city-dusk.webp"
                alt="A sports saloon parked on a rooftop with a city skyline at dusk"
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
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">Choose a market and vehicles</h2>
          </Reveal>
          <MarketExplorer />
        </div>
      </section>

      <section id="interest-indicators" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Interest indicators" title="Observed demand isn't the same as interest" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Signal", "What it is", "What it isn't"].map((h) => (
                      <th key={h} scope="col" className="w-1/3 px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {signals.map((s) => (
                    <tr key={s.signal} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {s.signal}
                      </th>
                      <td className="px-3 py-3 text-ink">{s.is}</td>
                      <td className="px-3 py-3 text-ink">{s.isnt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal direction="up" delay={200}>
            <div className="group relative mt-4 aspect-[8/5] max-w-md overflow-hidden rounded-2xl">
              <Image
                src="/images/supply-demand/indicators-laptop.webp"
                alt="An open laptop on a white desk next to a plant and a yellow mug"
                fill
                sizes="(min-width: 768px) 28rem, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="definitions" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Definitions" title="Measure dictionary" />
          <dl className="mt-8 grid gap-3 md:grid-cols-2">
            {dictionary.map((d, i) => (
              <Reveal key={d.term} delay={i * 80} className="h-full">
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-500 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]">
                  <dt className="text-[14px] font-bold text-ink">{d.term}</dt>
                  <dd className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{d.text}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <FaqSection id="supply-demand-faqs" eyebrow="FAQ" title="Supply and demand questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
