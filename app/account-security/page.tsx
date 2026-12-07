import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TriangleAlert } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import SecurityCentre from "@/components/account-security/SecurityCentre";
import RecoveryForm from "@/components/account-security/RecoveryForm";
import { faqs, methods, scams } from "@/components/account-security/data";

export const metadata: Metadata = {
  title: "Account Security — DriverXtra",
  description: "Review your sign-in methods and account activity. Stronger sign-in makes your account much harder to take over — no system is risk-free.",
};

const textLink = "font-semibold text-ink underline underline-offset-4 transition-colors hover:text-gold";

export default function AccountSecurityPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Account Security</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Review your sign-in methods and account activity. Stronger sign-in makes your account much harder to take over — no system is risk-free.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#security-centre"
                  className="btn-shine group inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]"
                >
                  Open Security Centre <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#recovery"
                  className="inline-flex h-11 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white"
                >
                  Can&apos;t sign in?
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/account-security/hero-laptop-and-phone.webp"
                alt="A person using a laptop while checking a phone"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="sign-in-methods" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Sign-in methods" title="Choosing how you sign in" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th scope="col" className="w-1/3 px-3 py-3 font-semibold">
                      Method
                    </th>
                    <th scope="col" className="w-1/3 px-3 py-3 font-semibold">
                      How it works
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Good to know
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {methods.map((m) => (
                    <tr key={m.method} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {m.method}
                      </th>
                      <td className="px-3 py-3 leading-relaxed text-ink">{m.how}</td>
                      <td className="px-3 py-3 leading-relaxed text-ink">{m.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="scams" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <div className="max-w-xl">
            <SectionTitle eyebrow="Scams" title="Account takeover scams on vehicle marketplaces" />
          </div>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <ul className="space-y-3 text-[13px] text-ink">
              {scams.map((s, i) => (
                <Reveal as="li" key={s} delay={i * 80} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> <span className="leading-relaxed">{s}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal direction="left" delay={200}>
              <p className="text-[14px] text-ink">
                Spotted one?{" "}
                <Link href={hrefFor("Report Fraud")} className={textLink}>
                  Report Fraud
                </Link>{" "}
                ·{" "}
                <Link href="/messages" className={textLink}>
                  Secure Messaging
                </Link>
              </p>
              <p className="mt-2 text-[12px] text-slate-500">DriverXtra will never ask you to read out or share a sign-in code.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="security-centre" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Security Centre" title="Security Centre" />
          <SecurityCentre />
        </div>
      </section>

      <section id="recovery" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Recovery" title="Can't sign in?" />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <Reveal direction="right">
              <RecoveryForm />
            </Reveal>
            <Reveal direction="left" delay={150}>
              <p className="text-[14px] leading-relaxed text-ink">
                Try a backup code first, if you have one. Recovery checks are graduated — you may be asked for more proof, and sensitive actions may stay limited for a while
                afterwards.
              </p>
              <p className="mt-2 text-[12px] text-slate-500">We&apos;ll never tell anyone whether an email address has an account.</p>
              <p className="mt-4 text-[13px] text-slate-600">
                Still stuck?{" "}
                <Link href={hrefFor("Help Center")} className={textLink}>
                  Help Center
                </Link>
              </p>
              <p className="mt-2 text-[13px] text-slate-600">
                Problem with an identity check instead?{" "}
                <Link href={hrefFor("Identity Support")} className={textLink}>
                  Identity Support
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="account-security-faqs" eyebrow="FAQ" title="Account security questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
