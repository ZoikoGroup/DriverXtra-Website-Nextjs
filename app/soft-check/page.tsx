import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import StageSteps from "@/components/soft-check/StageSteps";
import ResultTypes from "@/components/soft-check/ResultTypes";
import { choices, comparison, creditLinks, faqs, otherWays } from "@/components/soft-check/data";

export const metadata: Metadata = {
  title: "Soft Check — DriverXtra",
  description: "Understand a soft credit check before choosing whether to proceed: how it differs from a hard check, the three stages, results and your data.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

export default function SoftCheckPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="uppercase">
                  <Link href={hrefFor("Compare Vehicle Finance")} className="transition-colors hover:text-white">
                    Finance
                  </Link>{" "}
                  / Eligibility
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">
                Soft Check
                <span className="animate-pop rounded-full bg-brand px-3 py-1 text-[12px] font-bold tracking-normal text-ink">Where permitted</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">Understand a soft credit check before choosing whether to proceed.</p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[247/155] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/soft-check/hero-checking-on-phone.webp"
                alt="A person at a laptop checking details on a phone"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="comparison" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Comparison" title="Soft check vs hard check" description="Exact effects depend on the provider, the credit bureau and your market." />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th scope="col" className="w-1/3 px-3 py-3">
                      <span className="sr-only">Question</span>
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Soft check
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Hard check
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((c) => (
                    <tr key={c.row} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {c.row}
                      </th>
                      <td className="px-3 py-3 text-ink">{c.soft}</td>
                      <td className="px-3 py-3 text-ink">{c.hard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="How it works" title="Three stages — and you choose at each one" />
          <StageSteps />
        </div>
      </section>

      <section id="results" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="Results"
            title="What a result could say"
            description="Examples of result types. None of them is a guarantee of eligibility, approval, an advertised APR or finance terms."
          />
          <ResultTypes />
        </div>
      </section>

      <section id="your-data" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Your data" title="Who would check, and what happens to your data" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">Who runs the check</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  The credit-check provider and the organization asking for the check would be named before you agree.{" "}
                  <strong className="font-semibold text-ink">No provider is confirmed for DriverXtra yet</strong>, so none is shown.
                </p>
                <h3 className="mt-5 text-[15px] font-bold text-ink">Why</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">To give you an indication of whether lenders may consider an application — nothing more.</p>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">What would be asked</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Typically identity details such as name, address history and date of birth. They&apos;d only be collected on a private, secure screen — never on this public page.
                </p>
                <h3 className="mt-5 text-[15px] font-bold text-ink">Your choices</h3>
                <ul className="mt-2 space-y-2 text-[13px] text-ink">
                  {choices.map((c) => (
                    <li key={c} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {c}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="mt-6 text-[13px] text-slate-600">
              Read how DriverXtra handles personal data in the{" "}
              <Link href={hrefFor("Privacy Policy")} className="font-semibold text-blue-700 underline underline-offset-4 transition-colors hover:text-gold">
                Privacy Policy
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section id="help" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Help" title="Help, complaints and correcting your credit record" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
                <div className="relative aspect-[354/132] overflow-hidden">
                  <Image
                    src="/images/soft-check/correcting-credit-record.webp"
                    alt="A person signing a document"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-ink">Something wrong on your credit file?</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    You can check your credit file with the credit reference agencies and ask them to correct mistakes.{" "}
                    {creditLinks.map((l, i) => (
                      <span key={l.href}>
                        {i > 0 && " · "}
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-ink underline underline-offset-2 transition-colors hover:text-gold">
                          {l.label}
                          <ArrowUpRight className="h-3 w-3" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">Other ways forward</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {otherWays.map((label) => (
                    <Link
                      key={label}
                      href={hrefFor(label)}
                      className="inline-flex h-9 items-center rounded-full border border-slate-300 px-4 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="soft-check-faqs" eyebrow="FAQ" title="Soft check questions" faqs={faqs} className="bg-white" />
    </>
  );
}
