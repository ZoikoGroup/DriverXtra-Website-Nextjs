import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import TopicChooser from "@/components/payment-order-support/TopicChooser";
import OrderHelp from "@/components/payment-order-support/OrderHelp";
import { faqs, responsibilities } from "@/components/payment-order-support/data";

export const metadata: Metadata = {
  title: "Payment & Order Support — DriverXtra",
  description: "Help with payments, refunds, deliveries and returns — showing what's been confirmed, by whom, and when.",
};

export default function PaymentOrderSupportPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Payment &amp; Order Support</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Help with payments, refunds, deliveries and returns — showing what&apos;s been confirmed, by whom, and when.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/payment-order-support/hero-payment-paperwork.webp"
                alt="Hands working through paperwork, a checklist and a calculator on a desk"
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
          <SectionTitle eyebrow="Get help" title="What do you need help with?" />
          <TopicChooser />
        </div>
      </section>

      <section id="who-does-what" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Who does what" title="Who's responsible for what" />
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th scope="col" className="w-1/2 px-3 py-3 font-semibold">
                      Who
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Responsible for
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {responsibilities.map((r) => (
                    <tr key={r.who} className="group border-b border-slate-200 transition-colors hover:bg-white">
                      <th scope="row" className="px-3 py-3 font-semibold text-slate-600 transition-colors group-hover:text-ink">
                        {r.who}
                      </th>
                      <td className="px-3 py-3 leading-relaxed text-ink">{r.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[12px] text-slate-500">
              No payment provider is connected yet.{" "}
              <Link href={hrefFor("Escrow — where applicable")} className="underline underline-offset-2 transition-colors hover:text-gold">
                About escrow
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section id="your-orders" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Your orders" title="Order help" />
          <Reveal delay={100}>
            <span className="mt-3 inline-block rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">
              Prototype — a synthetic order, nothing is sent
            </span>
          </Reveal>
          <OrderHelp />
        </div>
      </section>

      <FaqSection id="payment-order-faqs" eyebrow="FAQ" title="Payment and order questions" faqs={faqs} className="bg-slate-50" />
    </>
  );
}
