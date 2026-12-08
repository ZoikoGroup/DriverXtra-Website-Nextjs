"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import EvBrowser from "@/components/ev-components/EvBrowser";
import { isVehicleId } from "@/components/parts/data";

function Inner() {
  const params = useSearchParams();
  const vehicle = params.get("vehicle") ?? undefined;
  return <EvBrowser initialVehicle={isVehicleId(vehicle) ? vehicle : undefined} />;
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function EvFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
