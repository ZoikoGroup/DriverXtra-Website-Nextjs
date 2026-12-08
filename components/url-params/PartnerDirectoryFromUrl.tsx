"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PartnerDirectory from "@/components/finance-partners/PartnerDirectory";
import { customerTypes, productTypes, type Customer } from "@/components/finance-partners/data";

function Inner() {
  const params = useSearchParams();
  const product = params.get("product") ?? undefined;
  const customer = params.get("customer") ?? undefined;
  const initialProduct = productTypes.find((p) => p.toLowerCase() === product?.toLowerCase());
  const initialCustomer = customerTypes.find((c) => c.toLowerCase() === customer?.toLowerCase()) as Customer | undefined;
  return <PartnerDirectory key={`${product}|${customer}`} initialProduct={initialProduct} initialCustomer={initialCustomer} />;
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function PartnerDirectoryFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
