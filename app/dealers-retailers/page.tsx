import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, MessageSquare, ShieldCheck, Users, X } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import DealerReadiness from "@/components/dealers-retailers/DealerReadiness";
import InventoryStandards from "@/components/dealers-retailers/InventoryStandards";
import { faqs, img, listingSteps, priceRules } from "@/components/dealers-retailers/data";

export const metadata: Metadata = {
  title: "Dealers & Retailers — DriverXtra",
  description: "Explore dealer-readiness requirements and prepare accurate inventory information.",
};

const card =
  "h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";
const inlineLink = "text-blue-700 underline underline-offset-2 transition-colors hover:text-gold";

const accountCards = [
  {
    icon: Users,
    title: "Staff and branches",
    text: "Give each person a role at a specific branch. People see only their branch's inventory and enquiries.",
  },
  {
    icon: MessageSquare,
    title: "Buyer enquiries",
    text: "Enquiries arrive through DriverXtra messages with contact details masked until the buyer chooses to share.",
  },
  {
    icon: ShieldCheck,
    title: "What a dealer label means",
    text: "Business identity checks don't confirm vehicle quality, licensing or finance.",
  },
];

export default function DealersRetailersPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="text-xs uppercase">For Business / Sell &amp; Operate</span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Dealers &amp; Retailers</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Explore dealer-readiness requirements and prepare accurate inventory information.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src={img("hero-white-coupe-at-dusk.webp")}
                alt="A white coupé parked outside a modern building at dusk"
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
          <DealerReadiness />
        </div>
      </section>

      <section id="inventory-standards" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Inventory standards" title="What every listing needs" />
          <div className="mt-8">
            <InventoryStandards />
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal delay={100} className="h-full">
              <div className={card}>
                <h3 className="text-[15px] font-bold text-ink">Photos</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Use photos you own or have permission to use. Show the actual vehicle, cover other people&apos;s plates and faces, and don&apos;t
                  edit out damage.{" "}
                  <Link href="/photo-checklist" className={inlineLink}>
                    Photo guidance
                  </Link>
                </p>
              </div>
            </Reveal>
            <Reveal delay={180} className="h-full">
              <div className={card}>
                <h3 className="text-[15px] font-bold text-ink">Adding inventory</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Listings can be entered manually. A partner feed is only an option where a supported, approved feed exists for your market.{" "}
                  <Link href="/inventory-feeds" className={inlineLink}>
                    About inventory feeds
                  </Link>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="listing-process" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Listing process" title="From draft to live — and back" />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {listingSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="h-full">
                <div className="group h-full rounded-xl border border-slate-200 bg-white p-4 transition-all duration-500 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-[11px] font-bold text-white transition-colors duration-500 group-hover:bg-brand group-hover:text-ink">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-[13px] font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Pricing" title="Showing the full price" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal delay={100} className="h-full">
              <div className={card}>
                <h3 className="text-[15px] font-bold text-ink">Price and mandatory fees</h3>
                <ul className="mt-3 space-y-2">
                  {priceRules.map((r) => (
                    <li key={r.text} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
                      {r.ok ? (
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-label="Do" />
                      ) : (
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" aria-label="Don't" />
                      )}
                      {r.text}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={180} className="h-full">
              <div className={card}>
                <h3 className="text-[15px] font-bold text-ink">Discounts and finance</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Conditional offers — a discount that needs finance, or a monthly payment — must show their conditions next to them, and a monthly
                  payment never replaces the total price.{" "}
                  <Link href="/price-reduced" className={inlineLink}>
                    How price-reduced labels work
                  </Link>
                </p>
                <h3 className="mt-5 text-[15px] font-bold text-ink">Warranty and returns</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  State what warranty applies and include any disclosure your market requires.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="your-account" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Running your account" title="Staff, buyer enquiries and trust" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {accountCards.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 90} className="h-full">
                <article className={`group ${card} hover:-translate-y-1.5`}>
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-[14px] font-bold text-ink">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Reveal delay={100} className="h-full">
              <div className={card}>
                <h3 className="text-[14px] font-bold text-ink">Fees and terms</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                  No subscription price is shown here. Any fees would be set out in signed terms before you start.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180} className="h-full">
              <div className={card}>
                <h3 className="text-[14px] font-bold text-ink">Something wrong?</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                  Report misleading dealer information. The report keeps the evidence as it was.
                </p>
                <Link
                  href="/report-a-listing"
                  className="mt-4 block rounded-full border border-slate-300 py-2 text-center text-[12px] font-semibold text-ink transition-all duration-300 hover:border-brand hover:bg-brand active:scale-[0.98]"
                >
                  Report a listing
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection id="dealers-retailers-faqs" eyebrow="FAQ" title="Dealer and retailer questions" faqs={faqs} />
    </>
  );
}
