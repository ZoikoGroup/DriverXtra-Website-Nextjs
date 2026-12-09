import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, CircleCheck, FileText, Flag, Scale, ShieldCheck, User, X } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import LabelPreview from "@/components/editorial-policy/LabelPreview";
import CorrectionForm from "@/components/editorial-policy/CorrectionForm";
import { aiAllow, aiRequire, commitments, factChecks, faqs, independence, versions } from "@/components/editorial-policy/data";

export const metadata: Metadata = {
  title: "Editorial Policy — DriverXtra",
  description: "How DriverXtra Insights decides what to publish, keeps commercial interests out of editorial judgement, and corrects mistakes in the open.",
};

const icons = { file: FileText, scale: Scale, flag: Flag, check: Check, shield: ShieldCheck, user: User };
const textLink = "underline underline-offset-2 transition-colors hover:text-ink";
const card = "h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]";

export default function EditorialPolicyPage() {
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
                  / Editorial Standards
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Editorial Policy</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                How DriverXtra Insights decides what to publish, keeps commercial interests out of editorial judgement, and corrects mistakes in the open.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/editorial-policy/hero-paperwork-desk.webp"
                alt="A person working through paperwork with a calculator and a coffee on a desk"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="principles" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Principles" title="Six commitments" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((c, i) => {
              const Icon = icons[c.icon];
              return (
                <Reveal key={c.title} delay={(i % 3) * 80} className="h-full">
                  <div className={`group ${card}`}>
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-brand transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-[15px] font-bold text-ink">{c.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{c.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="labels" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Labels" title="How content is labelled" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-xl text-[14px] text-slate-600">Every piece shows a label in words at the top. Choose a label to see how an article would look.</p>
          </Reveal>
          <Reveal delay={150}>
            <LabelPreview />
          </Reveal>
        </div>
      </section>

      <section id="evidence" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Evidence" title="How facts are checked" />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
            <div>
              <ul className="space-y-3">
                {factChecks.map((f, i) => (
                  <Reveal as="li" key={f} delay={100 + i * 70} className="group flex items-start gap-2 text-[13px] text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 transition-transform duration-300 group-hover:scale-125" aria-hidden />
                    {f}
                  </Reveal>
                ))}
              </ul>
              <Reveal delay={500}>
                <p className="mt-4 text-[12px] text-slate-500">
                  How each data product is built:{" "}
                  <Link href={hrefFor("Methodology & Data Standards")} className={textLink}>
                    Methodology
                  </Link>
                  .
                </p>
              </Reveal>
            </div>
            <Reveal direction="left" delay={200}>
              <div className="group relative aspect-[8/5] overflow-hidden rounded-2xl">
                <Image
                  src="/images/editorial-policy/facts-laptop-desk.webp"
                  alt="An open laptop on a white desk next to a plant and a yellow mug"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="independence" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Independence" title="Keeping commercial interests out" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Decision", "Editorial team", "Advertising and partnerships"].map((h) => (
                      <th key={h} scope="col" className="w-1/3 px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {independence.map((r) => (
                    <tr key={r.decision} className="group border-b border-slate-200 transition-colors hover:bg-slate-50">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {r.decision}
                      </th>
                      <td className="px-3 py-3 text-ink">{r.editorial}</td>
                      <td className="px-3 py-3 text-ink">{r.commercial}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="ai" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="AI tools" title="AI-assisted content" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal delay={100} className="h-full">
              <div className={card}>
                <h3 className="text-[15px] font-bold text-ink">What we allow</h3>
                <ul className="mt-3 space-y-2">
                  {aiAllow.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-[13px] text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={180} className="h-full">
              <div className={card}>
                <h3 className="text-[15px] font-bold text-ink">What we require</h3>
                <ul className="mt-3 space-y-2">
                  {aiRequire.map((a) => (
                    <li key={a.text} className="flex items-start gap-2 text-[13px] text-slate-600">
                      {a.ok ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden />}
                      <span>
                        {!a.ok && <span className="sr-only">Not allowed: </span>}
                        {a.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="corrections" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Corrections" title="Corrections" />
          <Reveal delay={100}>
            <p className="mt-3 max-w-2xl text-[14px] text-slate-600">
              Material corrections — to a fact, figure, recommendation or safety statement — get a dated note on the piece explaining what changed and why. The original
              wording stays available.
            </p>
          </Reveal>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
            <Reveal delay={150}>
              <CorrectionForm />
            </Reveal>
            <Reveal direction="left" delay={200}>
              <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5 transition-shadow duration-500 hover:shadow-[0_20px_40px_-28px_rgba(180,83,9,0.35)]">
                <p className="inline-block rounded border border-dashed border-amber-400 bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">
                  Example correction note
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-ink">
                  <span className="font-bold">Correction, 12 Oct 2026:</span> An earlier version gave the hybrid median asking price in Yorkshire as £19,580. The correct
                  figure is £19,850. The error was in transcription; the analysis is unchanged.
                </p>
                <Link href={hrefFor("Regional Reports")} className="mt-2 inline-block text-[12px] font-semibold text-blue-700 underline underline-offset-2 transition-colors hover:text-ink">
                  See it on Regional Reports
                </Link>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="versions" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Versions" title="Version history" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Version", "Status", "Date", "What changed"].map((h) => (
                      <th key={h} scope="col" className="px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {versions.map((v) => (
                    <tr key={v.version} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {v.version}
                      </th>
                      <td className="px-3 py-3 text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full border border-slate-400" aria-hidden /> {v.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-ink">{v.date}</td>
                      <td className="max-w-xs px-3 py-3 text-ink">{v.changed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[12px] text-slate-500">
              <CircleCheck className="h-3.5 w-3.5" aria-hidden /> No version is in effect yet. When one is, its effective date will be shown here and older versions stay readable.
            </p>
          </Reveal>
        </div>
      </section>

      <FaqSection id="editorial-faqs" eyebrow="FAQ" title="Editorial policy questions" faqs={faqs} className="bg-white" />
    </>
  );
}
