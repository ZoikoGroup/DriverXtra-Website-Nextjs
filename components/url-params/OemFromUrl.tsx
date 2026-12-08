"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import OemBrowser from "@/components/oem-parts/OemBrowser";
import { isVehicleId } from "@/components/parts/data";

function Inner() {
  const params = useSearchParams();
  const vehicle = params.get("vehicle") ?? undefined;
  return <OemBrowser initialVehicle={isVehicleId(vehicle) ? vehicle : undefined} />;
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function OemFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
