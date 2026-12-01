import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import AvailabilityFinder from "@/components/available-today/AvailabilityFinder";
import StatusLabel from "@/components/available-today/StatusLabel";
import { faqs, statuses, type StatusId } from "@/components/available-today/data";

export const metadata: Metadata = {
  title: "Available Today — DriverXtra",
  description: "Find providers with current availability near your chosen area. A time isn't booked until the provider accepts it.",
};

export default function AvailableTodayPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="text-xs uppercase">
                  <Link href={hrefFor("By Service Category")} className="transition-colors hover:text-white">
                    Services
                  </Link>{" "}
                  / Find providers
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Available Today</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Find providers with current availability near your chosen area. A time isn&apos;t booked until the provider accepts it.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/available-today/hero-suv-autumn-road.webp"
                alt="A silver SUV on a mountain road at sunset, framed by autumn leaves"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="providers" className="scroll-mt-28 bg-white pt-6 pb-16">
        <div className={container}>
          <AvailabilityFinder />
        </div>
      </section>

      <section id="statuses" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <Reveal>
            <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-ink sm:text-4xl">What each status means</h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[12px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    {["Status", "What it means", "What you can do"].map((h) => (
                      <th key={h} scope="col" className="w-1/3 py-3 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {(Object.keys(statuses) as StatusId[]).map((id) => (
                    <tr key={id} className="align-top transition-colors hover:bg-white">
                      <th scope="row" className="py-3.5 pr-4 font-semibold">
                        <StatusLabel status={id} />
                      </th>
                      <td className="py-3.5 pr-4 text-slate-600">{statuses[id].means}</td>
                      <td className="py-3.5 pr-4 text-slate-600">{statuses[id].action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection id="available-today-faqs" eyebrow="FAQ" title="Available Today questions" faqs={faqs} className="bg-white" />
    </>
  );
}
