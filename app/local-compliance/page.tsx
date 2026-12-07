import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Info } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import FactorCards from "@/components/local-compliance/FactorCards";
import SituationChecker from "@/components/local-compliance/SituationChecker";
import DisclosureExample from "@/components/local-compliance/DisclosureExample";
import { disclosurePoints, faqs, statuses, traderSigns } from "@/components/local-compliance/data";

export const metadata: Metadata = {
  title: "Local Compliance — DriverXtra",
  description:
    "Understand whether a listing or sale could be supported in a particular place — and what evidence and disclosures it would need. General guidance, not legal advice.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";
const smallLink = "underline underline-offset-2 transition-colors hover:text-gold";

export default function LocalCompliancePage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Local Compliance</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Understand whether a listing or sale could be supported in a particular place — and what evidence and disclosures it would need. General guidance, not legal
                advice.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/local-compliance/hero-workshop-technician.webp"
                alt="A technician working on a car in a bright vehicle workshop"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how-its-decided" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="How it's decided" title="Five things decide what's allowed" description="Change any of them and the answer is checked again." />
          <FactorCards />
          <Reveal delay={150}>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th scope="col" className="w-1/2 px-3 py-3 font-semibold">
                      Status
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Meaning
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {statuses.map((s) => (
                    <tr key={s.id} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className={`px-3 py-3 font-semibold ${s.tone}`}>
                        <span className="inline-flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-150 ${s.dot}`} /> {s.label}
                        </span>
                      </th>
                      <td className="px-3 py-3 leading-relaxed text-ink">{s.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="checker" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Checker" title="Check your situation" description="No personal details needed." />
          <SituationChecker />
        </div>
      </section>

      <section id="private-or-trader" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <div className="max-w-xl">
            <SectionTitle eyebrow="Private or trader?" title="Private seller or trader — based on what you do" />
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">Signs you may be a trader</h3>
                <ul className="mt-3 space-y-2 text-[13px] text-ink">
                  {traderSigns.map((t) => (
                    <li key={t} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[12px] leading-relaxed text-slate-600">
                  Traders usually have extra duties — for example consumer rights, warranties and business details. Choosing &quot;private&quot; doesn&apos;t remove them; you may
                  be asked for evidence.
                </p>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
                <div className="relative aspect-[16/7] overflow-hidden">
                  <Image
                    src="/images/local-compliance/trader-team-presentation.webp"
                    alt="A presenter talking a team through a chart in a bright office"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-ink">Who&apos;s responsible for what</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    Duties attach to the right party — seller, DriverXtra, carrier, importer or payment provider — and aren&apos;t shifted between them.
                  </p>
                  <p className="mt-3 text-[11px] text-slate-600">
                    <Link href={hrefFor("Dealers & Retailers")} className={smallLink}>
                      Dealers &amp; Retailers
                    </Link>{" "}
                    ·{" "}
                    <Link href={hrefFor("Business Verified")} className={smallLink}>
                      Business Verified
                    </Link>
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="buyer-disclosures" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Buyer disclosures" title="What buyers see before they buy" />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <Reveal direction="right">
              <DisclosureExample />
            </Reveal>
            <div>
              <ul className="space-y-2.5 text-[13px] text-ink">
                {disclosurePoints.map((p, i) => (
                  <Reveal as="li" key={p} delay={i * 80} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {p}
                  </Reveal>
                ))}
              </ul>
              <Reveal delay={300}>
                <p className="mt-3 text-[11px] text-slate-600">
                  <Link href={hrefFor("Vehicle History")} className={smallLink}>
                    Vehicle History
                  </Link>{" "}
                  ·{" "}
                  <Link href={hrefFor("Prohibited Content")} className={smallLink}>
                    Prohibited Content
                  </Link>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <FaqSection id="local-compliance-faqs" eyebrow="FAQ" title="Local compliance questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
