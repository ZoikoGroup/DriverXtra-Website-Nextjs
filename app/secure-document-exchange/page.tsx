import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import SampleExchange from "@/components/secure-document-exchange/SampleExchange";
import { documents, does, doesnt, faqs, related, steps } from "@/components/secure-document-exchange/data";

export const metadata: Metadata = {
  title: "Secure Document Exchange — DriverXtra",
  description:
    "Exchange vehicle documents privately with authorized transaction participants — checked before sharing, limited to the people, purpose and time you choose.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

export default function SecureDocumentExchangePage() {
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
                  / Transaction Protection
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Secure Document Exchange</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Exchange documents privately with authorized transaction participants — checked before sharing, limited to the people, purpose and time you choose.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <a
                href="#try-it"
                className="btn-shine group mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]"
              >
                Try a sample exchange <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/secure-document-exchange/hero-documents-desk.webp"
                alt="Hands working through paperwork with a calculator and a checklist"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="How it works" title="Five steps — and sharing only at the end" />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="h-full">
                <div className={`group h-full rounded-xl border border-slate-200 bg-white p-4 hover:border-brand/60 ${hoverCard}`}>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-[11px] font-bold text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                    {i + 1}
                  </span>
                  <p className="mt-4 text-[14px] font-bold text-ink">{s.title}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="supported-documents" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Supported documents" title="What can be exchanged" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th scope="col" className="w-1/3 px-3 py-3 font-semibold">
                      Document
                    </th>
                    <th scope="col" className="w-1/3 px-3 py-3 font-semibold">
                      Supported
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((d) => (
                    <tr key={d.id} className="group border-b border-slate-200 transition-colors hover:bg-slate-50">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {d.name}
                      </th>
                      <td className="px-3 py-3">
                        <span className={`inline-flex items-center gap-1.5 ${d.supported ? "text-emerald-700" : "text-red-700"}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${d.supported ? "bg-emerald-600" : "bg-red-600"}`} />
                          {d.supported ? "Yes" : "Not supported"}
                        </span>
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-ink">{d.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-5 text-[13px] text-slate-600">
              Preparing a file? See{" "}
              <Link href={hrefFor("Document Upload Guidance")} className="font-semibold text-blue-700 underline underline-offset-4 transition-colors hover:text-gold">
                Document Upload Guidance
              </Link>{" "}
              for how to redact and photograph documents.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="try-it" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Example" title="Try it — in a sample transaction" />
          <Reveal delay={150}>
            <p className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[14px] text-slate-600">
              Transaction <span className="font-mono text-[13px] text-ink">TX-•••4821</span> · 2019 Example Hatchback · participants: you (seller) and buyer J.A.
              <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Synthetic</span>
            </p>
          </Reveal>
          <Reveal delay={250}>
            <SampleExchange />
          </Reveal>
        </div>
      </section>

      <section id="limits" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Limits" title="What this does — and doesn't — do" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
                <div className="relative aspect-[16/7] overflow-hidden">
                  <Image
                    src="/images/secure-document-exchange/limits-laptop-phone.webp"
                    alt="A person using a laptop and a phone at a café table"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink">
                    <Check className="h-4 w-4" /> It does
                  </h3>
                  <ul className="mt-3 space-y-2 text-[13px] text-ink">
                    {does.map((d) => (
                      <li key={d} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink">
                  <X className="h-4 w-4" /> It doesn&apos;t
                </h3>
                <ul className="mt-3 space-y-2 text-[13px] text-ink">
                  {doesnt.map((d) => (
                    <li key={d} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600" /> {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[12px] font-semibold tracking-wide text-slate-500 uppercase">Related</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {related.map((label) => (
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

      <FaqSection id="secure-document-exchange-faqs" eyebrow="FAQ" title="Document exchange questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
