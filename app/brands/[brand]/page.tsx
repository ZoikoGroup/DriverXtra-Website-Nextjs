import { redirect } from "next/navigation";
import { brands, findBrand } from "@/components/brands/data";

type PageProps = {
  params: Promise<{ brand: string }>;
};

/** Pre-builds every brand (same slug format as the home page tiles) so the static export used by Jenkins works. */
export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.name.toLowerCase().replace(/\s+/g, "-") }));
}

/**
 * /brands/<name> (used by the home page brand tiles) → that brand's vehicles.
 * Unknown names go to the A–Z directory with the name pre-searched.
 */
export default async function BrandRedirect({ params }: PageProps) {
  const { brand } = await params;
  const name = decodeURIComponent(brand).replace(/-/g, " ");
  const match = findBrand(name) ?? findBrand(decodeURIComponent(brand));

  redirect(match ? `/buy-vehicles?make=${encodeURIComponent(match.name)}` : `/brands?q=${encodeURIComponent(name)}`);
}
