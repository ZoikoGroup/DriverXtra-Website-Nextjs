"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ValuationWizard from "@/components/value-my-vehicle/ValuationWizard";
import { isLookupMode } from "@/components/value-my-vehicle/data";

function Inner() {
  const params = useSearchParams();
  const method = params.get("method") ?? undefined;
  const identifier = params.get("identifier") ?? undefined;
  const make = params.get("make") ?? undefined;
  const model = params.get("model") ?? undefined;
  const mileage = params.get("mileage") ?? undefined;
  return (
    <ValuationWizard
      prefill={{
        mode: isLookupMode(method) ? method : undefined,
        identifier: identifier?.slice(0, 17),
        make: make?.slice(0, 40),
        model: model?.slice(0, 60),
        mileage: mileage && /^\d+$/.test(mileage) ? mileage : undefined,
      }}
    />
  );
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function ValuationWizardFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
