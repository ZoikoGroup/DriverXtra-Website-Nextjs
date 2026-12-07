import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, FileText, Flag, Info, ShieldCheck, TriangleAlert, X } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import ListingStatusDemo from "@/components/counterfeit-prevention/ListingStatusDemo";
import ReportForm from "@/components/counterfeit-prevention/ReportForm";
import IpNoticeForm from "@/components/counterfeit-prevention/IpNoticeForm";
import { avoidProblems, faqs, statuses, whatYouSee } from "@/components/counterfeit-prevention/data";

export const metadata: Metadata = {
  title: "Counterfeit Prevention — DriverXtra",
  description:
    "How suspected counterfeit, misleading brand and unsafe parts are reported and reviewed on DriverXtra. DriverXtra doesn't guarantee that any part is genuine.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";
const statusIcons = { shield: ShieldCheck, file: FileText, flag: Flag, alert: TriangleAlert };
const smallLink = "text-[11px] text-slate-600 underline underline-offset-2 transition-colors hover:text-gold";

export default function CounterfeitPreventionPage() {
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
                  / Safety
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Counterfeit Prevention</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                How suspected counterfeit, misleading brand and unsafe parts are reported and reviewed. DriverXtra doesn&apos;t guarantee that any part is genuine.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#report"
                  className="btn-shine group inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]"
                >
                  Report a part <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#rights-holders"
                  className="inline-flex h-11 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white"
                >
                  For rights holders
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[8/5] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/counterfeit-prevention/hero-coupe-in-workshop.webp"
                alt="A dark coupe parked in a lit workshop at night"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="statuses" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Statuses" title="Four things that are easy to confuse" description="Each is separate. One never implies another." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statuses.map((s, i) => {
              const Icon = statusIcons[s.icon];
              return (
                <Reveal key={s.title} delay={i * 90} className="h-full">
                  <article className={`group h-full rounded-2xl border border-slate-200 bg-white p-5 hover:border-brand/60 ${hoverCard}`}>
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-brand transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[15px] font-bold text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{s.text}</p>
                    {"link" in s && (
                      <Link href={hrefFor(s.link.key)} className="mt-3 inline-block text-[12px] font-semibold text-blue-700 underline underline-offset-2 transition-colors hover:text-gold">
                        {s.link.label}
                      </Link>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="example" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Example" title="How a listing shows its status" />
          <Reveal delay={150}>
            <ListingStatusDemo />
          </Reveal>
        </div>
      </section>

      <section id="report" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Report" title="Report a suspected counterfeit, misleading brand claim or unsafe part" description="No trademark knowledge needed." />
          <Reveal delay={150}>
            <ReportForm />
          </Reveal>
        </div>
      </section>

      <section id="rights-holders" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="Rights holders"
            title="Submit an intellectual-property notice"
            description="For trademark owners or their authorized agents. Submit evidence for the specific item and territory, with your authorization basis. Takedown isn't immediate or guaranteed."
          />
          <Reveal delay={150}>
            <IpNoticeForm />
          </Reveal>
        </div>
      </section>

      <section id="sellers" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Sellers" title="If your listing is reported" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">What you&apos;d see</h3>
                <ul className="mt-3 space-y-2 text-[13px] text-ink">
                  {whatYouSee.map((t) => (
                    <li key={t} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">Avoid problems</h3>
                <ul className="mt-3 space-y-2 text-[13px] text-ink">
                  {avoidProblems.map((t) => (
                    <li key={t.text} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                      {t.ok ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />} {t.text}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex flex-wrap gap-3">
                  <Link href={hrefFor("Parts Seller Verification")} className={smallLink}>
                    Parts Seller Verification
                  </Link>
                  <Link href={hrefFor("Disputes & Appeals")} className={smallLink}>
                    Appeals
                  </Link>
                  <Link href={hrefFor("Parts Authenticity & Anti-Counterfeit")} className={smallLink}>
                    Parts Authenticity
                  </Link>
                  <Link href={hrefFor("Prohibited Content")} className={smallLink}>
                    Prohibited Content
                  </Link>
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="counterfeit-faqs" eyebrow="FAQ" title="Counterfeit questions" faqs={faqs} className="bg-white" />
    </>
  );
}
