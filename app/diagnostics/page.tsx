import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileText, Flag, ShieldCheck } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import ServiceTypeProvider from "@/components/diagnostics/ServiceTypeContext";
import ConcernPicker from "@/components/diagnostics/ConcernPicker";
import ProviderFinder from "@/components/diagnostics/ProviderFinder";
import { faqs, img, serviceTable } from "@/components/diagnostics/data";

export const metadata: Metadata = {
  title: "Diagnostics — DriverXtra",
  description: "Understand a vehicle concern and find qualified service help. This page can't diagnose your vehicle remotely.",
};

const trustCards = [
  {
    title: "Business verification",
    text: "What DriverXtra has and hasn't checked about a business.",
    link: "How Verification Works",
    icon: ShieldCheck,
    image: img("business-verification.webp"),
    alt: "Someone checking details on a laptop and a phone",
  },
  {
    title: "Qualifications",
    text: "Technician qualifications are stated by the provider unless shown as verified. Ask to see evidence.",
    icon: FileText,
    image: img("qualifications.webp"),
    alt: "A person signing a document",
  },
  {
    title: "Something wrong?",
    text: "Report misleading listings or safety concerns.",
    link: "Report a Listing",
    icon: Flag,
    image: img("report-a-listing.webp"),
    alt: "A small team meeting in an office",
  },
];

export default function DiagnosticsPage() {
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
                  / Care &amp; Repair
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Diagnostics</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
                Understand a vehicle concern and find qualified service help. This page can&apos;t diagnose your vehicle remotely.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src={img("hero-diagnostic-display.webp")}
                alt="A laptop screen showing vehicle data charts"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <ServiceTypeProvider>
        <section id="your-concern" className="scroll-mt-28 bg-white py-16">
          <div className={container}>
            <SectionTitle eyebrow="Your concern" title="What are you noticing?" description="This helps you choose the right kind of service. It doesn't identify the cause." />
            <ConcernPicker />
          </div>
        </section>

        <section id="service-types" className="scroll-mt-28 bg-slate-50 py-16">
          <div className={container}>
            <SectionTitle eyebrow="Service types" title="Scan, investigation or specialist?" description="Different services answer different questions. Check what a provider actually offers." />
            <Reveal delay={150}>
              <div className="mt-8 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-[12px]">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      {["Service", "What it is", "What you get", "Limits"].map((h) => (
                        <th key={h} scope="col" className="py-3 pr-4 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {serviceTable.map((r) => (
                      <tr key={r.service} className="align-top transition-colors hover:bg-white">
                        <th scope="row" className="py-3.5 pr-4 font-semibold text-ink">
                          {r.service}
                        </th>
                        <td className="py-3.5 pr-4 text-slate-600">{r.what}</td>
                        <td className="py-3.5 pr-4 text-slate-600">{r.get}</td>
                        <td className="py-3.5 pr-4 text-slate-600">{r.limits}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[12px] text-slate-500">A provider should ask before doing any repair work. Agreeing to a diagnostic isn&apos;t agreeing to repairs.</p>
            </Reveal>
          </div>
        </section>

        <section id="find-providers" className="scroll-mt-28 bg-white py-16">
          <div className={container}>
            <SectionTitle eyebrow="Find help" title="Find diagnostic providers" />
            <ProviderFinder />
          </div>
        </section>
      </ServiceTypeProvider>

      <section id="trust" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle eyebrow="Trust" title="Checking a provider" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {trustCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 90} className="h-full">
                <article className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                  <div className="relative aspect-[396/149] overflow-hidden">
                    <Image src={c.image} alt={c.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                      <c.icon className="h-4 w-4" />
                    </span>
                    <h3 className="mt-3 text-[14px] font-bold text-ink">{c.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{c.text}</p>
                    {c.link && (
                      <Link href={hrefFor(c.link)} className="mt-2 inline-block text-[12px] font-semibold text-blue-700 underline underline-offset-2 transition-colors hover:text-gold">
                        {c.link}
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection id="diagnostics-faqs" eyebrow="FAQ" title="Diagnostics questions" faqs={faqs} className="bg-white" />
    </>
  );
}
