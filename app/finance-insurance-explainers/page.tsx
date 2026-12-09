import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import ExplainerLibrary from "@/components/finance-insurance-explainers/ExplainerLibrary";
import LoanCompare from "@/components/finance-insurance-explainers/LoanCompare";
import InsuranceByMarket from "@/components/finance-insurance-explainers/InsuranceByMarket";
import { faqs } from "@/components/finance-insurance-explainers/data";

export const metadata: Metadata = {
  title: "Finance & Insurance Explainers — DriverXtra",
  description:
    "Plain-language explainers on car finance and insurance — what the terms mean and how to compare offers fairly. Education only: not a quote, offer or recommendation.",
};

const textLink = "underline underline-offset-2 transition-colors hover:text-ink";

export default function FinanceInsuranceExplainersPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Finance &amp; Insurance Explainers</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Plain-language explainers on car finance and insurance — what the terms mean and how to compare offers fairly. Education only: not a quote, offer or
                recommendation.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/finance-insurance-explainers/hero-loan-paperwork.webp"
                alt="Finance paperwork, a calculator and a coffee on a desk"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <ExplainerLibrary />

      <section id="compare-loans" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Calculator" title="Compare two loans" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] text-slate-600">
              Enter the figures from two offers — or two &quot;what ifs&quot; — to see monthly payment and total cost side by side. Rates are yours; we don&apos;t suggest
              any.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <LoanCompare />
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-3 text-[12px] text-slate-500">
              More:{" "}
              <Link href={hrefFor("APR & Interest Guide")} className={textLink}>
                APR &amp; Interest Guide
              </Link>{" "}
              ·{" "}
              <Link href={hrefFor("Finance Calculator")} className={textLink}>
                Finance Calculator
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section id="insurance" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Insurance" title="Insurance terms by market" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] text-slate-600">
              Terms and compulsory cover differ by country. Examples here are general and don&apos;t mean you&apos;re covered.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <InsuranceByMarket />
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-3 text-[12px] text-slate-500">
              More:{" "}
              <Link href={hrefFor("Insurance Help")} className={textLink}>
                Insurance Help
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <FaqSection id="finance-insurance-faqs" eyebrow="FAQ" title="Finance and insurance questions" faqs={faqs} className="bg-white" />
    </>
  );
}
