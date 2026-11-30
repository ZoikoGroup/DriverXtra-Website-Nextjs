"use client";

import { useState } from "react";
import { ChevronDown, Info } from "lucide-react";
import { regions, type RegionName } from "@/lib/region";
import { licensing } from "./data";

/** General licensing pointer for a chosen market. Not legal advice. */
export default function LicensingCard() {
  const [market, setMarket] = useState<RegionName | "">("");

  return (
    <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]">
      <h3 className="text-[15px] font-bold text-ink">Licensing</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-600">Licensing depends on your market and role. Choose a market for general pointers, and get qualified legal advice.</p>
      <label htmlFor="licensing-market" className="mt-4 block text-[12px] font-semibold text-ink">
        Market
      </label>
      <span className="relative mt-1.5 block max-w-xs">
        <select
          id="licensing-market"
          value={market}
          onChange={(e) => setMarket(e.target.value as RegionName)}
          className="h-11 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-9 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none"
        >
          <option value="">Choose a market</option>
          {regions.map((r) => (
            <option key={r.code}>{r.name}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </span>
      <div aria-live="polite">
        {market && (
          <p key={market} className="mt-3 flex animate-fade-up gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[12px] leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
            <span>
              {licensing[market]} <span className="text-slate-500">General pointer only — not legal advice.</span>
            </span>
          </p>
        )}
      </div>
    </article>
  );
}
