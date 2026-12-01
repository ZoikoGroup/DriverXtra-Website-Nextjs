import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CircleCheck, X } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import MarketProvider from "@/components/insurance-market/MarketContext";
import TermCards from "@/components/collision-own-damage/TermCards";
import CoverExplorer from "@/components/collision-own-damage/CoverExplorer";
import ExcessExample from "@/components/collision-own-damage/ExcessExample";
import { claimSteps, collisionEvents, evidence, exclusions, faqs, settlements } from "@/components/collision-own-damage/data";

export const metadata: Metadata = {
  title: "Collision / Own Damage — DriverXtra",
  description:
    "Understand when physical damage to your own vehicle may fall within collision or own-damage cover. It doesn't cover every accident.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";
const textLink = "font-semibold text-ink underline underline-offset-2 transition-colors hover:text-gold";

export default function CollisionOwnDamagePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="text-xs uppercase">
                  <Link href={hrefFor("Compare Insurance")} className="transition-colors hover:text-white">
                    Insurance
                  </Link>{" "}
                  /{" "}
                  <Link href={hrefFor("Coverage Guide")} className="transition-colors hover:text-white">
                    Coverage
                  </Link>
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Collision / Own Damage</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Understand when physical damage to your own vehicle may fall within collision or own-damage cover. It doesn&apos;t cover every accident.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/collision-own-damage/hero-car-city-night.webp"
                alt="A blue sports car parked on a wet rooftop with a city skyline at night"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <MarketProvider note="uses “{costTerm}” · terms vary by insurer.">
        <section id="terms" className="scroll-mt-28 bg-slate-50 py-16">
          <div className={container}>
            <SectionTitle
              eyebrow="Terms"
              title="“Collision” and “own damage”"
              description="Different markets use different names for cover that pays to repair your own vehicle."
            />
            <TermCards />
          </div>
        </section>

        <section id="examples" className="scroll-mt-28 bg-white py-16">
          <div className={container}>
            <SectionTitle eyebrow="Examples" title="Collision events it may cover" description="Each example depends on your policy's wording and exclusions." />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {collisionEvents.map((e, i) => (
                <Reveal key={e.title} delay={i * 90} className="h-full">
                  <article className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
                    <div className="relative aspect-[396/149] overflow-hidden">
                      <Image
                        src={e.image}
                        alt={e.alt}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </div>
                    <div className="p-4">
                      <p className="flex gap-2 text-[12px] text-gold">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        May fall under collision — check your policy
                      </p>
                      <h3 className="mt-3 text-[15px] font-bold text-ink">{e.title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{e.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Reveal className="h-full">
                <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                  <h3 className="text-[14px] font-bold text-ink">Not collisions</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    Theft, fire, weather and animal strikes are often classified differently. See{" "}
                    <Link href={hrefFor("Comprehensive")} className={textLink}>
                      Comprehensive
                    </Link>
                    .
                  </p>
                </article>
              </Reveal>
              <Reveal delay={100} className="h-full">
                <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                  <h3 className="text-[14px] font-bold text-ink">Your car vs other people&apos;s</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    Collision or own-damage cover is about repairing <strong className="text-ink">your</strong> vehicle. Damage or injury you cause to others is usually
                    handled by{" "}
                    <Link href={hrefFor("Liability / Third-Party")} className={textLink}>
                      liability cover
                    </Link>
                    .
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="explorer" className="scroll-mt-28 bg-slate-50 py-16">
          <div className={container}>
            <SectionTitle eyebrow="Explorer" title="Which kind of cover might an event involve?" description="A general orientation, not a claim verdict. Your insurer decides." />
            <CoverExplorer />
          </div>
        </section>

        <section id="exclusions" className="scroll-mt-28 bg-white py-16">
          <div className={container}>
            <SectionTitle eyebrow="Exclusions" title="Common exclusions and restrictions" description="Only your policy lists the exclusions that actually apply." />
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {exclusions.map((x, i) => (
                <Reveal as="li" key={x.title} delay={i * 70}>
                  <div className={`flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5 ${hoverCard}`}>
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    <div>
                      <p className="text-[13px] font-semibold text-ink">{x.title}</p>
                      <p className="mt-0.5 text-[12px] text-slate-500">{x.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="cost-share" className="scroll-mt-28 bg-slate-50 py-16">
          <div className={container}>
            <SectionTitle
              eyebrow="Cost share"
              title="How an excess works"
              description="Some policies use a fixed amount, others a percentage of the loss with a minimum. Try your own example."
            />
            <ExcessExample />
          </div>
        </section>
      </MarketProvider>

      <section id="settlement" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Settlement" title="Repair or total loss" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {settlements.map((s, i) => (
              <Reveal key={s.title} delay={i * 90} className="h-full">
                <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                  <h3 className="text-[14px] font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="claims" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Claims" title="Reporting, claiming and decisions are different steps" />
          <ol className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {claimSteps.map((step, i) => (
              <Reveal as="li" key={step} delay={i * 80} className="h-full">
                <div className={`group h-full rounded-xl border border-slate-200 bg-white p-4 ${hoverCard}`}>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-[12px] font-bold text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                    {i + 1}
                  </span>
                  <p className="mt-3 text-[13px] font-semibold text-ink">{step}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">Evidence that usually helps</h3>
                <ul className="mt-3 space-y-2">
                  {evidence.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[13px] text-ink transition-transform duration-300 hover:translate-x-1">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[12px] text-slate-500">Never upload these here — send them only through your insurer&apos;s own process.</p>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
                <div className="relative aspect-[602/226] overflow-hidden">
                  <Image
                    src="/images/collision-own-damage/claims-paperwork.webp"
                    alt="A person signing a claim form at a desk"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-ink">Claims help</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    A dedicated Claims Guide isn&apos;t published yet. Use the contact details in your policy documents. Suspect fraud?{" "}
                    <Link href={hrefFor("Report Fraud")} className={textLink}>
                      Report Fraud
                    </Link>
                    .
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="collision-faqs" eyebrow="FAQ" title="Collision and own-damage questions" faqs={faqs} className="bg-white" />
    </>
  );
}
