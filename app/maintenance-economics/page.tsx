import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CircleAlert, Flag, Gauge, ShieldCheck, Wrench } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import ServiceDueCheck from "@/components/maintenance-economics/ServiceDueCheck";
import MaintenanceBudget from "@/components/maintenance-economics/MaintenanceBudget";
import { costKinds, faqs, powertrainHeads, powertrainTasks } from "@/components/maintenance-economics/data";

export const metadata: Metadata = {
  title: "Maintenance Economics — DriverXtra",
  description:
    "Plan servicing, wear items and a repair allowance — kept separate, using your vehicle's own schedule and your own prices. Independent research, not a service quote.",
};

const icons = { wrench: Wrench, gauge: Gauge, alert: CircleAlert, shield: ShieldCheck, flag: Flag };

const textLink = "underline underline-offset-2 transition-colors hover:text-ink";

export default function MaintenanceEconomicsPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Maintenance Economics</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Plan servicing, wear items and a repair allowance — kept separate, using your vehicle&apos;s own schedule and your own prices. Independent research,
                not a service quote.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/maintenance-economics/hero-dark-garage-sports-car.webp"
                alt="A black sports car parked in a dimly lit workshop at night"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="what-counts" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="What counts" title="Five kinds of cost — never mixed" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] text-slate-600">Each is planned differently, so they&apos;re kept apart in every figure below.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {costKinds.map((k, i) => {
              const Icon = icons[k.icon];
              const hl = "highlight" in k && k.highlight;
              return (
                <Reveal key={k.title} delay={i * 80} className="h-full">
                  <div
                    className={`group h-full rounded-2xl border bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)] ${
                      hl ? "border-red-200 hover:border-red-300" : "border-slate-200 hover:border-brand/60"
                    }`}
                  >
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 ${
                        hl ? "bg-red-50 text-red-600" : "bg-brand-light text-ink"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-[14px] font-bold text-ink">{k.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{k.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="service-due" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Service due check" title="When is the next service due?" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] text-slate-600">
              Use the interval from your service book. Both the distance and the time limit are checked — whichever comes first.
            </p>
          </Reveal>
          <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1.1fr_1fr]">
            <Reveal delay={150}>
              <ServiceDueCheck />
            </Reveal>
            <Reveal direction="left" delay={200}>
              <div className="group relative aspect-[8/5] overflow-hidden rounded-2xl">
                <Image
                  src="/images/maintenance-economics/service-due-suv-sunset.webp"
                  alt="A blue SUV parked on a mountain road at sunset"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="budget" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Calculator" title="Yearly maintenance budget" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] text-slate-600">
              Enter your own quotes or past invoices. Leave a cost blank if you don&apos;t know it — it won&apos;t be counted as zero.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <MaintenanceBudget />
          </Reveal>
        </div>
      </section>

      <section id="powertrains" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Powertrain" title="What different powertrains need" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Task", ...powertrainHeads].map((h) => (
                      <th key={h} scope="col" className="px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {powertrainTasks.map((t) => (
                    <tr key={t.task} className="group border-b border-slate-200 transition-colors hover:bg-slate-50">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {t.task}
                      </th>
                      {t.cells.map((c, i) => (
                        <td key={i} className={`px-3 py-3 ${c === "No" ? "text-slate-500" : "text-ink"}`}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[12px] text-slate-500">General patterns only — your vehicle&apos;s schedule decides. No powertrain is maintenance-free, and none is always cheaper.</p>
          </Reveal>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Reveal delay={200} className="h-full">
              <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]">
                <div className="relative aspect-[16/8] overflow-hidden">
                  <Image
                    src="/images/maintenance-economics/ev-charging-connector.webp"
                    alt="A charging connector plugged into an electric car"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[14px] font-bold text-ink">Electric vehicles</h3>
                  <p className="mt-1.5 text-[13px] text-slate-600">
                    Fewer service items, but tyres, brakes and cooling still matter.{" "}
                    <Link href={hrefFor("Charging & Energy")} className={textLink}>
                      Charging &amp; Energy
                    </Link>
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={260} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]">
                <h3 className="text-[14px] font-bold text-ink">Find a provider</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                  For a quote, compare providers and get the price in writing first. A quote isn&apos;t permission to repair — you decide.
                </p>
                <p className="mt-3 text-[12px] text-slate-600">
                  <Link href={hrefFor("By Service Category")} className={textLink}>
                    By Service Category
                  </Link>{" "}
                  ·{" "}
                  <Link href={hrefFor("Diagnostics")} className={textLink}>
                    Diagnostics
                  </Link>{" "}
                  ·{" "}
                  <Link href={hrefFor("Ownership Cost Guides")} className={textLink}>
                    Ownership Costs
                  </Link>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="maintenance-faqs" eyebrow="FAQ" title="Maintenance cost questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
