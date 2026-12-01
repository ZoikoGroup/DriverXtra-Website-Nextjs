import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CircleCheck, CreditCard, FileText, ShieldCheck } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import MarketProvider from "@/components/insurance-market/MarketContext";
import AddOnCards from "@/components/optional-protection/AddOnCards";
import CompareAddOns from "@/components/optional-protection/CompareAddOns";
import OverlapChecker from "@/components/optional-protection/OverlapChecker";
import { faqs, productTypes, restrictions } from "@/components/optional-protection/data";

export const metadata: Metadata = {
  title: "Optional Protection — DriverXtra",
  description:
    "Understand optional add-ons such as roadside help, rental cars and glass cover — what they may do, what they cost, and what to check before choosing.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";
const typeIcons = [ShieldCheck, FileText, CreditCard];

const gapChecks = [
  "Check whether it's insurance or a waiver, and who provides it.",
  "Check whether its cost is added to your loan — that adds interest.",
  "Check cancellation and refund terms.",
];

export default function OptionalProtectionPage() {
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
              <h1 className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">
                Optional Protection
                <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold tracking-normal text-ink">Market dependent</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Understand optional add-ons such as roadside help, rental cars and glass cover — what they may do, what they cost, and what to check before choosing.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/optional-protection/hero-cars-at-sunset.webp"
                alt="Two sports cars parked on a wet street at sunset"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <MarketProvider note="availability not confirmed for any specific provider.">
        <section id="types" className="scroll-mt-28 bg-slate-50 py-16">
          <div className={container}>
            <SectionTitle eyebrow="Types" title="Not every add-on is insurance" description="The same-sounding product can be a different kind of contract, with different rights." />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {productTypes.map((t, i) => {
                const Icon = typeIcons[i];
                return (
                  <Reveal key={t.title} delay={i * 90} className="h-full">
                    <article className={`group h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                        <Icon className="h-4.5 w-4.5" />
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

        <section id="examples" className="scroll-mt-28 bg-white py-16">
          <div className={container}>
            <SectionTitle eyebrow="Examples" title="Common optional add-ons" description="Examples only. Whether one is offered, and its terms, depends on the provider and market." />
            <AddOnCards />
          </div>
        </section>

        <section id="gap-protection" className="scroll-mt-28 bg-slate-50 py-16">
          <div className={`${container} grid items-center gap-10 lg:grid-cols-2`}>
            <div>
              <SectionTitle eyebrow="Boundary" title="Gap protection is different" />
              <Reveal delay={150}>
                <p className="mt-5 text-[14px] leading-relaxed text-slate-600">
                  Gap protection may cover the difference between an insurance payout and what you still owe on a loan or lease after a total loss. It&apos;s not the same as
                  damage cover — it doesn&apos;t repair your car, and it can be sold as insurance or as a finance waiver depending on the market.
                </p>
              </Reveal>
              <ul className="mt-4 space-y-2">
                {gapChecks.map((t, i) => (
                  <Reveal as="li" key={t} delay={200 + i * 60}>
                    <span className="flex gap-2.5 text-[13px] text-ink transition-transform duration-300 hover:translate-x-1">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {t}
                    </span>
                  </Reveal>
                ))}
              </ul>
              <Reveal delay={400}>
                <p className="mt-4 text-[12px] text-slate-500">
                  See also{" "}
                  <Link href={hrefFor("Deposit / Down Payment")} className="font-semibold text-ink underline underline-offset-2 hover:text-gold">
                    Deposit / Down Payment
                  </Link>{" "}
                  and{" "}
                  <Link href={hrefFor("APR & Interest Guide")} className="font-semibold text-ink underline underline-offset-2 hover:text-gold">
                    APR &amp; Interest Guide
                  </Link>
                  .
                </p>
              </Reveal>
            </div>
            <Reveal direction="left" delay={150}>
              <div className="group relative aspect-[592/370] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(15,23,42,0.35)]">
                <Image
                  src="/images/optional-protection/gap-protection-paperwork.webp"
                  alt="Loan paperwork, a calculator and a phone on a desk"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section id="compare" className="scroll-mt-28 bg-white py-16">
          <div className={container}>
            <SectionTitle
              eyebrow="Your comparison"
              title="Compare the add-ons in a quote or policy"
              description="Record what a quote or policy you're looking at says. Nothing is pre-filled, saved or sent."
              className="max-w-3xl"
            />
            <CompareAddOns />
          </div>
        </section>
      </MarketProvider>

      <section id="overlaps" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="Overlaps"
            title="You may already have some of this"
            description="Tick anything you already have. We'll point out possible overlaps — check the terms of each."
          />
          <OverlapChecker />
        </div>
      </section>

      <section id="restrictions" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Restrictions" title="How you use the car can change things" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {restrictions.map((r, i) => (
              <Reveal key={r.title} delay={i * 90} className="h-full">
                <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                  <h3 className="text-[14px] font-bold text-ink">{r.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{r.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection id="optional-protection-faqs" eyebrow="FAQ" title="Optional protection questions" faqs={faqs} />
    </>
  );
}
