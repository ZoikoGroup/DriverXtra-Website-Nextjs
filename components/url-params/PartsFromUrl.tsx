"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PartsBrowser from "@/components/parts/PartsBrowser";
import { categoryPresets, isVehicleId, typePresets } from "@/components/parts/data";

function Inner() {
  const params = useSearchParams();
  const type = params.get("type") ?? undefined;
  const category = params.get("category") ?? undefined;
  const q = params.get("q") ?? undefined;
  const vehicle = params.get("vehicle") ?? undefined;
  return (
    <PartsBrowser
      initialVehicle={isVehicleId(vehicle) ? vehicle : undefined}
      initialTypes={type ? typePresets[type] : undefined}
      initialCategories={category ? categoryPresets[category] : undefined}
      initialQuery={q?.slice(0, 60)}
    />
  );
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function PartsFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
