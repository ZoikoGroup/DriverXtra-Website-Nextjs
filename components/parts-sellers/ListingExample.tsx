"use client";

import { useState } from "react";
import { AlertTriangle, CircleCheck, CircleSlash } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import {
  conditionExample,
  conditions,
  fitmentExample,
  fitmentSources,
  type Condition,
  type FitmentSource,
} from "./data";

function Toggle<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
      <p className="text-[12px] font-semibold text-ink">{label}</p>
      <div role="radiogroup" aria-label={label} className="mt-2 flex flex-wrap gap-1.5">
        {options.map((o) => {
          const active = value === o;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o)}
              className={`rounded-full border px-4 py-1.5 text-[12px] font-semibold transition-all duration-200 active:scale-95 ${
                active ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-ink hover:border-brand hover:bg-brand-light"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const toneStyle = {
  ok: { icon: CircleCheck, className: "text-emerald-700" },
  warn: { icon: AlertTriangle, className: "text-amber-700" },
  none: { icon: CircleSlash, className: "text-slate-500" },
};

/** Example listing that changes with fitment source and condition. Not real inventory. */
export default function ListingExample() {
  const [fitment, setFitment] = useState<FitmentSource>("Current");
  const [condition, setCondition] = useState<Condition>("New");

  const f = fitmentExample[fitment];
  const c = conditionExample[condition];
  const Tone = toneStyle[f.tone];

  const rows: [string, string][] = [
    ["Brand", "Example Brakes"],
    ["Manufacturer part number", "EB-312-V"],
    ["Seller SKU", "PS-00417"],
    ["GTIN", "Not provided"],
    ["Package", "Pair (2 discs)"],
    ["Condition", c.text],
  ];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Reveal className="space-y-3">
        <Toggle label="Fitment source" options={fitmentSources} value={fitment} onChange={setFitment} />
        <Toggle label="Condition" options={conditions} value={condition} onChange={setCondition} />
      </Reveal>

      <Reveal delay={120}>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_48px_-32px_rgba(15,23,42,0.35)]">
          <p className="rounded-md bg-brand-light px-2.5 py-1 text-[10px] font-bold tracking-wide text-gold uppercase">
            Example listing — not real inventory
          </p>
          <h3 className="mt-3 text-[15px] font-bold text-ink">Front brake disc pair, 312 mm</h3>
          <dl className="mt-3 grid grid-cols-[minmax(0,10rem)_1fr] gap-x-4 gap-y-1.5 text-[12px]">
            {rows.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-slate-500">{k}</dt>
                <dd key={v} className="animate-fade-up font-medium text-ink">
                  {v}
                </dd>
              </div>
            ))}
          </dl>

          <div key={fitment} className="mt-4 animate-fade-up" aria-live="polite">
            <p className={`flex items-center gap-1.5 text-[13px] font-bold ${Tone.className}`}>
              <Tone.icon className="h-4 w-4" aria-hidden />
              {f.claim}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{f.note}</p>
          </div>

          <div className="mt-4 flex items-end justify-between gap-3 border-t border-slate-100 pt-3">
            <span className="text-[12px] text-slate-500">Price</span>
            <span key={c.price} className="animate-fade-up text-xl font-extrabold text-ink">
              {c.price}
            </span>
          </div>
          {c.extra && <p className="mt-1 animate-fade-up text-right text-[11px] text-slate-600">{c.extra}</p>}
          <p className="mt-2 text-[11px] text-slate-500">+ shipping £6.50 · VAT included · In stock, updated 5 Nov 2026</p>
        </article>
      </Reveal>
    </div>
  );
}
