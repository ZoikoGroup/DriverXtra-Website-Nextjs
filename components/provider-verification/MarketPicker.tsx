"use client";

import { ChevronDown } from "lucide-react";
import { regions, setRegion, useRegion, type RegionName } from "@/lib/region";

/** Market dropdown — shares the site-wide region, so the footer and other pages follow it. */
export default function MarketPicker() {
  const region = useRegion();

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-4">
      <div>
        <label htmlFor="pv-market" className="block text-[12px] font-semibold text-ink">
          Market
        </label>
        <span className="relative mt-1.5 inline-block w-full sm:w-64">
          <select
            id="pv-market"
            value={region}
            onChange={(e) => setRegion(e.target.value as RegionName)}
            className="w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white py-2.5 pr-9 pl-3 text-[13px] text-ink transition-colors hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none"
          >
            {regions.map((r) => (
              <option key={r.code}>{r.name}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
        </span>
      </div>
      <p key={region} className="animate-fade-up pb-2.5 text-[12px] text-slate-500" aria-live="polite">
        {region} · criteria proposed, not yet published.
      </p>
    </div>
  );
}

const needsArticle = (r: RegionName) => r === "United Kingdom" || r === "United States" || r === "UAE";
const withArticle = (r: RegionName) => (needsArticle(r) ? `the ${r}` : r);

/** "Criteria for <market>" card — follows the selected market. */
export function MarketCriteria() {
  const region = useRegion();

  return (
    <>
      <h3 className="text-[15px] font-bold text-ink">Criteria for {withArticle(region)}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
        Which checks apply to which service in {region === "United States" ? "the US" : withArticle(region)} hasn&apos;t been published yet. Until it is,
        the general checks above describe what may apply — licence and specialist requirements differ by service and, in the US, by state.
      </p>
    </>
  );
}
