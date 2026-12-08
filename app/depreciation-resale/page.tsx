import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import DepreciationExplorer from "@/components/depreciation-resale/DepreciationExplorer";
import WhatIfCalculator from "@/components/depreciation-resale/WhatIfCalculator";
import { faqs, sellingRoutes } from "@/components/depreciation-resale/data";

export const metadata: Metadata = {
  title: "Depreciation & Resale — DriverXtra",
  description:
    "How values changed with age for groups of similar vehicles — asking, dealer and trade-in prices shown separately, each against a stated starting point.",
};

export default function DepreciationResalePage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Depreciation &amp; Resale</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                How values changed with age for groups of similar vehicles — asking, dealer and trade-in prices shown separately, each against a stated starting
                point.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/depreciation-resale/hero-grey-coupe-dusk.webp"
                alt="A grey sports coupe parked on a country road at dusk"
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
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">Choose a vehicle group and price type</h2>
          </Reveal>
          <DepreciationExplorer />
        </div>
      </section>

      <section id="selling-routes" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Selling routes" title="Ways to sell — and what each usually means" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Route", "Price", "Effort", "Things to know"].map((h) => (
                      <th key={h} scope="col" className="w-1/4 px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sellingRoutes.map((r) => (
                    <tr key={r.route} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {r.route}
                      </th>
                      <td className="px-3 py-3 text-ink">{r.price}</td>
                      <td className="px-3 py-3 text-ink">{r.effort}</td>
                      <td className="px-3 py-3 text-ink">{r.know}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-3 text-[12px] text-slate-500">
              Selling?{" "}
              <Link href={hrefFor("Pricing Guidance")} className="underline underline-offset-2 transition-colors hover:text-ink">
                Pricing Guidance
              </Link>{" "}
              ·{" "}
              <Link href={hrefFor("Seller Safety")} className="underline underline-offset-2 transition-colors hover:text-ink">
                Seller Safety
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section id="what-if" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="What-if" title="What-if: your own numbers" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-slate-600">
              Compare what you paid with a value you&apos;ve been quoted or seen. Nothing is saved, and no registration or VIN is needed.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <WhatIfCalculator />
          </Reveal>
        </div>
      </section>

      <FaqSection id="depreciation-faqs" eyebrow="FAQ" title="Depreciation questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
