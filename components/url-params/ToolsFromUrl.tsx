"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ToolsBrowser from "@/components/tools/ToolsBrowser";
import { isVehicleId } from "@/components/parts/data";

function Inner() {
  const params = useSearchParams();
  const vehicle = params.get("vehicle") ?? undefined;
  return <ToolsBrowser initialVehicle={isVehicleId(vehicle) ? vehicle : undefined} />;
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function ToolsFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
