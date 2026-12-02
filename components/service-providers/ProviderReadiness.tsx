"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Check, FileText, RotateCcw, Signature } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";
import { img, providerTypes, readinessItems } from "./data";

type State = { type: string; ready: string[] };
const empty: State = { type: "", ready: [] };

const inlineLink = "text-blue-700 underline underline-offset-2 transition-colors hover:text-gold";
const infoCard =
  "group h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";
const iconBadge =
  "grid h-8 w-8 place-items-center rounded-lg bg-navy text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink";

/** Provider-type picker and the readiness self-check, which follows the picked type. */
export default function ProviderReadiness() {
  // Deliberately not persisted — the page promises answers aren't saved.
  const [state, setState] = useState<State>(empty);

  const toggle = (id: string) =>
    setState((s) => ({ ...s, ready: s.ready.includes(id) ? s.ready.filter((r) => r !== id) : [...s.ready, id] }));

  const picked = providerTypes.find((p) => p.id === state.type);
  const readyCount = readinessItems.filter((r) => state.ready.includes(r.id)).length;

  return (
    <>
      <section id="provider-types" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="Who can take part"
            title="Provider types"
            description="Proposed provider types. Which are offered depends on the market."
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {providerTypes.map((p, i) => {
              const active = state.type === p.id;
              return (
                <Reveal key={p.id} delay={i * 70} className="h-full">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setState((s) => ({ ...s, type: active ? "" : p.id }))}
                    className={`group h-full w-full overflow-hidden rounded-xl border bg-white text-left transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)] focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none ${
                      active ? "border-brand ring-1 ring-brand" : "border-slate-200 hover:border-brand/60"
                    }`}
                  >
                    <span className="relative block aspect-[235/133] overflow-hidden">
                      <Image
                        src={img(p.image)}
                        alt={p.alt}
                        fill
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-2 left-2 grid h-5 w-5 place-items-center rounded-full border-2 transition-colors ${
                          active ? "border-brand bg-brand text-ink" : "border-white bg-white/80"
                        }`}
                        aria-hidden
                      >
                        {active && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                    </span>
                    <span className="block p-3">
                      <span className="block text-[13px] font-bold text-ink">{p.title}</span>
                      <span className="mt-1 block text-[11px] leading-relaxed text-slate-500">{p.text}</span>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="readiness" className="scroll-mt-28 bg-slate-50 py-16">
        <div className={container}>
          <SectionTitle
            eyebrow="Readiness"
            title="Are you ready?"
            description="A quick self-check. It doesn't decide eligibility or give a badge, and answers aren't saved."
          />
          <div className="mt-8 grid items-start gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <ul className="space-y-2">
                  {readinessItems.map((r) => {
                    const checked = state.ready.includes(r.id);
                    return (
                      <li key={r.id}>
                        <label
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-3 transition-all duration-300 hover:shadow-[0_16px_32px_-24px_rgba(15,23,42,0.4)] ${
                            checked ? "border-emerald-300" : "border-slate-200 hover:border-brand/60"
                          }`}
                        >
                          <input type="checkbox" checked={checked} onChange={() => toggle(r.id)} className="peer sr-only" />
                          <span
                            className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand/50 ${
                              checked ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white"
                            }`}
                            aria-hidden
                          >
                            {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                          </span>
                          <span className="text-[13px] leading-relaxed text-slate-600">{r.text}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[12px] text-slate-500" aria-live="polite">
                    <strong className="text-ink">
                      {readyCount} of {readinessItems.length}
                    </strong>{" "}
                    — self-check only
                  </p>
                  {readyCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setState((s) => ({ ...s, ready: [] }))}
                      className="inline-flex animate-fade-up items-center gap-1.5 text-[12px] font-semibold text-slate-500 transition-colors hover:text-ink"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Clear
                    </button>
                  )}
                </div>
                <Link href="/provider-requirements" className={`mt-2 inline-block text-[12px] font-semibold ${inlineLink}`}>
                  See the full requirements checklist
                </Link>
              </div>
            </Reveal>

            <div className="space-y-4">
              <Reveal delay={100}>
                <div className={infoCard}>
                  <span className={iconBadge}>
                    <Signature className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-[13px] font-bold text-ink">Business and signatories</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-slate-600">Registration and who can act for the business.</p>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className={infoCard}>
                  <span className={iconBadge}>
                    <FileText className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-[13px] font-bold text-ink">Licences and insurance</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-slate-600">Issuer, period and limits — checked with the source.</p>
                  <Link href="/license-insurance" className={`mt-1 inline-block text-[12px] ${inlineLink}`}>
                    Licensing/Insurance
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={220}>
                <div className={infoCard}>
                  <span className={iconBadge}>
                    <Award className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-[13px] font-bold text-ink">Qualifications</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-slate-600">
                    Role-specific; EV and safety-sensitive work checked per technician.
                  </p>
                  {picked && (
                    <p key={picked.id} className="mt-2 animate-fade-up rounded-lg bg-brand-light/60 px-3 py-2 text-[12px] text-slate-700">
                      <strong className="text-ink">{picked.title}:</strong> {picked.qualification}
                    </p>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
