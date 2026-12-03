"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type MarketState = {
  country: string;
  setCountry: (v: string) => void;
  insuranceClass: string;
  setInsuranceClass: (v: string) => void;
  role: string;
  setRole: (v: string) => void;
};

const InsurerMarketContext = createContext<MarketState | null>(null);

export function InsurerMarketProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState("");
  const [insuranceClass, setInsuranceClass] = useState("");
  const [role, setRole] = useState("");

  return (
    <InsurerMarketContext.Provider
      value={{ country, setCountry, insuranceClass, setInsuranceClass, role, setRole }}
    >
      {children}
    </InsurerMarketContext.Provider>
  );
}

export function useInsurerMarket() {
  const ctx = useContext(InsurerMarketContext);
  if (!ctx) {
    throw new Error("useInsurerMarket must be used inside InsurerMarketProvider");
  }
  return ctx;
}
