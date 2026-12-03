"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { Check, ChevronDown, RotateCcw } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { regions, type RegionName } from "@/lib/region";
import { checklist, img, sellerNote, sellerTypes, type SellerType } from "./data";

const STORAGE_KEY = "dx-parts-sellers";

type Saved = { market: RegionName | ""; seller: SellerType | ""; ready: string[] };
const empty: Saved = { market: "", seller: "", ready: [] };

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

export default function SellerReadiness() {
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

  const readyCount = checklist.filter((c) => state.ready.includes(c.id)).length;

  return (
    <>
      <Reveal>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_48px_-32px_rgba(15,23,42,0.35)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
            <MarketSelect value={state.market} onChange={(market) => update({ market })} />
            <fieldset>
              <legend className="text-[12px] font-semibold text-ink">Seller type</legend>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {sellerTypes.map((t) => {
                  const active = state.seller === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={active}
                      onClick={() => update({ seller: active ? "" : t })}
                      className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-all duration-200 active:scale-95 ${
                        active ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-ink hover:border-brand hover:bg-brand-light"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
          <p key={`${state.market}|${state.seller}`} className="mt-4 animate-fade-up text-[12px] text-slate-500" aria-live="polite">
            {state.market
              ? `${state.market} · legal, fulfilment, tax and offer rules proposed, not yet published.`
              : "Choose a market. Legal, fulfilment, tax and offers depend on it."}
          </p>
        </div>
      </Reveal>

      <div id="requirements" className="scroll-mt-28 pt-16">
        <SectionTitle eyebrow="Requirements" title="Seller readiness checklist" description="Tick what you have ready. Nothing is uploaded or sent." />

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <ul className="space-y-2">
              {checklist.map((c, i) => {
                const checked = state.ready.includes(c.id);
                return (
                  <Reveal as="li" key={c.id} delay={i * 50}>
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-3.5 transition-all duration-300 hover:shadow-[0_16px_32px_-24px_rgba(15,23,42,0.4)] ${
                        checked ? "border-emerald-300" : "border-slate-200 hover:border-brand/60"
                      }`}
                    >
                      <input type="checkbox" checked={checked} onChange={() => toggle(c.id)} className="peer sr-only" />
                      <span
                        className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand/50 ${
                          checked ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white"
                        }`}
                        aria-hidden
                      >
                        {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                      <span className="text-[13px] leading-relaxed text-slate-600">
                        <strong className="text-ink">{c.title}</strong> — {c.text}
                      </span>
                    </label>
                  </Reveal>
                );
              })}
            </ul>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12px] text-slate-500" aria-live="polite">
                <strong className="text-ink">
                  {readyCount} of {checklist.length} ready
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
            {state.seller && (
              <p key={state.seller} className="mt-3 animate-fade-up rounded-lg bg-brand-light/60 px-3 py-2 text-[12px] text-slate-700">
                <strong className="text-ink">{state.seller}:</strong> {sellerNote[state.seller]}
              </p>
            )}
          </div>

          <Reveal direction="left" delay={150}>
            <div className="group relative aspect-[592/370] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(15,23,42,0.45)]">
              <Image
                src={img("signing-supplier-records.webp")}
                alt="A person signing paperwork at a desk"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
