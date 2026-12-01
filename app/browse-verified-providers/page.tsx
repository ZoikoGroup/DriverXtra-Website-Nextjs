import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import StatusDot from "@/components/ui/StatusDot";
import { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import ProviderBrowser from "@/components/browse-verified-providers/ProviderBrowser";
import { faqs, img, verificationStatuses, type VerificationId } from "@/components/browse-verified-providers/data";

export const metadata: Metadata = {
  title: "Browse Verified Providers — DriverXtra",
  description: "Explore providers whose stated checks are current for selected services and areas.",
};

export default function BrowseVerifiedProvidersPage() {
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
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Browse Verified Providers</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">Explore providers whose stated checks are current for selected services and areas.</p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src={img("hero-car-in-workshop.webp")}
                alt="A dark saloon car with its doors open in a brightly lit workshop"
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
          <ProviderBrowser />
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
                    {["Status", "Meaning", "In “currently verified”?"].map((h) => (
                      <th key={h} scope="col" className="w-1/3 py-3 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {(Object.keys(verificationStatuses) as VerificationId[]).map((id) => {
                    const s = verificationStatuses[id];
                    return (
                      <tr key={id} className="align-top transition-colors hover:bg-white">
                        <th scope="row" className="py-3.5 pr-4 font-semibold">
                          <StatusDot tone={s.tone} label={s.label} />
                        </th>
                        <td className="py-3.5 pr-4 text-slate-600">{s.meaning}</td>
                        <td className="py-3.5 pr-4 text-ink">{s.current ? "Yes" : "No"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection id="verified-provider-faqs" eyebrow="FAQ" title="Verified provider questions" faqs={faqs} className="bg-white" />
    </>
  );
}
