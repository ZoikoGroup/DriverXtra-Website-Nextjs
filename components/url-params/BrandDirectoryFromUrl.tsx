"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BrandDirectory from "@/components/brands/BrandDirectory";

function Inner() {
  const params = useSearchParams();
  const q = params.get("q") ?? undefined;
  return <BrandDirectory initialQuery={q?.slice(0, 40) ?? ""} />;
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function BrandDirectoryFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
