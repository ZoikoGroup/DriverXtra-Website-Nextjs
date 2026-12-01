"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { container } from "@/components/ui/SectionTitle";

export type Market = {
  name: string;
  symbol: string;
  /** What the policyholder's share of a claim is called locally. */
  costTerm: "excess" | "deductible";
  /** Which name is common locally for cover that repairs your own vehicle. */
  coverTerm: "collision" | "own damage";
};

export const markets: Market[] = [
  { name: "United Kingdom", symbol: "£", costTerm: "excess", coverTerm: "own damage" },
  { name: "Ireland", symbol: "€", costTerm: "excess", coverTerm: "own damage" },
  { name: "United States", symbol: "$", costTerm: "deductible", coverTerm: "collision" },
  { name: "Canada", symbol: "$", costTerm: "deductible", coverTerm: "collision" },
  { name: "Australia", symbol: "$", costTerm: "excess", coverTerm: "own damage" },
  { name: "Germany", symbol: "€", costTerm: "excess", coverTerm: "own damage" },
];

const MarketContext = createContext<Market>(markets[0]);

export const useMarket = () => useContext(MarketContext);

type MarketProviderProps = {
  children: ReactNode;
  /** Shown after the market name. `{costTerm}` is replaced with the market's term. */
  note: string;
};

/** Market picker bar (sits under a hero); shares the chosen market with the sections it wraps. */
export default function MarketProvider({ children, note }: MarketProviderProps) {
  const [market, setMarket] = useState<Market>(markets[0]);

  return (
    <MarketContext.Provider value={market}>
      <div className="border-b border-slate-200 bg-white">
        <div className={`${container} flex flex-wrap items-end gap-x-4 gap-y-2 py-5`}>
          <label className="block">
            <span className="text-[12px] font-bold text-ink">Your market</span>
            <span className="relative mt-1.5 block w-56">
              <select
                value={market.name}
                onChange={(e) => setMarket(markets.find((m) => m.name === e.target.value) ?? markets[0])}
                className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pr-9 pl-3 text-[13px] text-ink transition-colors hover:border-brand focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none"
              >
                {markets.map((m) => (
                  <option key={m.name}>{m.name}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
            </span>
          </label>
          <p className="pb-2.5 text-[12px] text-slate-500" aria-live="polite">
            {market.name} · {note.replace("{costTerm}", market.costTerm)}
          </p>
        </div>
      </div>
      {children}
    </MarketContext.Provider>
  );
}
