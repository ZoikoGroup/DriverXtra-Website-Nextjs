"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { legacyTabHref } from "@/components/compare-insurance/data";

function Inner() {
  const router = useRouter();
  const tab = useSearchParams().get("tab") ?? undefined;
  useEffect(() => {
    const legacy = legacyTabHref(tab);
    if (legacy) router.replace(legacy);
  }, [tab, router]);
  return null;
}

/** Old ?tab= links go to their own pages. Runs in the browser so the page can be a static export. */
export default function LegacyTabRedirect() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
