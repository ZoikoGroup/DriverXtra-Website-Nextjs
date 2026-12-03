import type { Metadata } from "next";
import Image from "next/image";
import { CalendarClock, Check, MapPin, Wrench } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import ProviderReadiness from "@/components/service-providers/ProviderReadiness";
import { consentRules, exampleFees, faqs, img, pathSteps, statusWords, teamRoles } from "@/components/service-providers/data";

export const metadata: Metadata = {
  title: "Service Providers — DriverXtra",
  description: "Understand what it takes to offer automotive services through DriverXtra.",
};

const card =
  "h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

const standards = [
  {
    icon: Wrench,
    title: "Facilities and equipment",
    text: "The tools, bays or vehicles your services need — including towing or roadside equipment for recovery.",
  },
  {
    icon: MapPin,
    title: "Service area",
    text: "Your travel radius and whether you work on-site, at your premises or both.",
  },
  {
    icon: CalendarClock,
    title: "Hours vs bookings",
    text: "Opening hours aren't the same as available slots, and a slot isn't a confirmed booking until you accept it.",
  },
];

/** Two-column definition table used for team roles and status words. */
function SimpleTable({ caption, head, rows }: { caption: string; head?: [string, string]; rows: [string, string][] }) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-[480px] text-left text-[13px]">
        <caption className="sr-only">{caption}</caption>
        {head && (
          <thead>
            <tr className="border-b border-slate-200 text-[12px] text-slate-500">
              <th scope="col" className="w-1/2 py-2.5 pr-4 font-semibold">
                {head[0]}
              </th>
              <th scope="col" className="py-2.5 font-semibold">
                {head[1]}
              </th>
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className={`border-b border-slate-100 transition-colors hover:bg-slate-50 ${head ? "" : "first:border-t first:border-slate-200"}`}>
              <th scope="row" className={`py-3 pr-4 font-medium text-slate-600 ${head ? "" : "w-1/6 min-w-28"}`}>
                {a}
              </th>
              <td className="py-3 text-slate-600">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ServiceProvidersPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Service Providers</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Understand what it takes to offer automotive services through DriverXtra.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src={img("hero-dark-coupe-in-garage.webp")}
                alt="A dark coupé parked in a workshop garage at night"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <ProviderReadiness />

      <section id="operating-standards" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Operating standards" title="How you'd operate" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {standards.map(({ icon: Icon, title, text }, i) => (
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
            <h3 className="mt-8 text-[13px] font-bold text-ink">Team roles (proposed)</h3>
            <SimpleTable caption="Proposed team roles and what each can do" head={["Role", "Can do"]} rows={teamRoles} />
          </Reveal>
        </div>
      </section>

      <section id="prices-consent" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Prices & consent" title="Showing prices and getting consent" />
          <div className="mt-8 grid items-start gap-4 lg:grid-cols-2">
            <Reveal delay={100}>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_48px_-32px_rgba(15,23,42,0.35)]">
                <p className="rounded-md bg-brand-light px-2.5 py-1 text-[10px] font-bold tracking-wide text-gold uppercase">
                  Example service offer — synthetic
                </p>
                <h3 className="mt-3 text-[15px] font-bold text-ink">Diagnostic investigation</h3>
                <dl className="mt-3 grid grid-cols-[5rem_1fr] gap-x-3 gap-y-1.5 text-[12px]">
                  <dt className="text-slate-500">Category</dt>
                  <dd className="font-medium text-ink">Diagnostics</dd>
                  <dt className="text-slate-500">Vehicles</dt>
                  <dd className="font-medium text-ink">Petrol and diesel cars and vans. Not EV high-voltage systems.</dd>
                  <dt className="text-slate-500">Where</dt>
                  <dd className="font-medium text-ink">At our premises, Leeds</dd>
                </dl>
                <table className="mt-4 w-full text-left text-[12px]">
                  <caption className="sr-only">Example fees</caption>
                  <tbody>
                    {exampleFees.map(([k, v]) => (
                      <tr key={k} className="border-b border-slate-100 align-top">
                        <th scope="row" className="w-2/5 py-2.5 pr-3 font-normal text-slate-600">
                          {k}
                        </th>
                        <td className="py-2.5 text-ink">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-[11px] text-slate-500">An estimate isn&apos;t a final price. Excludes repairs found during diagnosis.</p>
              </article>
            </Reveal>
            <div className="space-y-4">
              <Reveal delay={160}>
                <div className={card}>
                  <h3 className="text-[15px] font-bold text-ink">Customer consent</h3>
                  <ul className="mt-3 space-y-2">
                    {consentRules.map((t) => (
                      <li key={t} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={220}>
                <div className={card}>
                  <h3 className="text-[15px] font-bold text-ink">Cancellation and refunds</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                    Your terms would be set in a signed, market-specific policy. No refund promise is made on this page.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="path-to-live" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle eyebrow="Path to live" title="From application to bookable" />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {pathSteps.map((s, i) => (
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
          <Reveal delay={100}>
            <h3 className="mt-8 text-[13px] font-bold text-ink">Four words that mean different things</h3>
            <SimpleTable caption="What eligible, approved, verified and active mean" rows={statusWords} />
          </Reveal>
        </div>
      </section>

      <FaqSection id="service-providers-faqs" eyebrow="FAQ" title="Service provider questions" faqs={faqs} />
    </>
  );
}
