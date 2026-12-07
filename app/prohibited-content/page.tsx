import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import RulesExplorer from "@/components/prohibited-content/RulesExplorer";
import ListingCheck from "@/components/prohibited-content/ListingCheck";
import ReportContentForm from "@/components/prohibited-content/ReportContentForm";
import RestrictionNotice from "@/components/prohibited-content/RestrictionNotice";
import { appealPoints, faqs } from "@/components/prohibited-content/data";

export const metadata: Metadata = {
  title: "Prohibited Content — DriverXtra",
  description: "What can't be listed on DriverXtra, what's allowed only with conditions, and how reports and appeals work. Policy decisions aren't court findings.",
};

export default function ProhibitedContentPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Prohibited Content</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                What can&apos;t be listed on DriverXtra, what&apos;s allowed only with conditions, and how reports and appeals work. Policy decisions aren&apos;t court findings.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/prohibited-content/hero-mechanic-under-bonnet.webp"
                alt="A mechanic in gloves working under the open bonnet of a car"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="rules" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="The rules" title="Prohibited and restricted items" />
          <RulesExplorer />
        </div>
      </section>

      <section id="check" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="For sellers"
            title="Check before listing"
            description="A quick guide only — it isn't approval. Every listing is checked again when published and whenever it changes."
          />
          <ListingCheck />
        </div>
      </section>

      <section id="report" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Report" title="Report a listing, profile or message" description="A report starts a review — it isn't a judgment." />
          <Reveal delay={150}>
            <ReportContentForm />
          </Reveal>
        </div>
      </section>

      <section id="decisions" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Decisions & appeals" title="If your listing is restricted" />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <Reveal direction="right">
              <RestrictionNotice />
            </Reveal>
            <div>
              <ul className="space-y-2.5 text-[13px] text-ink">
                {appealPoints.map((p, i) => (
                  <Reveal as="li" key={p} delay={i * 80} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> <span className="leading-relaxed">{p}</span>
                  </Reveal>
                ))}
              </ul>
              <Reveal delay={350}>
                <p className="mt-3 text-[12px] text-slate-500">
                  Trademark or official-order notices:{" "}
                  <Link href="/counterfeit-prevention#rights-holders" className="underline underline-offset-2 transition-colors hover:text-gold">
                    rights-holder route
                  </Link>
                  . Other decisions:{" "}
                  <Link href={hrefFor("Disputes & Appeals")} className="underline underline-offset-2 transition-colors hover:text-gold">
                    Disputes &amp; Appeals
                  </Link>
                  .
                </p>
              </Reveal>
              <Reveal direction="left" delay={200}>
                <div className="group relative mt-5 aspect-[8/5] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/prohibited-content/appeals-signing.webp"
                    alt="A person signing a paper document with a pen"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <FaqSection id="prohibited-content-faqs" eyebrow="FAQ" title="Prohibited content questions" faqs={faqs} className="bg-white" />
    </>
  );
}
