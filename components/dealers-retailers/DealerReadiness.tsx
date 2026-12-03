"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { Check, ChevronDown, FileBadge, Lock, RotateCcw, UserCheck, Building2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { regions, type RegionName } from "@/lib/region";
import { actorNote, businessTypes, evidence, img, requirements, type BusinessType } from "./data";

const STORAGE_KEY = "dx-dealers-retailers";

type Saved = { market: RegionName | ""; business: BusinessType | ""; ready: string[] };
const empty: Saved = { market: "", business: "", ready: [] };

const requirementIcons = [Building2, UserCheck, FileBadge];

function MarketSelect({ value, onChange }: { value: RegionName | ""; onChange: (v: RegionName | "") => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-[12px] font-semibold text-ink">
        Market
      </label>
      <span className="relative mt-1.5 block sm:w-56">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value as RegionName | "")}
          className="w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white py-2.5 pr-9 pl-3 text-[13px] text-ink transition-colors hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none"
        >
          <option value="">Choose a market</option>
          {regions.map((r) => (
            <option key={r.code}>{r.name}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </span>
    </div>
  );
}

export default function DealerReadiness() {
  const [state, setState] = useState<Saved>(empty);
  const [loaded, setLoaded] = useState(false);

  // Restore after mount so server and client render the same markup.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...empty, ...(JSON.parse(raw) as Saved) });
    } catch {
      // Storage unavailable or corrupt — start fresh.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ticks still work for this page view.
    }
  }, [state, loaded]);

  const update = (patch: Partial<Saved>) => setState((s) => ({ ...s, ...patch }));
  const toggle = (id: string) =>
    setState((s) => ({ ...s, ready: s.ready.includes(id) ? s.ready.filter((r) => r !== id) : [...s.ready, id] }));

  const readyCount = evidence.filter((e) => state.ready.includes(e.id)).length;
  const status = state.market ? `Proposed for ${state.market}` : "Not confirmed";

  return (
    <>
      <Reveal>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_48px_-32px_rgba(15,23,42,0.35)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
            <MarketSelect value={state.market} onChange={(market) => update({ market })} />
            <fieldset>
              <legend className="text-[12px] font-semibold text-ink">Your business</legend>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {businessTypes.map((b) => {
                  const active = state.business === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      aria-pressed={active}
                      onClick={() => update({ business: active ? "" : b })}
                      className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-all duration-200 active:scale-95 ${
                        active ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-ink hover:border-brand hover:bg-brand-light"
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
          <p key={`${state.market}|${state.business}`} className="mt-4 animate-fade-up text-[12px] text-slate-500" aria-live="polite">
            {state.market
              ? `${state.market} · requirements proposed, not yet published.${state.business ? ` Shown for a ${state.business.toLowerCase()}.` : ""}`
              : 'Choose a market. Requirements stay "not confirmed" until you do.'}
          </p>
        </div>
      </Reveal>

      <div id="requirements" className="scroll-mt-28 pt-16">
        <SectionTitle eyebrow="Requirements" title="What you'll need to show" />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {requirements.map((r, i) => {
            const Icon = requirementIcons[i];
            return (
              <Reveal key={r.title} delay={i * 90} className="h-full">
                <article className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
                  <div className="relative aspect-[396/149] overflow-hidden">
                    <Image
                      src={img(r.image)}
                      alt={r.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy text-brand transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span key={status} className="inline-flex animate-fade-up items-center gap-1.5 text-[11px] text-slate-500">
                        <span className={`h-1.5 w-1.5 rounded-full ${state.market ? "bg-amber-500" : "border border-slate-400"}`} aria-hidden />
                        {status}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[14px] font-bold text-ink">{r.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{r.text}</p>
                    {i === 1 && state.business && (
                      <p key={state.business} className="mt-2 animate-fade-up text-[12px] text-slate-500">
                        {actorNote[state.business]}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <h3 className="text-[14px] font-bold text-ink">Prepare your evidence</h3>
              <p className="mt-1 text-[12px] text-slate-500">Tick what you have ready. Nothing is uploaded, saved beyond this tab, or sent.</p>
            </Reveal>
            <ul className="mt-3 space-y-2">
              {evidence.map((e, i) => {
                const checked = state.ready.includes(e.id);
                return (
                  <Reveal as="li" key={e.id} delay={i * 50}>
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-3.5 transition-all duration-300 hover:shadow-[0_16px_32px_-24px_rgba(15,23,42,0.4)] ${
                        checked ? "border-emerald-300" : "border-slate-200 hover:border-brand/60"
                      }`}
                    >
                      <input type="checkbox" checked={checked} onChange={() => toggle(e.id)} className="peer sr-only" />
                      <span
                        className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand/50 ${
                          checked ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white"
                        }`}
                        aria-hidden
                      >
                        {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                      <span className="text-[13px] leading-relaxed text-slate-600">
                        <strong className="text-ink">{e.title}</strong> — {e.text}
                      </span>
                    </label>
                  </Reveal>
                );
              })}
            </ul>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12px] text-slate-500" aria-live="polite">
                <strong className="text-ink">
                  {readyCount} of {evidence.length} ready
                </strong>{" "}
                — a self-check only, not approval
              </p>
              {readyCount > 0 && (
                <button
                  type="button"
                  onClick={() => update({ ready: [] })}
                  className="inline-flex animate-fade-up items-center gap-1.5 text-[12px] font-semibold text-slate-500 transition-colors hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>
          </div>

          <Reveal delay={150} className="lg:sticky lg:top-40 lg:self-start">
            <aside className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-500 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
              <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink">
                <Lock className="h-4 w-4" aria-hidden />
                Keep documents private
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                Don&apos;t send licences, ID or customer data by email or messages. Share evidence only through a secure, approved onboarding
                channel — none is live yet.
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </>
  );
}
