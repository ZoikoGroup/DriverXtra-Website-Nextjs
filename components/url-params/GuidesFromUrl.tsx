"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import GuidesBrowser from "@/components/finance-guides/GuidesBrowser";

function Inner() {
  const params = useSearchParams();
  const guide = params.get("guide") ?? undefined;
  return <GuidesBrowser initialGuide={guide} />;
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function GuidesFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
