import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, TriangleAlert } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import BorrowCalculator from "@/components/deposit-down-payment/BorrowCalculator";
import { faqs, steps } from "@/components/deposit-down-payment/data";

export const metadata: Metadata = {
  title: "Deposit / Down Payment — DriverXtra",
  description: "See how upfront cash and trade-in equity can change the amount you may need to borrow. There's no universal minimum, and nothing here is a lender promise.",
};

const hoverCard = "transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

export default function DepositDownPaymentPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="uppercase">
                  <Link href={hrefFor("Compare Vehicle Finance")} className="transition-colors hover:text-white">
                    Finance
                  </Link>{" "}
                  / Understand cost
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Deposit / Down Payment</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                See how upfront cash and trade-in equity can change the amount you may need to borrow. There&apos;s no universal minimum, and nothing here is a lender promise.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[272/170] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/deposit-down-payment/hero-down-payment-paperwork.webp"
                alt="Purchase paperwork, receipts and a calculator on a desk"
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
          <SectionTitle eyebrow="How it works" title="Four steps from price to borrowing" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90} className="h-full">
                <div className={`group flex h-full gap-3 rounded-2xl border border-slate-200 bg-white p-4 ${hoverCard}`}>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy text-[13px] font-bold text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[14px] font-bold text-ink">{s.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="illustration" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Illustration" title="Work out what you might borrow" description="Your own estimates — no credit check, and nothing is sent." />
          <BorrowCalculator />
        </div>
      </section>

      <section id="trade-offs" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Trade-offs" title="More cash down: the trade-offs" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal direction="right" className="h-full">
              <article className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white ${hoverCard}`}>
                <div className="relative aspect-[306/140] overflow-hidden">
                  <Image
                    src="/images/deposit-down-payment/why-put-more-down.webp"
                    alt="A driver's hand on a steering wheel at dusk"
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-ink">Why put more down</h3>
                  <ul className="mt-3 space-y-2 text-[13px] text-ink">
                    {["You borrow less, so you usually pay less interest overall.", "It can reduce the risk of owing more than the car is worth."].map((t) => (
                      <li key={t} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
            <Reveal direction="left" delay={120} className="h-full">
              <article className={`flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 ${hoverCard}`}>
                <h3 className="text-[15px] font-bold text-ink">Why keep some back</h3>
                <ul className="mt-3 space-y-2 text-[13px] text-ink">
                  {["Keep an emergency fund — repairs and life don't pause for a car loan.", "Make sure the monthly payment is still affordable on its own."].map((t) => (
                    <li key={t} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[12px] text-slate-500">Only you can weigh these. A lender&apos;s requirements may differ.</p>
                <h3 className="mt-6 text-[15px] font-bold text-ink">Ready for real numbers?</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Get Pre-Qualified", "Compare Vehicle Loans"].map((label) => (
                    <Link
                      key={label}
                      href={hrefFor(label)}
                      className="inline-flex h-9 items-center rounded-full border border-slate-300 px-4 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
                <p className="mt-3 text-[12px] text-slate-500">Separate services with their own steps and permissions.</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="down-payment-faqs" eyebrow="FAQ" title="Deposit and down payment questions" faqs={faqs} className="bg-white" />
    </>
  );
}
