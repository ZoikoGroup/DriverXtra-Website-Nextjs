import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CircleDot, Clock, Tag, Truck } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import SellerReadiness from "@/components/parts-sellers/SellerReadiness";
import ListingExample from "@/components/parts-sellers/ListingExample";
import { categories, conditions, faqs, img, returnsTable, statusStyle } from "@/components/parts-sellers/data";

export const metadata: Metadata = {
  title: "Parts Sellers — DriverXtra",
  description: "Understand marketplace requirements and prepare accurate, safe product information.",
};

const card =
  "h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";
const inlineLink = "text-blue-700 underline underline-offset-2 transition-colors hover:text-gold";
const outlineButton =
  "mt-4 block rounded-full border border-slate-300 py-2 text-center text-[12px] font-semibold text-ink transition-all duration-300 hover:border-brand hover:bg-brand active:scale-[0.98]";

const shippingCards = [
  {
    icon: Truck,
    title: "Special handling",
    text: "Hazardous goods, EV battery packs, aerosols and oversized parts may need special carriers or can't cross borders.",
  },
  {
    icon: Tag,
    title: "Price and tax",
    text: "Show the item price, fees, shipping and the tax basis separately — never a hidden total.",
  },
  {
    icon: Clock,
    title: "Stock status",
    text: "Say whether it's in stock, on backorder, made to order or unknown, with when that was last updated.",
  },
];

const reviewSteps = [
  "A receipt confirms an application arrived — it isn't acceptance.",
  "Statuses: more information needed, in review, eligible, declined or withdrawn. No dates are promised.",
  "If declined, you'd be told why and how to challenge it.",
];

export default function PartsSellersPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Parts Sellers</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Understand marketplace requirements and prepare accurate, safe product information.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src={img("hero-silver-coupe-in-garage.webp")}
                alt="A silver coupé with its door open in a workshop garage"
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
          <SellerReadiness />
        </div>
      </section>

      <section id="categories" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="Categories"
            title="What can be sold — and what can't"
            description="Proposed categories. Final rules depend on market and Legal approval."
          />
          <Reveal delay={100}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <caption className="sr-only">Part categories and whether they can be sold</caption>
                <thead>
                  <tr className="border-b border-slate-200 text-[12px] text-slate-500">
                    <th scope="col" className="w-[36%] py-2.5 pr-4 font-semibold">
                      Category
                    </th>
                    <th scope="col" className="w-[28%] py-2.5 pr-4 font-semibold">
                      Status
                    </th>
                    <th scope="col" className="py-2.5 font-semibold">
                      What it means
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((c) => {
                    const s = statusStyle[c.status];
                    return (
                      <tr key={c.name} className="border-b border-slate-100 align-top transition-colors hover:bg-white">
                        <th scope="row" className="py-3 pr-4 font-medium text-slate-600">
                          {c.name}
                        </th>
                        <td className="py-3 pr-4">
                          <span className={`inline-flex items-center gap-1.5 text-[12px] ${s.className}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden />
                            {s.label}
                          </span>
                        </td>
                        <td className="py-3 text-slate-600">{c.meaning}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="listing-quality" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="Listing quality"
            title="What a good part listing shows"
            description="An example only — not real inventory. Change the fitment source and condition to see how wording must change."
          />
          <div className="mt-8">
            <ListingExample />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Reveal delay={100} className="h-full">
              <div className={card}>
                <h3 className="text-[15px] font-bold text-ink">Fitment needs a source</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  A buyer&apos;s saved vehicle alone doesn&apos;t make a part fit. &ldquo;Fits&rdquo; is shown only with source-backed application
                  data and its qualifiers.{" "}
                  <Link href="/fitment-help" className={inlineLink}>
                    Fitment Help
                  </Link>
                </p>
              </div>
            </Reveal>
            <Reveal delay={180} className="h-full">
              <div className={card}>
                <h3 className="text-[15px] font-bold text-ink">Brands and authenticity</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  Naming a brand describes the part — it doesn&apos;t imply the brand endorses you. &ldquo;Authorized seller&rdquo; needs separate,
                  scoped evidence.{" "}
                  <Link href="/parts-authenticity" className={inlineLink}>
                    Parts Authenticity
                  </Link>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="shipping-returns" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Shipping, price and returns" title="Shipping, price, stock and returns" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {shippingCards.map(({ icon: Icon, title, text }, i) => (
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

          <Reveal delay={100}>
            <h3 className="mt-8 text-[13px] font-bold text-ink">Returns and warranty — set per market, product and seller</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <caption className="sr-only">Returns and warranty by condition</caption>
                <thead>
                  <tr className="border-b border-slate-200 text-[12px] text-slate-500">
                    <td className="w-1/4 py-2.5" />
                    {conditions.map((c) => (
                      <th key={c} scope="col" className="w-1/4 py-2.5 pr-4 font-semibold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {returnsTable.map((r) => (
                    <tr key={r.row} className="border-b border-slate-100 align-top transition-colors hover:bg-white">
                      <th scope="row" className="py-3 pr-4 font-medium text-slate-600">
                        {r.row}
                      </th>
                      {conditions.map((c) => (
                        <td key={c} className="py-3 pr-4 text-slate-600">
                          {r.values[c]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="applying" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Applying" title="Applying to sell" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal delay={100} className="h-full">
              <div className={card}>
                <h3 className="text-[14px] font-bold text-ink">Applications aren&apos;t open yet</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                  There&apos;s no seller application or upload here. You can register interest in a parts seller partnership.
                </p>
                <Link href="/become-a-parts-seller" className={outlineButton}>
                  Parts seller partnership
                </Link>
              </div>
            </Reveal>
            <Reveal delay={180} className="h-full">
              <div className={card}>
                <h3 className="text-[14px] font-bold text-ink">How review would work</h3>
                <ul className="mt-3 space-y-2">
                  {reviewSteps.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
                      <CircleDot className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[12px] text-slate-500">
                  Bulk catalogue uploads use{" "}
                  <Link href="/inventory-feeds" className={inlineLink}>
                    Inventory Feeds
                  </Link>{" "}
                  and{" "}
                  <Link href="/developer-hub" className={inlineLink}>
                    Developers &amp; Integrations
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className={`${card} mt-4`}>
              <h3 className="text-[14px] font-bold text-ink">Report a safety or brand concern</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                No sign-in needed. Don&apos;t include personal details you don&apos;t need to.
              </p>
              <Link href="/report-a-listing" className={outlineButton}>
                Report a concern
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection id="parts-sellers-faqs" eyebrow="FAQ" title="Parts seller questions" faqs={faqs} />
    </>
  );
}
