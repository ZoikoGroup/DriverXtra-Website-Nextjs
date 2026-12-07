import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Info } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import PolicyFinder from "@/components/transparency-policies/PolicyFinder";
import VersionCompare from "@/components/transparency-policies/VersionCompare";
import ReportPreview from "@/components/transparency-policies/ReportPreview";
import { decisionContents, faqs, noticePoints, noticeRows } from "@/components/transparency-policies/data";

export const metadata: Metadata = {
  title: "Transparency / Policies — DriverXtra",
  description: "Every DriverXtra policy in one place — who it applies to, which version, and when it takes effect.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";
const smallLink = "underline underline-offset-2 transition-colors hover:text-gold";

export default function TransparencyPoliciesPage() {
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
                  / Privacy &amp; Compliance
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Transparency / Policies</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Every DriverXtra policy in one place — who it applies to, which version, and when it takes effect.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/transparency-policies/hero-laptop-on-desk.webp"
                alt="An open laptop on a white desk next to a plant and a yellow mug"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="policy-centre" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Policy centre" title="Find a policy" />
          <PolicyFinder />
        </div>
      </section>

      <section id="versions" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Versions" title="Compare versions — Prohibited Content" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-slate-600">
              Each version is kept unchanged. Clause numbers stay stable so you can see exactly what changed.{" "}
              <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 align-middle text-[10px] font-bold tracking-wide text-amber-800 uppercase">
                Synthetic draft versions
              </span>
            </p>
          </Reveal>
          <Reveal delay={150}>
            <VersionCompare />
          </Reveal>
        </div>
      </section>

      <section id="change-notices" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Change notices" title="How you'd be told about a change" />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <Reveal direction="right">
              <article className={`rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">
                  <Link href={hrefFor("Prohibited Content")} className="transition-colors hover:text-gold">
                    Prohibited Content
                  </Link>{" "}
                  is changing
                </h3>
                <dl className="mt-2 grid grid-cols-[110px_1fr] gap-x-3 gap-y-2 text-[13px]">
                  {noticeRows.map((r) => (
                    <div key={r.k} className="contents">
                      <dt className="text-slate-500">{r.k}</dt>
                      <dd className="font-semibold text-ink">{r.v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
            <ul className="space-y-2.5 text-[13px] text-ink">
              {noticePoints.map((p, i) => (
                <Reveal as="li" key={p} delay={i * 80} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {p}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="decisions" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <div className="max-w-xl">
            <SectionTitle eyebrow="Decisions" title="How decisions about your content are explained" />
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">Every decision notice says</h3>
                <ul className="mt-3 space-y-2 text-[13px] text-ink">
                  {decisionContents.map((t) => (
                    <li key={t} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
                <div className="relative aspect-[16/7] overflow-hidden">
                  <Image
                    src="/images/transparency-policies/decisions-team-presentation.webp"
                    alt="A presenter talking a team through a chart in a bright office"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-ink">What it won&apos;t include</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">Who reported you, or other people&apos;s private details.</p>
                  <p className="mt-3 text-[11px] text-slate-600">
                    <Link href="/prohibited-content#decisions" className={smallLink}>
                      Example decision notice
                    </Link>{" "}
                    ·{" "}
                    <Link href={hrefFor("Disputes & Appeals")} className={smallLink}>
                      Disputes &amp; Appeals
                    </Link>
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="transparency-report" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Transparency report" title="Transparency report" />
          <Reveal delay={150}>
            <ReportPreview />
          </Reveal>
        </div>
      </section>

      <FaqSection id="transparency-faqs" eyebrow="FAQ" title="Policy and transparency questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
