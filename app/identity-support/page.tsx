import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Camera, Check, FileUp, UserRound } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import ProblemChooser from "@/components/identity-support/ProblemChooser";
import SupportCase from "@/components/identity-support/SupportCase";
import { faqs, photoTips, ways } from "@/components/identity-support/data";

export const metadata: Metadata = {
  title: "Identity Support — DriverXtra",
  description: "Get help with an identity check that's stuck, unreadable or doesn't match. Account sign-in problems are handled separately.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";
const wayIcons = { camera: Camera, upload: FileUp, assist: UserRound };
const textLink = "underline underline-offset-2 transition-colors hover:text-gold";

export default function IdentitySupportPage() {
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
                  / Resolve a problem
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Identity help — resolve a verification problem</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Get help with an identity check that&apos;s stuck, unreadable or doesn&apos;t match. Account sign-in problems are{" "}
                <Link href="/account-security#recovery" className="underline underline-offset-2 transition-colors hover:text-brand">
                  handled separately
                </Link>
                .
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/identity-support/hero-signing-document.webp"
                alt="A person signing a paper document with a pen"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="get-help" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Get help" title="What's the problem?" />
          <ProblemChooser />
        </div>
      </section>

      <section id="ways-to-verify" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Ways to verify" title="Ways to provide your document" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {ways.map((w, i) => {
              const Icon = wayIcons[w.icon];
              return (
                <Reveal key={w.title} delay={i * 90} className="h-full">
                  <article className={`group h-full rounded-2xl border border-slate-200 bg-white p-5 hover:border-brand/60 ${hoverCard}`}>
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-brand transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[15px] font-bold text-ink">{w.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{w.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
                <div className="relative aspect-[16/7] overflow-hidden">
                  <Image
                    src="/images/identity-support/clear-photo-laptop-phone.webp"
                    alt="A person using a laptop while holding a phone at a café table"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-ink">For a clear photo</h3>
                  <ul className="mt-3 space-y-2 text-[13px] text-ink">
                    {photoTips.map((t) => (
                      <li key={t} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`h-full rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">Identity and account access are separate</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Verifying your identity doesn&apos;t change how you sign in, and a photo ID never resets your password. For sign-in problems, use{" "}
                  <Link href="/account-security#recovery" className={`text-ink ${textLink}`}>
                    secure account recovery
                  </Link>
                  .
                </p>
                <p className="mt-3 text-[11px] text-slate-500">
                  What Identity Verified means:{" "}
                  <Link href={hrefFor("Identity Verified")} className={textLink}>
                    Identity Verified
                  </Link>
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="your-case" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Your case" title="Your identity support case" />
          <Reveal delay={100}>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-[14px] text-slate-600">
              Private to you.
              <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">
                Prototype — files stay in your browser
              </span>
            </p>
          </Reveal>
          <SupportCase />
        </div>
      </section>

      <FaqSection id="identity-support-faqs" eyebrow="FAQ" title="Identity support questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
