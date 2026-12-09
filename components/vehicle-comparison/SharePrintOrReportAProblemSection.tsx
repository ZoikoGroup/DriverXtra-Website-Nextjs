"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";
import type { ComparableVehicleVersion } from "@/components/vehicle-comparison/Choose2To4VehiclesSection";

export type ComparisonListingLinkItem = {
  id: string;
  vehicleId: string;
  vehicleLabel: string;
  dealerLabel: string;
  href: string;
};

export type SponsoredComparisonPlacement = {
  badgeText?: string;
  sponsorName: string;
  summary: string;
  policyLabel?: string;
  policyHref?: string;
};

const DEFAULT_SPONSORED_PLACEMENT: SponsoredComparisonPlacement = {
  badgeText: "SPONSORED",
  sponsorName: "Example Motors Group",
  summary:
    "Hybrid and electric test drives at example showrooms. Paid placement — it isn't part of the comparison and doesn't change its order or figures.",
  policyLabel: "About sponsored content",
  policyHref: "/sponsored-content-policy",
};

const STORAGE_KEY_PREFIX = "driverxtra_saved_comparison_";

type SharePrintOrReportAProblemSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  shareHeading?: string;
  shareSubtext?: ReactNode;
  linkFieldLabel?: string;
  emptyLinkPlaceholder?: string;
  copyLinkLabel?: string;
  printWithSourcesLabel?: string;
  saveInBrowserLabel?: string;
  reportHeading?: string;
  reportSubtext?: ReactNode;
  reportButtonLabel?: string;
  reportButtonHref?: string;
  onReportFigureClick?: () => void;
  correctionsContactLabel?: string;
  correctionsContactHref?: string;
  listingsHeading?: string;
  listingsSubtext?: ReactNode;
  emptyListingsNote?: ReactNode;
  listings?: ComparisonListingLinkItem[];
  sponsoredPlacement?: SponsoredComparisonPlacement | null;
  selectedVehicles?: ComparableVehicleVersion[];
  marketId?: string;
  unitId?: string;
  catalogVersion?: string;
  minVehicles?: number;
  className?: string;
};

export default function SharePrintOrReportAProblemSection({
  id = "share-print-or-report-a-problem",
  eyebrow = "Share",
  title = "Share, print or report a problem",
  description,
  shareHeading = "Share link",
  shareSubtext = "Contains only public vehicle IDs and the catalog version — never a VIN, registration or account details.",
  linkFieldLabel = "Link",
  emptyLinkPlaceholder = "Choose at least 2 vehicles",
  copyLinkLabel = "Copy link",
  printWithSourcesLabel = "Print with sources",
  saveInBrowserLabel = "Save this comparison in this browser (optional)",
  reportHeading = "Something looks wrong?",
  reportSubtext = "Report a specific figure. You'll get a reference — that confirms we received it, not that we agree.",
  reportButtonLabel = "Report a figure",
  reportButtonHref = "/corrections-contact#report-an-error-in-our-content",
  onReportFigureClick,
  correctionsContactLabel = "Corrections / Contact",
  correctionsContactHref = "/corrections-contact",
  listingsHeading = "See listings",
  listingsSubtext = "Marketplace links are separate from the comparison and don't mean a vehicle is available.",
  emptyListingsNote = "Choose vehicles to see listing links.",
  listings,
  sponsoredPlacement = DEFAULT_SPONSORED_PLACEMENT,
  selectedVehicles = [],
  marketId = "uk-wltp-gbp",
  unitId = "miles-mpg-uk",
  catalogVersion = "v0.2",
  minVehicles = 2,
  className = "bg-white",
}: SharePrintOrReportAProblemSectionProps) {
  const hasEnoughVehicles = selectedVehicles.length >= minVehicles;

  const [copied, setCopied] = useState<boolean>(false);
  const [saveInBrowser, setSaveInBrowser] = useState<boolean>(false);

  const shareUrl = useMemo(() => {
    if (!hasEnoughVehicles) return "";
    const ids = selectedVehicles.map((v) => encodeURIComponent(v.id)).join(",");
    const params = new URLSearchParams({
      vehicles: selectedVehicles.map((v) => v.id).join(","),
      market: marketId,
      unit: unitId,
      catalog: catalogVersion,
    });
    if (typeof window !== "undefined" && window.location?.origin) {
      return `${window.location.origin}/vehicle-comparison?${params.toString()}`;
    }
    return `/vehicle-comparison?ids=${ids}&catalog=${encodeURIComponent(catalogVersion)}`;
  }, [hasEnoughVehicles, selectedVehicles, marketId, unitId, catalogVersion]);

  useEffect(() => {
    if (!saveInBrowser || !hasEnoughVehicles || typeof window === "undefined") {
      return;
    }
    try {
      const key = `${STORAGE_KEY_PREFIX}${catalogVersion}`;
      window.localStorage.setItem(
        key,
        JSON.stringify({
          vehicleIds: selectedVehicles.map((v) => v.id),
          marketId,
          unitId,
          catalogVersion,
        }),
      );
    } catch {
      // Ignore storage quota or privacy-mode restrictions
    }
  }, [
    saveInBrowser,
    hasEnoughVehicles,
    selectedVehicles,
    marketId,
    unitId,
    catalogVersion,
  ]);

  const computedListings = useMemo<ComparisonListingLinkItem[]>(() => {
    if (listings && listings.length > 0) return listings;
    return selectedVehicles.map((v, idx) => ({
      id: `${v.id}-listing-${idx}`,
      vehicleId: v.id,
      vehicleLabel: `${v.year} ${v.make} ${v.model} — ${v.trimSpec}`,
      dealerLabel: "Example marketplace listing",
      href: `/marketplace?vehicle=${encodeURIComponent(v.id)}`,
    }));
  }, [listings, selectedVehicles]);

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrintWithSources = () => {
    if (!hasEnoughVehicles || typeof window === "undefined") return;
    window.print();
  };

  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-20 ${className}`}>
      <div className={container}>
        <Reveal delay={40}>
          <SectionTitle
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </Reveal>

        {/* Top Two-Column Cards: Share link & Something looks wrong? */}
        <Reveal delay={85}>
          <div className="mt-7 grid gap-5 lg:grid-cols-12 lg:items-start">
            {/* Left Card: Share link (7 cols) */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7 lg:col-span-7">
              <h3 className="text-xs font-extrabold text-ink sm:text-[13px]">
                {shareHeading}
              </h3>

              {shareSubtext && (
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                  {shareSubtext}
                </p>
              )}

              <div className="mt-4">
                <label
                  htmlFor="comparison-share-link"
                  className="mb-1.5 block text-[11px] font-bold text-ink"
                >
                  {linkFieldLabel}
                </label>
                <input
                  id="comparison-share-link"
                  type="text"
                  readOnly
                  value={shareUrl}
                  placeholder={emptyLinkPlaceholder}
                  aria-label={linkFieldLabel}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-ink placeholder:text-slate-400 shadow-2xs focus:border-slate-400 focus:outline-hidden"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={!hasEnoughVehicles}
                  onClick={handleCopyLink}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                    hasEnoughVehicles
                      ? "bg-[#0B1220] text-white shadow-2xs hover:bg-slate-800"
                      : "cursor-not-allowed bg-[#0B1220] text-white opacity-95"
                  }`}
                >
                  {copied && <Check className="h-3.5 w-3.5 text-[#F5B400]" />}
                  <span>{copied ? "Copied" : copyLinkLabel}</span>
                </button>

                <button
                  type="button"
                  disabled={!hasEnoughVehicles}
                  onClick={handlePrintWithSources}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                    hasEnoughVehicles
                      ? "border-slate-200 bg-white text-ink shadow-2xs hover:border-slate-300 hover:bg-slate-50"
                      : "cursor-not-allowed border-slate-200 bg-white text-ink opacity-95"
                  }`}
                >
                  {printWithSourcesLabel}
                </button>
              </div>

              <label className="mt-4 inline-flex cursor-pointer items-center gap-2.5 text-[11px] font-medium text-slate-600">
                <input
                  type="checkbox"
                  checked={saveInBrowser}
                  onChange={(e) => setSaveInBrowser(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-[#0B1220] focus:ring-0"
                />
                <span>{saveInBrowserLabel}</span>
              </label>
            </div>

            {/* Right Card: Something looks wrong? (5 cols) */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-7 lg:col-span-5">
              <h3 className="text-xs font-extrabold text-ink sm:text-[13px]">
                {reportHeading}
              </h3>

              {reportSubtext && (
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                  {reportSubtext}
                </p>
              )}

              <div className="mt-4">
                {onReportFigureClick ? (
                  <button
                    type="button"
                    onClick={onReportFigureClick}
                    className="rounded-full bg-[#F5B400] px-5 py-2 text-xs font-extrabold text-ink shadow-2xs transition-colors hover:bg-[#e0a400]"
                  >
                    {reportButtonLabel}
                  </button>
                ) : (
                  <Link
                    href={reportButtonHref}
                    className="inline-block rounded-full bg-[#F5B400] px-5 py-2 text-xs font-extrabold text-ink shadow-2xs transition-colors hover:bg-[#e0a400]"
                  >
                    {reportButtonLabel}
                  </Link>
                )}
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                Or use any{" "}
                <strong className="font-bold text-slate-500">Source</strong>{" "}
                button in the table.{" "}
                <Link
                  href={correctionsContactHref}
                  className="underline decoration-slate-300 underline-offset-2 transition-colors hover:text-slate-600"
                >
                  {correctionsContactLabel}
                </Link>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bottom Block: See listings */}
        <Reveal delay={115}>
          <div className="mt-7">
            <h3 className="text-xs font-extrabold text-ink sm:text-[13px]">
              {listingsHeading}
            </h3>

            {listingsSubtext && (
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                {listingsSubtext}
              </p>
            )}

            {!hasEnoughVehicles ? (
              emptyListingsNote && (
                <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
                  {emptyListingsNote}
                </p>
              )
            ) : (
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {computedListings.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-xs shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50/50"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-bold text-ink">
                        {item.vehicleLabel}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {item.dealerLabel}
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] font-bold text-slate-600 underline underline-offset-2">
                      View listing
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {/* Clearly Separated Sponsored Placement Box */}
        {sponsoredPlacement && (
          <Reveal delay={140}>
            <aside
              aria-label="Sponsored placement"
              className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-4"
            >
              <div className="flex flex-wrap items-baseline gap-2.5">
                {sponsoredPlacement.badgeText && (
                  <span className="rounded border border-slate-300/90 bg-white px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-slate-700 uppercase">
                    {sponsoredPlacement.badgeText}
                  </span>
                )}
                <span className="text-xs font-extrabold text-ink">
                  {sponsoredPlacement.sponsorName}
                </span>
              </div>

              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                {sponsoredPlacement.summary}
              </p>

              {sponsoredPlacement.policyLabel &&
                sponsoredPlacement.policyHref && (
                  <div className="mt-1.5">
                    <Link
                      href={sponsoredPlacement.policyHref}
                      className="text-[11px] font-medium text-slate-600 underline decoration-slate-300 underline-offset-2 transition-colors hover:text-ink"
                    >
                      {sponsoredPlacement.policyLabel}
                    </Link>
                  </div>
                )}
            </aside>
          </Reveal>
        )}
      </div>
    </section>
  );
}
