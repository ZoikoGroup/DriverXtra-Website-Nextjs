import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Lock, ShieldCheck, X } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import RequirementsChecklist from "@/components/provider-requirements/RequirementsChecklist";
import { faqs, img, nextSteps } from "@/components/provider-requirements/data";

export const metadata: Metadata = {
  title: "Provider Requirements — DriverXtra",
  description: "See what DriverXtra may ask for before listing a service, and prepare your evidence.",
};

const goodEvidence = ["Current, with dates visible", "In your business's exact registered name", "From the body that issued it, where possible"];

const keepPrivate = [
  "Don't email or message documents — only use a secure upload when it's offered.",
  "Remove customer names, addresses and plates from job records.",
  "Don't share personal ID unless specifically asked.",
];

const stepIcons = [ArrowRight, ShieldCheck, CalendarDays];

export default function ProviderRequirementsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="text-xs uppercase">
                  <Link href={hrefFor("By Service Category")} className="transition-colors hover:text-white">
                    Services
                  </Link>{" "}
                  / For Providers
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Provider Requirements</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                See what DriverXtra may ask for before listing a service, and prepare your evidence.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src={img("hero-blue-supercar-at-dusk.webp")}
                alt="A blue supercar parked outside a modern house at dusk"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white pt-6 pb-16">
        <div className={container}>
          <RequirementsChecklist />
        </div>
      </section>

      <section id="evidence" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Evidence" title="Preparing evidence safely" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal delay={100} className="h-full">
              <article className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-500 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                <div className="relative aspect-[602/226] overflow-hidden">
                  <Image
                    src={img("evidence-signing-documents.webp")}
                    alt="A person signing a document beside a model SUV"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-[15px] font-bold text-ink">Good evidence is</h3>
                  <ul className="mt-3 space-y-2">
                    {goodEvidence.map((t) => (
                      <li key={t} className="flex gap-2.5 text-[13px] text-slate-600">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
            <Reveal delay={180} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink">
                  <Lock className="h-4 w-4" aria-hidden />
                  Keep it private
                </h3>
                <ul className="mt-3 space-y-2">
                  {keepPrivate.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
                      <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/document-upload-guidance#privacy"
                  className="mt-4 inline-block text-[12px] font-semibold text-slate-500 underline underline-offset-2 transition-colors hover:text-gold"
                >
                  How to redact documents
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="next-steps" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Next steps" title="What happens next" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {nextSteps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <Reveal key={s.title} delay={i * 90} className="h-full">
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="mt-3 text-[14px] font-bold text-ink">{s.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{s.text}</p>
                    <Link
                      href={hrefFor(s.link)}
                      className="mt-2 inline-block text-[12px] font-semibold text-blue-700 underline underline-offset-2 transition-colors hover:text-gold"
                    >
                      {s.link}
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection id="provider-requirements-faqs" eyebrow="FAQ" title="Provider requirement questions" faqs={faqs} />
    </>
  );
}
