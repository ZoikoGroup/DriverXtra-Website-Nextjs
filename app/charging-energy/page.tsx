import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import ChargingCostCalculator from "@/components/charging-energy/ChargingCostCalculator";
import ChargeTimeEstimator from "@/components/charging-energy/ChargeTimeEstimator";
import { definitions, faqs } from "@/components/charging-energy/data";

export const metadata: Metadata = {
  title: "Charging & Energy — DriverXtra",
  description: "Work out what charging might cost and how long it might take — using your own prices and clearly stated assumptions.",
};

export default function ChargingEnergyPage() {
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
                  / Ownership
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Charging &amp; Energy</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Work out what charging might cost and how long it might take — using your own prices and clearly stated assumptions.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/charging-energy/hero-car-charging-port.webp"
                alt="A charging cable plugged into a silver electric car, the port lit blue"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="monthly-cost" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Calculator" title="Monthly charging cost" />
          <ChargingCostCalculator />
        </div>
      </section>

      <section id="charge-time" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Charge time" title="How long might a charge take?" />
          <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[1.1fr_1fr]">
            <Reveal delay={100}>
              <ChargeTimeEstimator />
            </Reveal>
            <Reveal direction="left" delay={200} className="h-full">
              <div className="group relative h-full min-h-[240px] overflow-hidden rounded-2xl">
                <Image
                  src="/images/charging-energy/charge-time-connector.webp"
                  alt="Close-up of a charging connector in an electric car's charging port"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="definitions" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Definitions" title="Power isn't energy" />
          <Reveal delay={150}>
            <dl className="mt-8 border-t border-slate-200 text-[13px]">
              {definitions.map((d) => (
                <div key={d.term} className="group grid gap-1 border-b border-slate-200 px-3 py-3 transition-colors hover:bg-slate-50 sm:grid-cols-[180px_1fr] sm:gap-4">
                  <dt className="font-semibold text-slate-600 transition-colors group-hover:text-ink">{d.term}</dt>
                  <dd className="text-ink">{d.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-4 text-[12px] text-slate-500">
              More on EVs:{" "}
              <Link href={hrefFor("EV & Charging Guides")} className="underline underline-offset-2 transition-colors hover:text-ink">
                EV &amp; Charging guides
              </Link>{" "}
              ·{" "}
              <Link href={hrefFor("EV Adoption")} className="underline underline-offset-2 transition-colors hover:text-ink">
                EV Adoption
              </Link>{" "}
              ·{" "}
              <Link href={hrefFor("EV Finance")} className="underline underline-offset-2 transition-colors hover:text-ink">
                EV Finance
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <FaqSection id="charging-energy-faqs" eyebrow="FAQ" title="Charging and energy questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
