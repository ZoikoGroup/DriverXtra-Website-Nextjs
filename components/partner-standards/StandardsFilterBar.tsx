"use client";

import { ChevronDown } from "lucide-react";
import { usePartnerStandardsFilter } from "./MarketContext";
import type { PartnerTypeFilter } from "./data";

const MARKET_NOTES: Record<string, string> = {
  uk: "United Kingdom selected — UK regulatory registers (FCA/PRA) and UK consumer rules apply where relevant.",
  us: "United States selected — Federal and state-level licensing and disclosures apply where relevant.",
};

export default function StandardsFilterBar() {
  const { partnerType, setPartnerType, market, setMarket } = usePartnerStandardsFilter();

  return (
    <section className="bg-white px-4 sm:px-6 lg:px-[80px]">
      <div className="mx-auto max-w-[1280px] pt-[20px]">
        <div className="rounded-[18px] border border-[#d7dee8] bg-white p-[20px]">
          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-6">
            <div className="flex flex-col gap-[3px]">
              <label
                htmlFor="stR"
                className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
              >
                I&apos;m reading as
              </label>
              <div className="relative">
                <select
                  id="stR"
                  value={partnerType}
                  onChange={(e) => setPartnerType(e.target.value as PartnerTypeFilter)}
                  className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
                >
                  <option value="all">Any partner type</option>
                  <option value="Lender">Lender</option>
                  <option value="Insurer">Insurer</option>
                  <option value="Dealer or retailer">Dealer or retailer</option>
                  <option value="Parts seller">Parts seller</option>
                  <option value="Service provider">Service provider</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
              </div>
              <p className="text-[12px] font-normal leading-[18.6px] text-[#667085]">
                Changes what&apos;s shown — not an application.
              </p>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="stM"
                className="text-[13px] font-semibold leading-[20.15px] text-[#172033]"
              >
                Market
              </label>
              <div className="relative">
                <select
                  id="stM"
                  value={market}
                  onChange={(e) => setMarket(e.target.value)}
                  className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d7dee8] bg-white pl-[12px] pr-[34px] text-[15px] font-normal leading-[23.25px] text-[#172033] outline-none transition-colors focus:border-[#172033]"
                >
                  <option value="">Choose a market</option>
                  <option value="uk">United Kingdom</option>
                  <option value="us">United States</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[12px] size-[14px] -translate-y-1/2 text-[#172033]" />
              </div>
            </div>
          </div>

          <div id="stCtx" className="mt-[14px] pt-[8px]">
            <p className="text-[13px] font-normal leading-[20.15px] text-[#667085]">
              {market && MARKET_NOTES[market]
                ? MARKET_NOTES[market]
                : "Choose a market. Market-specific detail stays unconfirmed until you do."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
