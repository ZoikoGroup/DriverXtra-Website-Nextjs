"use client";

import { useSearchParams } from "next/navigation";
import PartsBrowser from "./PartsBrowser";
import { isVehicleId } from "./data";

/**
 * Aftermarket parts browser that reads ?vehicle= and ?q= in the browser instead of on the server,
 * so /aftermarket-parts can be pre-rendered (and statically exported). Render it inside <Suspense>.
 */
export default function AftermarketPartsBrowser() {
  const params = useSearchParams();
  const vehicle = params.get("vehicle") ?? undefined;
  const q = params.get("q") ?? undefined;

  return <PartsBrowser activeCard="aftermarket" shortTypeLabels initialVehicle={isVehicleId(vehicle) ? vehicle : undefined} initialQuery={q?.slice(0, 60)} />;
}
