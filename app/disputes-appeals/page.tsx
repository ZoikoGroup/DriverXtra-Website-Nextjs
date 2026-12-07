import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import CaseFlow from "@/components/disputes-appeals/CaseFlow";
import { faqs, otherOptions } from "@/components/disputes-appeals/data";

export const metadata: Metadata = {
  title: "Disputes & Appeals — DriverXtra",
  description: "Raise a problem with another user, or ask DriverXtra to review a decision it made. Submitting starts a review — it doesn't decide the outcome.",
};

export default function DisputesAppealsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="uppercase">
                  <Link href={hrefFor("How Verification Works")} className="transition-colors hover:text-white">
                    Trust &amp; Safety
                  </Link>{" "}
                  / Resolve a problem
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Disputes &amp; Appeals</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Raise a problem with another user, or ask us to review a decision we made. Submitting starts a review — it doesn&apos;t decide the outcome.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#get-started"
                  className="btn-shine group inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]"
                >
                  Get started <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#your-case"
                  className="inline-flex h-11 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white"
                >
                  Follow a case
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/disputes-appeals/hero-team-presentation.webp"
                alt="A presenter talking a team through a chart in a bright office"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CaseFlow />

      <section id="other-options" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2`}>
          <div>
            <SectionTitle eyebrow="Other rights" title="Your other options" />
            <Reveal delay={150}>
              <p className="mt-6 text-[14px] leading-relaxed text-ink">
                A bank, regulator, ADR body or court may have separate processes where applicable. Using this process doesn&apos;t replace your statutory rights.
              </p>
            </Reveal>
            <ul className="mt-3 space-y-2 text-[13px] text-ink">
              {otherOptions.map((o, i) => (
                <Reveal as="li" key={o.label} delay={200 + i * 80} className="flex gap-2 transition-transform duration-300 hover:translate-x-1">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    <strong className="font-semibold">{o.label}</strong>{" "}
                    {"link" in o && o.link ? (
                      <a href={o.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 underline underline-offset-2 transition-colors hover:text-gold">
                        {o.link.text}
                        <ArrowUpRight className="h-3 w-3" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      o.text
                    )}
                  </span>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={450}>
              <p className="mt-3 text-[12px] text-slate-500">
                Fraud or a scam?{" "}
                <Link href={hrefFor("Report Fraud")} className="underline underline-offset-2 transition-colors hover:text-gold">
                  Report Fraud
                </Link>{" "}
                as well.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={150}>
            <div className="group relative aspect-[8/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/disputes-appeals/other-options-signing.webp"
                alt="A person signing a paper document with a pen"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection id="disputes-appeals-faqs" eyebrow="FAQ" title="Disputes and appeals questions" faqs={faqs} className="bg-white" />
    </>
  );
}
