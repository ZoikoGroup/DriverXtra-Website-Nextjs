"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DisclosureFinder from "@/components/insurance-disclosures/DisclosureFinder";
import { topics } from "@/components/insurance-disclosures/data";

function Inner() {
  const params = useSearchParams();
  const topic = params.get("topic") ?? undefined;
  const initialTopic = topics.some((t) => t.id === topic) ? topic : undefined;
  return <DisclosureFinder initialTopic={initialTopic} />;
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function DisclosureFinderFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
