"use client";

import { useState } from "react";
import { marketIds, markets, type MarketId } from "./data";

/** Public charging count for one market — context for adoption, not a measure of it. */
export default function ChargingCard() {
  const [id, setId] = useState<MarketId>("uk");
  const m = markets[id];

  return (
    <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] font-bold text-ink">
          {m.charging.label} — {m.name}
        </p>
        <div role="group" aria-label="Market" className="inline-flex rounded-full border border-slate-200 p-0.5 text-[11px] font-semibold">
          {marketIds.map((mid) => (
            <button
              key={mid}
              type="button"
              aria-pressed={id === mid}
              onClick={() => setId(mid)}
              className={`rounded-full px-2.5 py-1 transition-colors ${id === mid ? "bg-navy text-white" : "text-slate-500 hover:text-ink"}`}
            >
              {mid.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <p key={id} className="animate-fade-up mt-2 text-3xl font-extrabold text-ink">
        {m.charging.value.toLocaleString("en-GB")}
      </p>
      <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
        {m.charging.source} · as of {m.charging.asOf}
        <span className="rounded border border-dashed border-amber-400 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">Example</span>
      </p>
      <p className="mt-2 text-[12px] leading-relaxed text-slate-600">{m.charging.note}</p>
    </div>
  );
}
