"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { ServiceType } from "./data";

type Value = { serviceType: ServiceType | "Any"; setServiceType: (s: ServiceType | "Any") => void };

const ServiceTypeContext = createContext<Value>({ serviceType: "Any", setServiceType: () => {} });

export const useServiceType = () => useContext(ServiceTypeContext);

/** Lets the concern picker pre-select the provider finder's service-type filter. */
export default function ServiceTypeProvider({ children }: { children: ReactNode }) {
  const [serviceType, setServiceType] = useState<ServiceType | "Any">("Any");
  return <ServiceTypeContext.Provider value={{ serviceType, setServiceType }}>{children}</ServiceTypeContext.Provider>;
}
