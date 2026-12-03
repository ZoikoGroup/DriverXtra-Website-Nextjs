"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { PartnerTypeFilter } from "./data";

type StandardsFilterState = {
  partnerType: PartnerTypeFilter;
  setPartnerType: (v: PartnerTypeFilter) => void;
  market: string;
  setMarket: (v: string) => void;
};

const PartnerStandardsContext = createContext<StandardsFilterState | null>(null);

export function PartnerStandardsProvider({ children }: { children: ReactNode }) {
  const [partnerType, setPartnerType] = useState<PartnerTypeFilter>("all");
  const [market, setMarket] = useState("");

  return (
    <PartnerStandardsContext.Provider value={{ partnerType, setPartnerType, market, setMarket }}>
      {children}
    </PartnerStandardsContext.Provider>
  );
}

export function usePartnerStandardsFilter() {
  const ctx = useContext(PartnerStandardsContext);
  if (!ctx) {
    throw new Error("usePartnerStandardsFilter must be used inside PartnerStandardsProvider");
  }
  return ctx;
}
