"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import VehicleBrowser from "@/components/buy-vehicles/VehicleBrowser";
import { isCategoryId, isSortId, isTabId } from "@/components/buy-vehicles/data";

function Inner() {
  const params = useSearchParams();
  const type = params.get("type") ?? undefined;
  const category = params.get("category") ?? undefined;
  const sort = params.get("sort") ?? undefined;
  const make = params.get("make") ?? undefined;
  return (
    <VehicleBrowser
      key={[type, category, sort, make].join("|")}
      initialTab={isTabId(type) ? type : "all"}
      initialCategory={isCategoryId(category) ? category : undefined}
      initialSort={isSortId(sort) ? sort : undefined}
      initialMake={make?.trim().slice(0, 40) || undefined}
    />
  );
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function BuyVehiclesFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
