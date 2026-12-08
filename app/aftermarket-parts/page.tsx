"use client";

import { useSearchParams } from "next/navigation";
import PartsBrowser from "@/components/parts/PartsBrowser";
import { isVehicleId } from "@/components/parts/data";

export default function AftermarketPartsBrowser() {
  const params = useSearchParams();
  const vehicle = params.get("vehicle") ?? undefined;
  const q = params.get("q") ?? undefined;

  return (
    <PartsBrowser
      activeCard="aftermarket"
      shortTypeLabels
      initialVehicle={isVehicleId(vehicle) ? vehicle : undefined}
      initialQuery={q?.slice(0, 60)}
    />
  );
}
