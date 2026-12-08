"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import FinanceComparison, { type FinanceMode } from "@/components/finance/FinanceComparison";

const isMode = (value: string | undefined): value is FinanceMode => value === "loans" || value === "leases" || value === "estimate";

function Inner() {
  const params = useSearchParams();
  const mode = params.get("mode") ?? undefined;
  return <FinanceComparison initialMode={isMode(mode) ? mode : "loans"} />;
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function FinanceComparisonFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
