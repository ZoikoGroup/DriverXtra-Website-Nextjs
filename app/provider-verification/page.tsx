import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, CircleAlert, X } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import StatusDot from "@/components/ui/StatusDot";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import MarketPicker, { MarketCriteria } from "@/components/provider-verification/MarketPicker";
import { checks, faqs, img, statuses, steps, subjects } from "@/components/provider-verification/data";

export const metadata: Metadata = {
  title: "Provider Verification — DriverXtra",
  description: "Understand which checks may apply to service providers and how current verification claims are evaluated.",
};

const beforeYouSubmit: { text: string; tone: "do" | "dont" | "note" }[] = [
  { text: "Share only what's requested, through the secure provider portal.", tone: "do" },
  { text: "Don't send ID, licences or insurance documents by email or messages.", tone: "dont" },
  { text: "Don't include customer data in any evidence.", tone: "dont" },
  { text: "A submission receipt isn't a passed check.", tone: "note" },
];

const toneIcon = {
  do: <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden />,
  dont: <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" aria-hidden />,
  note: <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden />,
};

const th = "py-3 pr-4 font-semibold";

export default function ProviderVerificationPage() {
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
                  / Trust
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Provider Verification</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Understand which checks may apply to service providers and how current verification claims are evaluated.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src={img("hero-contract-signing.webp")}
                alt="A person signing a document beside a model car and a car key"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="Market" className="border-b border-slate-200 bg-white py-6">
        <div className={container}>
          <MarketPicker />
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="How it works" title="Before, during and after verification" description="No review times are promised." />
          <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {steps.map((s, i) => (
              <Reveal key={s} as="li" delay={i * 70} className="h-full">
                <div className="group h-full rounded-xl border border-slate-200 bg-white p-4 transition-all duration-500 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_16px_32px_-20px_rgba(15,23,42,0.35)]">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-[11px] font-bold text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                    {i + 1}
                  </span>
                  <p className="mt-3 text-[12px] leading-snug font-semibold text-ink">{s}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="who-is-checked" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Who is checked" title="Three separate things are checked" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {subjects.map((c, i) => (
              <Reveal key={c.title} delay={i * 90} className="h-full">
                <article className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                  <div className="relative aspect-[396/149] overflow-hidden">
                    <Image src={c.image} alt={c.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                      <c.icon className="h-4 w-4" />
                    </span>
                    <h3 className="mt-3 text-[14px] font-bold text-ink">{c.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{c.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="the-checks" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="The checks" title="What may be checked" description="Each check is independent. A provider can pass one and not another." />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[12px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th scope="col" className={th}>Check</th>
                    <th scope="col" className={th}>What it confirms</th>
                    <th scope="col" className={th}>Where the evidence comes from</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {checks.map((r) => (
                    <tr key={r.check} className="group align-top transition-colors hover:bg-white">
                      <th scope="row" className="py-3.5 pr-4 font-semibold text-ink">
                        <span className="inline-flex items-center gap-2">
                          <r.icon className="h-3.5 w-3.5 shrink-0 text-gold transition-transform duration-300 group-hover:scale-125" aria-hidden />
                          {r.check}
                        </span>
                      </th>
                      <td className="py-3.5 pr-4 text-slate-600">{r.confirms}</td>
                      <td className="py-3.5 pr-4 text-slate-600">{r.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal delay={100} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.25)]">
                <h3 className="text-[15px] font-bold text-ink">Checked vs stated</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  When something is checked with the body that issued it, it&apos;s shown as <strong className="text-ink">Checked</strong>. When it only comes
                  from the provider, it&apos;s shown as <strong className="text-ink">Stated by provider — not checked</strong>.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.25)]">
                <MarketCriteria />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="statuses" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="Statuses"
            title="What each status means"
            description="Case statuses are private to the provider. Only an approved, current verification is ever shown publicly."
          />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[12px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th scope="col" className={th}>Status</th>
                    <th scope="col" className={th}>What it means</th>
                    <th scope="col" className={th}>Shown publicly?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {statuses.map((r) => (
                    <tr key={r.status} className="align-top transition-colors hover:bg-slate-50">
                      <th scope="row" className="py-3.5 pr-4 font-semibold text-ink">{r.status}</th>
                      <td className="py-3.5 pr-4 text-slate-600">{r.meaning}</td>
                      <td className="py-3.5 pr-4">
                        <StatusDot tone={r.tone} label={r.shown} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[12px] text-slate-500">
              If a source can&apos;t be reached, an earlier positive result isn&apos;t reused. Verification is shown as unavailable until it&apos;s confirmed again.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="for-providers" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="For providers" title="Applying for verification" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal delay={100} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-[15px] font-bold text-ink">Before you submit anything</h3>
                <ul className="mt-4 space-y-2.5">
                  {beforeYouSubmit.map((b) => (
                    <li key={b.text} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
                      {toneIcon[b.tone]}
                      {b.text}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={180} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-[15px] font-bold text-ink">Applications aren&apos;t open yet</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  The secure provider portal isn&apos;t available, so there&apos;s no application form here. You can register interest as a service provider.
                </p>
                <Link
                  href={hrefFor("Become a Service Provider")}
                  className="group mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-[13px] font-semibold text-ink transition-all duration-300 hover:border-brand hover:bg-brand"
                >
                  Become a service provider
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="provider-verification-faqs" eyebrow="FAQ" title="Provider verification questions" faqs={faqs} className="bg-white" />
    </>
  );
}
