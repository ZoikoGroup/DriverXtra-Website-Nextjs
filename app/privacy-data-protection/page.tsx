import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cookie, Mail, ShieldCheck } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import RightsFinder from "@/components/privacy-data-protection/RightsFinder";
import ConcernForm from "@/components/privacy-data-protection/ConcernForm";
import { dataUses, faqs } from "@/components/privacy-data-protection/data";

export const metadata: Metadata = {
  title: "Privacy & Data Protection — DriverXtra",
  description: "What data DriverXtra would use, why, and how you can see, change or limit it — where those rights apply to you.",
};

const choices = [
  {
    icon: Cookie,
    title: "Cookies",
    text: "Optional analytics and advertising cookies are off until you choose. Reject, accept or change any time.",
    cta: "Cookie Settings",
    href: hrefFor("Cookie Settings"),
  },
  {
    icon: Mail,
    title: "Marketing",
    text: "Marketing emails and messages are separate from service messages, and you can stop them any time.",
    cta: "Privacy Choices",
    href: hrefFor("Privacy Choices"),
  },
  { icon: ShieldCheck, title: "Your account security", text: "Sign-in methods, devices and activity.", cta: "Account Security", href: hrefFor("Account Security") },
];

export default function PrivacyDataProtectionPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Privacy &amp; Data Protection</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                What data DriverXtra would use, why, and how you can see, change or limit it — where those rights apply to you.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/privacy-data-protection/hero-laptop-and-phone.webp"
                alt="A person using a laptop while holding a phone at a café table"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how-we-use-data" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="How we use data" title="What data, for what, and for how long" />
          <Reveal delay={100}>
            <p className="mt-3 text-[14px] text-slate-600">
              Summary first — the{" "}
              <Link href={hrefFor("Privacy Policy")} className="underline underline-offset-2 transition-colors hover:text-gold">
                Privacy Policy
              </Link>{" "}
              has the detail.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Area", "Data", "Why", "Kept for"].map((h) => (
                      <th key={h} scope="col" className="w-1/4 px-3 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dataUses.map((d) => (
                    <tr key={d.area} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 align-top font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {d.area}
                      </th>
                      <td className="px-3 py-3 align-top leading-relaxed text-ink">{d.data}</td>
                      <td className="px-3 py-3 align-top leading-relaxed text-ink">{d.why}</td>
                      <td className="px-3 py-3 align-top leading-relaxed text-ink">{d.kept}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="your-choices" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Your choices" title="Choices you can make now" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {choices.map((c, i) => (
              <Reveal key={c.title} delay={i * 90} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                  <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink">
                    <c.icon className="h-4 w-4 text-gold transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-12" /> {c.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-slate-600">{c.text}</p>
                  <Link
                    href={c.href}
                    className="group/btn mt-3 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-navy hover:bg-navy hover:text-white"
                  >
                    {c.cta} <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300}>
            <p className="mt-3 text-[11px] text-slate-500">
              Choices are stored on this device.{" "}
              <Link href={hrefFor("Cookie Policy")} className="underline underline-offset-2 transition-colors hover:text-gold">
                Cookie Policy
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section id="your-rights" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Your rights" title="Use your privacy rights" description="Which rights apply depends on where you live." />
          <RightsFinder />
        </div>
      </section>

      <section id="concerns" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="Concerns"
            title="Report a privacy concern"
            description="For example, you think your data was exposed, or someone is misusing personal information from a listing."
          />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <Reveal direction="right">
              <ConcernForm />
            </Reveal>
            <Reveal direction="left" delay={150}>
              <div className="group relative aspect-[8/5] overflow-hidden rounded-2xl">
                <Image
                  src="/images/privacy-data-protection/concern-signing.webp"
                  alt="A person signing a paper document with a pen"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="privacy-faqs" eyebrow="FAQ" title="Privacy questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
